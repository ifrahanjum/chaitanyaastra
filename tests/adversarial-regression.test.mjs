import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { validateJoinSubmission } from '../lib/validation.ts';
import { checkRateLimit } from '../lib/rate-limit.ts';
import {
  extractClientIp,
  isSameOriginRequest,
  isWebhookPayloadAccepted,
  postWebhookSafely,
  validateWebhookUrl,
} from '../lib/join-security.ts';

const ROOT = process.cwd();
const BACKUP_DIR = path.join(ROOT, 'backup-static');

function makeHeaders(map) {
  const normalized = new Map(
    Object.entries(map).map(([k, v]) => [k.toLowerCase(), v])
  );
  return { get: (name) => normalized.get(name.toLowerCase()) ?? null };
}

describe('Regression: lib/validation.ts header injection & invisible chars', () => {
  it('rejects CRLF/LF/CR injection in name and email', () => {
    const crlfName = validateJoinSubmission({
      name: 'Alice\r\nBcc: victim@example.com',
      email: 'alice@example.com',
      idea: 'Valid aerospace project collaboration.',
    });
    assert.equal(crlfName.ok, false);
    if (!crlfName.ok) assert.ok(crlfName.fieldErrors.name);

    const lfEmail = validateJoinSubmission({
      name: 'Alice',
      email: 'alice@example.com\nBcc: victim@example.com',
      idea: 'Valid aerospace project collaboration.',
    });
    assert.equal(lfEmail.ok, false);
    if (!lfEmail.ok) assert.ok(lfEmail.fieldErrors.email);
  });

  it('rejects zero-width and bidi-override-only inputs', () => {
    const zwName = validateJoinSubmission({
      name: '\u200B\u200D\u202E\uFEFF',
      email: 'alice@example.com',
      idea: 'Valid aerospace project collaboration.',
    });
    assert.equal(zwName.ok, false);
    if (!zwName.ok) assert.ok(zwName.fieldErrors.name);

    const zwIdea = validateJoinSubmission({
      name: 'Alice',
      email: 'alice@example.com',
      idea: 'hello\u200B\u200B\u200B\u200B\u200B\u200B',
    });
    assert.equal(zwIdea.ok, false);
    if (!zwIdea.ok) assert.ok(zwIdea.fieldErrors.idea);
  });

  it('rejects malformed email dot patterns and 1-char TLDs', () => {
    for (const bad of ['a@b..com', '.a@b.com', 'a..b@c.com', 'a@.com', 'a@com.', 'a@b.c']) {
      const res = validateJoinSubmission({
        name: 'Alice',
        email: bad,
        idea: 'Valid aerospace project collaboration.',
      });
      assert.equal(res.ok, false, `Expected "${bad}" to be rejected`);
    }
  });

  it('preserves multi-line idea content and accepts standard emails', () => {
    const res = validateJoinSubmission({
      name: 'Ada Lovelace',
      email: 'ada.lovelace+astra@cbit.ac.in',
      idea: 'Line 1: CanSat\nLine 2:\tTelemetry',
    });
    assert.equal(res.ok, true);
    if (res.ok) {
      assert.equal(res.data.idea, 'Line 1: CanSat\nLine 2:\tTelemetry');
    }
  });
});

describe('Regression: lib/rate-limit.ts flood eviction resistance', () => {
  it('does not allow flooding 10k unique IPs to evict an actively blocked attacker', () => {
    const t0 = 1_900_000_000_000;
    const opts = { maxRequests: 2, windowMs: 60_000 };

    assert.equal(checkRateLimit('flood-attacker', opts, t0).allowed, true);
    assert.equal(checkRateLimit('flood-attacker', opts, t0 + 1).allowed, true);
    assert.equal(checkRateLimit('flood-attacker', opts, t0 + 2).allowed, false);

    for (let i = 0; i < 10_050; i++) {
      checkRateLimit(`spoof-${i}`, opts, t0 + 3);
    }

    assert.equal(checkRateLimit('flood-attacker', opts, t0 + 4).allowed, false);
  });

  it('coerces non-positive maxRequests and windowMs safely', () => {
    const t0 = 1_910_000_000_000;
    assert.equal(checkRateLimit('zero-guard', { maxRequests: 0, windowMs: 0 }, t0).allowed, true);
  });
});

