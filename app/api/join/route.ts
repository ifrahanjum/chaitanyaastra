import { NextRequest, NextResponse } from 'next/server';
import { validateJoinSubmission } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rate-limit';
import {
  extractClientIp,
  isSameOriginRequest,
  isWebhookPayloadAccepted,
  postWebhookSafely,
  validateWebhookUrl,
} from '@/lib/join-security';

const MAX_BODY_BYTES = 16 * 1024;
const WEBHOOK_TIMEOUT_MS = 10000;

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req.headers, req.nextUrl.origin)) {
    return NextResponse.json({ error: 'Forbidden origin.' }, { status: 403 });
  }

  const contentType = req.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 });
  }

  const rawContentLength = req.headers.get('content-length');
  if (rawContentLength !== null) {
    const contentLength = Number(rawContentLength);
    if (!Number.isFinite(contentLength) || contentLength < 0) {
      return NextResponse.json({ error: 'Invalid Content-Length header.' }, { status: 400 });
    }
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request payload too large.' }, { status: 413 });
    }
  }

  const ip = extractClientIp(req.headers);
  const limit = checkRateLimit(`join:${ip}`, { maxRequests: 5, windowMs: 15 * 60 * 1000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    const rawText = await req.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request payload too large.' }, { status: 413 });
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const validation = validateJoinSubmission(body);
  if (!validation.ok) {
    return NextResponse.json(
      { error: validation.error, fieldErrors: validation.fieldErrors },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.JOIN_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        error: 'Form delivery is not configured yet on this server.',
        code: 'WEBHOOK_UNCONFIGURED',
      },
      { status: 503 }
    );
  }

  const parsedWebhook = validateWebhookUrl(webhookUrl);
  if (!parsedWebhook) {
    console.error('Invalid JOIN_WEBHOOK_URL configuration (must be a public https:// URL).');
    return NextResponse.json(
      { error: 'Form delivery service is misconfigured.' },
      { status: 500 }
    );
  }

  try {
    const webhookSecret = process.env.JOIN_WEBHOOK_SECRET?.trim();
    const payload = JSON.stringify({
      ...validation.data,
      submittedAt: new Date().toISOString(),
      source: 'astra-web-contact',
      ...(webhookSecret ? { secret: webhookSecret } : {}),
    });

    const upstream = await postWebhookSafely(parsedWebhook, payload, WEBHOOK_TIMEOUT_MS);

    if (!upstream.ok) {
      console.error('Join webhook rejected submission with status:', upstream.status);
      return NextResponse.json(
        { error: 'Unable to deliver submission right now. Please try again later.' },
        { status: 502 }
      );
    }

    const upstreamText = await upstream.text().catch(() => '');
    if (!isWebhookPayloadAccepted(upstream.headers.get('content-type'), upstreamText)) {
      console.error('Join webhook returned an unexpected HTML or ok:false response.');
      return NextResponse.json(
        { error: 'Unable to deliver submission right now. Please try again later.' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, message: 'Submission received.' },
      { status: 201 }
    );
  } catch {
    console.error('Join webhook request failed or timed out.');
    return NextResponse.json(
      { error: 'Unable to deliver submission right now. Please try again later.' },
      { status: 502 }
    );
  }
}
