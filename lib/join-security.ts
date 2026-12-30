const MAX_REDIRECT_HOPS = 3;

export function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    lower === 'localhost' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  // IPv4 private/loopback/link-local ranges
  const ipv4 = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }

  // IPv6 unique local (fc00::/7), link-local (fe80::/10), IPv4-mapped loopback/private
  if (lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
    return true;
  }
  if (lower.startsWith('::ffff:')) {
    const rest = lower.slice(7);
    const hexMatch = rest.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (hexMatch) {
      const hi = parseInt(hexMatch[1], 16);
      const lo = parseInt(hexMatch[2], 16);
      const mappedIpv4 = `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
      return isPrivateOrLoopbackHost(mappedIpv4);
    }
    return isPrivateOrLoopbackHost(rest);
  }
  // IPv6 unspecified (::) or IPv4-compatible legacy forms
  if (lower === '::' || lower === '0:0:0:0:0:0:0:0' || lower === '0:0:0:0:0:0:0:1') {
    return true;
  }

  return false;
}

export function validateWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    if (isPrivateOrLoopbackHost(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function extractClientIp(headers: { get(name: string): string | null }): string {
  const vercelForwarded = headers.get('x-vercel-forwarded-for');
  if (vercelForwarded) {
    const parts = vercelForwarded.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[0];
  }

  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded.split(',').map((s) => s.trim()).filter(Boolean);
    // Use rightmost proxy-appended hop to avoid trusting spoofed client-supplied leftmost values
    if (parts.length > 0) return parts[parts.length - 1];
  }

  return 'unknown';
}

export function isSameOriginRequest(
  headers: { get(name: string): string | null },
  requestOrigin: string
): boolean {
  const secFetchSite = headers.get('sec-fetch-site')?.trim().toLowerCase();
  if (secFetchSite === 'cross-site') {
    return false;
  }

  const origin = headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).origin === requestOrigin;
  } catch {
    return false;
  }
}

export function isWebhookPayloadAccepted(contentType: string | null, bodyText: string): boolean {
  const normalizedType = (contentType || '').toLowerCase();
  // Reject HTML 200 responses (e.g., Google Accounts Sign-In redirect on misconfigured Apps Script)
  if (normalizedType.includes('text/html') || normalizedType.includes('application/xhtml+xml')) {
    return false;
  }

  const trimmed = bodyText.trim();
  if (!trimmed) return true;

  if (/^<!doctype\s+html/i.test(trimmed) || /^<html[\s>]/i.test(trimmed)) {
    return false;
  }

  try {
    const parsed = JSON.parse(trimmed) as { ok?: boolean };
    if (parsed && typeof parsed === 'object' && parsed.ok === false) {
      return false;
    }
  } catch {
    // Non-JSON, non-HTML 2xx responses (e.g., plain text "ok") are accepted for generic webhooks
  }

  return true;
}

export async function postWebhookSafely(
  initialUrl: URL,
  bodyJson: string,
  timeoutMs: number,
  fetchImpl: typeof fetch = fetch
): Promise<Response> {
  const deadline = Date.now() + timeoutMs;
  let currentUrl = initialUrl;
  let method: 'POST' | 'GET' = 'POST';
  let body: string | undefined = bodyJson;

  for (let hop = 0; hop <= MAX_REDIRECT_HOPS; hop++) {
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      throw new Error('Webhook request timed out');
    }

    const res = await fetchImpl(currentUrl.toString(), {
      method,
      headers: method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
      redirect: 'manual',
      body: method === 'POST' ? body : undefined,
      signal: AbortSignal.timeout(remaining),
    });

    if (res.status < 300 || res.status >= 400) {
      return res;
    }

    const location = res.headers.get('location');
    if (!location) {
      return res;
    }

    if (hop === MAX_REDIRECT_HOPS) {
      throw new Error('Webhook exceeded maximum redirect hops');
    }

    const resolved = new URL(location, currentUrl);
    const validated = validateWebhookUrl(resolved.toString());
    if (!validated) {
      throw new Error('Webhook redirected to an unsafe or non-HTTPS URL');
    }

    // Never forward POST body (which may contain webhook secret) across origins on 307/308
    if (res.status === 307 || res.status === 308) {
      if (validated.origin !== initialUrl.origin) {
        throw new Error('Refusing cross-origin POST redirect');
      }
    } else {
      // Standard 301/302/303 redirect (e.g., Google Apps Script 302 to script.googleusercontent.com)
      method = 'GET';
      body = undefined;
    }

    currentUrl = validated;
  }

  throw new Error('Webhook exceeded maximum redirect hops');
}