describe('Regression: lib/join-security.ts CSRF, IP spoofing, SSRF, and HTML 200', () => {
  it('rejects Sec-Fetch-Site: cross-site even when Origin header is omitted', () => {
    assert.equal(
      isSameOriginRequest(makeHeaders({ 'sec-fetch-site': 'cross-site' }), 'https://chaitanyaastra.vercel.app'),
      false
    );
    assert.equal(
      isSameOriginRequest(makeHeaders({ origin: 'null' }), 'https://chaitanyaastra.vercel.app'),
      false
    );
    assert.equal(
      isSameOriginRequest(makeHeaders({ origin: 'https://evil.example' }), 'https://chaitanyaastra.vercel.app'),
      false
    );
    assert.equal(
      isSameOriginRequest(
        makeHeaders({ origin: 'https://chaitanyaastra.vercel.app', 'sec-fetch-site': 'same-origin' }),
        'https://chaitanyaastra.vercel.app'
      ),
      true
    );
  });

  it('uses proxy-trusted IP headers and rightmost X-Forwarded-For hop', () => {
    assert.equal(
      extractClientIp(makeHeaders({ 'x-forwarded-for': 'spoofed.ip, 203.0.113.10' })),
      '203.0.113.10'
    );
    assert.equal(
      extractClientIp(makeHeaders({ 'x-real-ip': '198.51.100.5', 'x-forwarded-for': 'spoofed.ip' })),
      '198.51.100.5'
    );
    assert.equal(
      extractClientIp(makeHeaders({ 'x-vercel-forwarded-for': '192.0.2.7', 'x-real-ip': '198.51.100.5' })),
      '192.0.2.7'
    );
  });

  it('rejects unsafe, private, loopback, credentialed, and non-HTTPS webhook URLs', () => {
    for (const bad of [
      'http://script.google.com/macros/s/abc/exec',
      'file:///etc/passwd',
      'https://user:pass@script.google.com/exec',
      'https://localhost/webhook',
      'https://127.0.0.1/webhook',
      'https://169.254.169.254/latest/meta-data/',
      'https://10.0.0.1/internal',
      'https://172.16.5.4/internal',
      'https://192.168.1.1/router',
      'https://[::1]/webhook',
      'https://[::ffff:127.0.0.1]/webhook',
      'https://[::ffff:169.254.169.254]/latest/meta-data/',
      'https://[::]/webhook',
    ]) {
      assert.equal(validateWebhookUrl(bad), null, `Expected unsafe URL "${bad}" to be rejected`);
    }
    assert.ok(validateWebhookUrl('https://script.google.com/macros/s/abc/exec'));
  });

  it('rejects HTML 200 login pages and ok:false JSON payloads while accepting valid webhook responses', () => {
    assert.equal(isWebhookPayloadAccepted('text/html; charset=utf-8', '<html>Sign in</html>'), false);
    assert.equal(isWebhookPayloadAccepted('text/plain', '<!DOCTYPE html><html></html>'), false);
    assert.equal(isWebhookPayloadAccepted('application/json', JSON.stringify({ ok: false })), false);
    assert.equal(isWebhookPayloadAccepted('application/json', JSON.stringify({ ok: true })), true);
    assert.equal(isWebhookPayloadAccepted(null, ''), true);
    assert.equal(isWebhookPayloadAccepted('text/plain', 'ok'), true);
  });

  it('postWebhookSafely follows safe HTTPS 302 via GET without leaking POST body', async () => {
    const calls = [];
    const mockFetch = async (url, init) => {
      calls.push({ url, method: init?.method, body: init?.body, redirect: init?.redirect });
      if (calls.length === 1) {
        return new Response('', {
          status: 302,
          headers: { location: 'https://script.googleusercontent.com/macros/echo?id=1' },
        });
      }
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    const res = await postWebhookSafely(
      new URL('https://script.google.com/macros/s/abc/exec'),
      JSON.stringify({ secret: 'top-secret' }),
      5000,
      mockFetch
    );
    assert.equal(res.status, 200);
    assert.equal(calls.length, 2);
    assert.equal(calls[0].redirect, 'manual');
    assert.equal(calls[1].method, 'GET');
    assert.equal(calls[1].body, undefined);
  });

  it('postWebhookSafely blocks HTTP downgrade, loopback SSRF redirect, cross-origin 307, and redirect loops', async () => {
    const base = new URL('https://script.google.com/macros/s/abc/exec');

    await assert.rejects(
      () =>
        postWebhookSafely(base, '{}', 5000, async () =>
          new Response('', { status: 302, headers: { location: 'http://example.com/downgrade' } })
        ),
      /unsafe|non-HTTPS/i
    );

    await assert.rejects(
      () =>
        postWebhookSafely(base, '{}', 5000, async () =>
          new Response('', { status: 302, headers: { location: 'https://169.254.169.254/latest/meta-data/' } })
        ),
      /unsafe|non-HTTPS/i
    );

    await assert.rejects(
      () =>
        postWebhookSafely(base, '{"secret":"s"}', 5000, async () =>
          new Response('', { status: 307, headers: { location: 'https://other.example/steal' } })
        ),
      /cross-origin POST/i
    );

    await assert.rejects(
      () =>
        postWebhookSafely(base, '{}', 5000, async () =>
          new Response('', { status: 302, headers: { location: 'https://script.google.com/macros/s/abc/exec' } })
        ),
      /maximum redirect/i
    );
  });
});

describe('Regression: backup-static/server.js Windows case/dot/backslash disclosure', () => {
  let server;
  let port;

  before(async () => {
    port = 18924;
    const source = fs
      .readFileSync(path.join(BACKUP_DIR, 'server.js'), 'utf8')
      .replace('const PORT = 8080;', `const PORT = ${port};`);
    let serverInstance = null;
    const realRequire = createRequire(import.meta.url);
    const patchedHttp = {
      ...http,
      createServer(handler) {
        serverInstance = http.createServer(handler);
        return serverInstance;
      },
    };
    const sandboxRequire = (id) => (id === 'http' ? patchedHttp : realRequire(id));
    vm.runInNewContext(source, {
      require: sandboxRequire,
      __dirname: BACKUP_DIR,
      process,
      console: { log: () => {}, error: () => {} },
    });
    server = await new Promise((resolve) => {
      if (serverInstance.listening) return resolve(serverInstance);
      serverInstance.once('listening', () => resolve(serverInstance));
    });
  });

  after(() => new Promise((resolve) => server.close(resolve)));

  it('blocks SERVER.JS case variants, trailing dots/spaces, and backslashes', async () => {
    for (const badPath of ['/server.js', '/SERVER.JS', '/Server.js', '/server.js.', '/server.js%20', '/..\\package.json', '/%5cserver.js']) {
      const status = await new Promise((resolve, reject) => {
        const req = http.request({ host: '127.0.0.1', port, path: badPath, method: 'GET' }, (res) => {
          res.resume();
          res.on('end', () => resolve(res.statusCode));
        });
        req.on('error', reject);
        req.end();
      });
      assert.ok(status === 400 || status === 403, `${badPath} returned ${status}`);
    }
  });
});

describe('Regression: client/hook invariant checks', () => {
  it('useImagePreloader prevents empty-cache poisoning, includes folderPath/step in key, and cancels fetches', () => {
    const src = fs.readFileSync(path.join(ROOT, 'hooks', 'useImagePreloader.ts'), 'utf8');
    assert.match(src, /cacheKey = `\$\{sequenceId\}\|\$\{folderPath\}\|.*\$\{step\}`/);
    assert.match(src, /if \(denseImages\.length > 0\) \{\s*sequenceCache\[cacheKey\] = denseImages;/);
    assert.match(src, /img\.removeAttribute\('src'\)/);
  });

  it('useCanvasSequence clamps DPR to 2 and snaps progress on image sequence swap', () => {
    const src = fs.readFileSync(path.join(ROOT, 'hooks', 'useCanvasSequence.ts'), 'utf8');
    assert.match(src, /Math\.min\(window\.devicePixelRatio \|\| 1, 2\)/);
    assert.match(src, /currentProgressRef\.current = initialProgress/);
  });

  it('Crosshair checks target.isConnected and throttles scroll hit-testing with rAF', () => {
    const src = fs.readFileSync(path.join(ROOT, 'components', 'ui', 'Crosshair.tsx'), 'utf8');
    assert.match(src, /state\.target\.isConnected/);
    assert.match(src, /scrollRaf = requestAnimationFrame/);
  });

  it('ImageReveal clamps preview within viewport, handles keyboard focus without mouse, and clears on blur', () => {
    const src = fs.readFileSync(path.join(ROOT, 'components', 'ui', 'image-reveal.tsx'), 'utf8');
    assert.match(src, /NAVBAR_SAFE_TOP = 96/);
    assert.match(src, /hasPointerRef/);
    assert.match(src, /onBlur=\{handleBlur\}/);
  });

  it('GalleryExplorer locks scroll, traps Tab, restores trigger focus, and guards empty group length', () => {
    const src = fs.readFileSync(path.join(ROOT, 'components', 'GalleryExplorer.tsx'), 'utf8');
    assert.match(src, /document\.body\.classList\.add\('stop-scrolling'\)/);
    assert.match(src, /lastTriggerRef/);
    assert.match(src, /e\.key === 'Tab'/);
    assert.match(src, /total > 0/);
  });

  it('Navbar closes on pathname changes, hides closed drawer via CSS, and LenisProvider pauses on stop-scrolling', () => {
    const nav = fs.readFileSync(path.join(ROOT, 'components', 'Navbar.tsx'), 'utf8');
    const scroll = fs.readFileSync(path.join(ROOT, 'lib', 'scroll.tsx'), 'utf8');
    const css = fs.readFileSync(path.join(ROOT, 'app', 'globals.css'), 'utf8');
    assert.match(nav, /pathname !== prevPathname/);
    assert.match(nav, /menuBtnRef\.current\?\.focus\(\)/);
    assert.match(scroll, /MutationObserver/);
    assert.match(scroll, /lenis\.stop\(\)/);
    assert.match(css, /\.mobile-main-menu[\s\S]*?visibility:\s*hidden;/);
  });

  it('SplineDrone clamps forwarded wheel deltas and contact page guards synchronous double submits', () => {
    const spline = fs.readFileSync(path.join(ROOT, 'components', 'SplineDrone.tsx'), 'utf8');
    const contact = fs.readFileSync(path.join(ROOT, 'app', 'contact', 'page.tsx'), 'utf8');
    assert.match(spline, /Math\.max\(-500, Math\.min\(500/);
    assert.match(contact, /submittingRef\.current/);
    assert.match(contact, /new AbortController\(\)/);
  });

  it('launch hardening: HSTS, immutable sequence caching, route metadata layouts, .gitignore, and .vercelignore exist', () => {
    const cfg = fs.readFileSync(path.join(ROOT, 'next.config.ts'), 'utf8');
    assert.match(cfg, /Strict-Transport-Security/);
    assert.match(cfg, /max-age=31536000, immutable/);
    assert.match(cfg, /stale-while-revalidate=604800/);

    const gitignore = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8');
    assert.match(gitignore, /!\.env\.example/);
    assert.ok(fs.existsSync(path.join(ROOT, '.vercelignore')));

    for (const rel of [
      'app/contact/layout.tsx',
      'app/rpl/layout.tsx',
      'app/sat/layout.tsx',
      'app/dart/layout.tsx',
    ]) {
      assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing metadata layout ${rel}`);
    }
  });
});
