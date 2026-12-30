import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { validateJoinSubmission, stripControlChars } from '../lib/validation.ts';
import { checkRateLimit } from '../lib/rate-limit.ts';

const ROOT = process.cwd();
const BACKUP_DIR = path.join(ROOT, 'backup-static');

function loadStaticServerOnPort(port) {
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
    console: { log: () => {}, error: () => {} },
  });

  return new Promise((resolve) => {
    if (serverInstance.listening) return resolve(serverInstance);
    serverInstance.once('listening', () => resolve(serverInstance));
  });
}

function httpRequest(port, reqPath, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path: reqPath, method }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks),
        });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

describe('backup-static/server.js security & correctness', () => {
  let server;
  let port;

  before(async () => {
    port = 18923;
    server = await loadStaticServerOnPort(port);
  });

  after(() => {
    return new Promise((resolve) => server.close(resolve));
  });

  it('serves index.html with security headers and Content-Length', async () => {
    const res = await httpRequest(port, '/');
    assert.equal(res.status, 200);
    assert.equal(res.headers['content-type'], 'text/html; charset=utf-8');
    assert.equal(res.headers['x-content-type-options'], 'nosniff');
    assert.equal(res.headers['x-frame-options'], 'SAMEORIGIN');
    assert.equal(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
    assert.equal(Number(res.headers['content-length']), res.body.length);
  });

  it('serves binary PNG assets unmodified', async () => {
    const expected = fs.readFileSync(path.join(BACKUP_DIR, 'img', 'logo.png'));
    const res = await httpRequest(port, '/img/logo.png');
    assert.equal(res.status, 200);
    assert.equal(res.headers['content-type'], 'image/png');
    assert.equal(Buffer.compare(res.body, expected), 0);
  });

  it('supports HEAD requests without response body', async () => {
    const res = await httpRequest(port, '/', 'HEAD');
    assert.equal(res.status, 200);
    assert.equal(res.body.length, 0);
  });

  it('blocks non-GET/HEAD methods with 405', async () => {
    const res = await httpRequest(port, '/', 'POST');
    assert.equal(res.status, 405);
  });

  it('blocks path traversal and server.js self-disclosure', async () => {
    for (const badPath of [
      '/server.js',
      '/../package.json',
      '/%2e%2e/package.json',
      '/..%5cpackage.json',
      '/index.html%00.png',
    ]) {
      const res = await httpRequest(port, badPath);
      assert.ok(res.status === 400 || res.status === 403, `${badPath} returned ${res.status}`);
    }
  });

  it('rejects malformed URI encoding with 400', async () => {
    const res = await httpRequest(port, '/%E0%A4%A');
    assert.equal(res.status, 400);
  });

  it('returns 404 for missing files', async () => {
    const res = await httpRequest(port, '/does-not-exist.html');
    assert.equal(res.status, 404);
  });
});

describe('Next.js security & asset invariants', () => {
  it('next.config.ts disables poweredByHeader and defines scoped CSP headers', () => {
    const cfg = fs.readFileSync(path.join(ROOT, 'next.config.ts'), 'utf8');
    assert.match(cfg, /poweredByHeader:\s*false/);
    assert.match(cfg, /X-Content-Type-Options.*nosniff/);
    assert.match(cfg, /X-Frame-Options.*SAMEORIGIN/);
    assert.match(cfg, /Referrer-Policy.*strict-origin-when-cross-origin/);
    assert.match(cfg, /Permissions-Policy/);
    assert.match(cfg, /source:\s*"\/spline\/:path\*"/);
    assert.match(cfg, /frame-ancestors 'self'/);
    assert.match(cfg, /object-src 'none'/);
  });

  it('SplineDrone sandboxes Spline iframe and validates postMessage origin, source, and deltas', () => {
    const src = fs.readFileSync(path.join(ROOT, 'components', 'SplineDrone.tsx'), 'utf8');
    assert.match(src, /sandbox="allow-scripts"/);
    assert.match(src, /referrerPolicy="strict-origin-when-cross-origin"/);
    assert.match(src, /e\.source !== iframeRef\.current\?\.contentWindow/);
    assert.match(src, /e\.origin !== window\.location\.origin && e\.origin !== 'null'/);
    assert.match(src, /Number\.isFinite\(deltaY\)/);
  });

  it('public/spline/drone.html places wheel script inside body, avoids wildcard postMessage, and pins SRI', () => {
    const html = fs.readFileSync(path.join(ROOT, 'public', 'spline', 'drone.html'), 'utf8');
    assert.match(
      html,
      /<link rel="modulepreload"[^>]+@splinetool\/runtime@1\.12\.98\/build\/runtime\.js[^>]+integrity="sha384-[A-Za-z0-9+/=]+"[^>]+crossorigin="anonymous"/
    );
    assert.doesNotMatch(html, /postMessage\([^)]*,\s*['"]\*['"]\s*\)/);
    assert.ok(html.indexOf("window.addEventListener('wheel'") < html.lastIndexOf('</body>'));
    assert.ok(html.lastIndexOf('</body>') < html.lastIndexOf('</html>'));
  });

  it('public image sequence frame counts match component configurations (WebP)', () => {
    const sequences = [
      { file: 'components/HeroScroll.tsx', folder: 'public/homesequence', expected: 263 },
      { file: 'components/DroneScroll.tsx', folder: 'public/dronesequence', expected: 108 },
      { file: 'components/SatelliteScroll.tsx', folder: 'public/satellitesequencev2', expected: 279 },
    ];

    for (const seq of sequences) {
      const code = fs.readFileSync(path.join(ROOT, seq.file), 'utf8');
      assert.match(code, new RegExp(`frameCount\\s*=\\s*\\{?${seq.expected}\\}?`));
      assert.match(code, /fileExtension="webp"/);
      const files = fs.readdirSync(path.join(ROOT, seq.folder));
      assert.equal(files.length, seq.expected, `${seq.folder} file count mismatch`);
      assert.ok(files.every((f) => f.endsWith('.webp')), `${seq.folder} contains non-WebP files`);
    }
  });

  it('no dangerouslySetInnerHTML remains in components or app', () => {
    const scanDirs = ['app', 'components', 'hooks', 'lib'];
    for (const dir of scanDirs) {
      const walk = (current) => {
        for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
          const full = path.join(current, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
            const text = fs.readFileSync(full, 'utf8');
            assert.doesNotMatch(text, /dangerouslySetInnerHTML/, `${full} uses dangerouslySetInnerHTML`);
          }
        }
      };
      walk(path.join(ROOT, dir));
    }
  });

  it('all internal links resolve to existing App Router pages', () => {
    const routePattern = /(?:href|link)=["'](\/[a-z0-9/_-]*)(?:#[a-z0-9_-]*)?["']/gi;
    const routes = new Set();
    const walk = (current) => {
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const full = path.join(current, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(entry.name)) {
          const text = fs.readFileSync(full, 'utf8');
          for (const match of text.matchAll(routePattern)) {
            routes.add(match[1]);
          }
        }
      }
    };
    walk(path.join(ROOT, 'app'));
    walk(path.join(ROOT, 'components'));

    for (const route of routes) {
      const pagePath =
        route === '/'
          ? path.join(ROOT, 'app', 'page.tsx')
          : path.join(ROOT, 'app', route.slice(1), 'page.tsx');
      assert.ok(fs.existsSync(pagePath), `Missing App Router page for internal link "${route}"`);
    }
  });

  it('production readiness files exist (error boundaries, SEO, API routes, CI, env example)', () => {
    const requiredFiles = [
      'app/not-found.tsx',
      'app/error.tsx',
      'app/global-error.tsx',
      'app/robots.ts',
      'app/sitemap.ts',
      'app/api/health/route.ts',
      'app/api/join/route.ts',
      '.env.example',
      '.github/workflows/ci.yml',
    ];

    for (const rel of requiredFiles) {
      assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing ${rel}`);
    }
  });
});

describe('Join validation & rate limiter unit tests', () => {
  it('accepts a valid submission and trims/strips control characters', () => {
    const result = validateJoinSubmission({
      name: '  Ada Lovelace\u0000  ',
      email: 'ada@cbit.org.in',
      idea: 'Building a telemetry payload for CanSat.',
    });
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.data.name, 'Ada Lovelace');
      assert.equal(result.data.email, 'ada@cbit.org.in');
      assert.equal(result.data.idea, 'Building a telemetry payload for CanSat.');
    }
  });

  it('rejects non-object payloads, missing fields, invalid emails, and out-of-range lengths', () => {
    assert.equal(validateJoinSubmission(null).ok, false);
    assert.equal(validateJoinSubmission([]).ok, false);
    assert.equal(validateJoinSubmission({}).ok, false);

    const badEmail = validateJoinSubmission({
      name: 'Test',
      email: 'not-an-email',
      idea: 'Valid long enough project idea.',
    });
    assert.equal(badEmail.ok, false);
    if (!badEmail.ok) assert.ok(badEmail.fieldErrors.email);

    const shortIdea = validateJoinSubmission({
      name: 'Test',
      email: 'test@example.com',
      idea: 'Hi',
    });
    assert.equal(shortIdea.ok, false);
    if (!shortIdea.ok) assert.ok(shortIdea.fieldErrors.idea);

    const longName = validateJoinSubmission({
      name: 'A'.repeat(101),
      email: 'test@example.com',
      idea: 'Valid long enough project idea.',
    });
    assert.equal(longName.ok, false);
    if (!longName.ok) assert.ok(longName.fieldErrors.name);
  });

  it('stripControlChars preserves newlines/tabs while removing NUL and ASCII control chars', () => {
    assert.equal(stripControlChars('a\u0000b\tc\nd\u001fe'), 'ab\tc\nde');
  });

  it('enforces sliding-window rate limits and resets after window expiry', () => {
    const key = 'test-client-rate-limit';
    const t0 = 1_700_000_000_000;
    const opts = { maxRequests: 2, windowMs: 1000 };

    assert.equal(checkRateLimit(key, opts, t0).allowed, true);
    assert.equal(checkRateLimit(key, opts, t0 + 100).allowed, true);

    const blocked = checkRateLimit(key, opts, t0 + 200);
    assert.equal(blocked.allowed, false);
    assert.ok(blocked.retryAfterSeconds >= 1);

    assert.equal(checkRateLimit(key, opts, t0 + 1100).allowed, true);
  });
});
