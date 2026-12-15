/**
 * Cloudflare Pages Function: POST /api/create-order
 * Creates a real Razorpay Order in INR using Cloudflare environment variables:
 *   - context.env.RAZORPAY_KEY_ID (defaults to live public key if omitted)
 *   - context.env.RAZORPAY_KEY_SECRET (required server secret)
 */

const DEFAULT_PUBLIC_KEY_ID = 'rzp_live_Tj8CE1d1m32qDU';

const ALLOWED_ORIGINS = new Set([
  'https://viralclipai.in',
  'https://www.viralclipai.in',
  'http://localhost:3000',
  'http://localhost:8788',
]);

function getCorsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  let requestOrigin = '';
  try {
    requestOrigin = new URL(request.url).origin;
  } catch {
    requestOrigin = '';
  }

  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  };

  if (
    origin &&
    (ALLOWED_ORIGINS.has(origin) ||
      origin === requestOrigin ||
      /^https:\/\/[a-z0-9-]+\.pages\.dev$/i.test(origin))
  ) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
  }

  return headers;
}

function jsonResponse(body, status, request) {
  return new Response(JSON.stringify(body), {
    status,
    headers: getCorsHeaders(request),
  });
}

function sanitizeText(value, maxLength, fallback) {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[^\w\s\-().₹/]/g, '').trim().slice(0, maxLength);
  return cleaned || fallback;
}

function sanitizeReceipt(value) {
  if (typeof value === 'string') {
    const cleaned = value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
    if (cleaned.length >= 4) return cleaned;
  }
  const randomSuffix = Math.random().toString(36).slice(2, 8);
  return `fu_${Date.now()}_${randomSuffix}`.slice(0, 40);
}

export async function onRequestOptions(context) {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(context.request),
  });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const hasSecret =
    typeof env?.RAZORPAY_KEY_SECRET === 'string' && env.RAZORPAY_KEY_SECRET.trim().length > 0;
  return jsonResponse({ ok: true, configured: hasSecret }, 200, request);
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const keyId =
    typeof env?.RAZORPAY_KEY_ID === 'string' && env.RAZORPAY_KEY_ID.trim().length > 0
      ? env.RAZORPAY_KEY_ID.trim()
      : DEFAULT_PUBLIC_KEY_ID;
  const keySecret =
    typeof env?.RAZORPAY_KEY_SECRET === 'string' ? env.RAZORPAY_KEY_SECRET.trim() : '';

  if (!keySecret) {
    return jsonResponse(
      { error: 'Payment gateway secret is not configured on the server.' },
      500,
      request
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400, request);
  }

  const rawAmount = Number(payload?.amount);
  if (
    !Number.isFinite(rawAmount) ||
    !Number.isInteger(rawAmount) ||
    rawAmount < 1 ||
    rawAmount > 50000
  ) {
    return jsonResponse(
      { error: 'Invalid amount. Amount must be a valid whole INR value.' },
      400,
      request
    );
  }

  const amountInPaise = rawAmount * 100;
  const productName = sanitizeText(payload?.product, 80, 'FastUtility Digital Download');
  const receipt = sanitizeReceipt(payload?.receipt);

  try {
    const basicAuth = btoa(`${keyId}:${keySecret}`);

    const razorpayResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${basicAuth}`,
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: 'INR',
        receipt,
        notes: {
          product: productName,
          site: 'viralclipai.in',
        },
      }),
    });

    const razorpayData = await razorpayResponse.json().catch(() => null);

    if (!razorpayResponse.ok || !razorpayData?.id) {
      const safeDescription =
        typeof razorpayData?.error?.description === 'string'
          ? razorpayData.error.description.slice(0, 160)
          : 'Unable to create Razorpay order.';

      return jsonResponse({ error: safeDescription }, 502, request);
    }

    return jsonResponse(
      {
        order_id: razorpayData.id,
        id: razorpayData.id,
        key_id: keyId,
        amount: razorpayData.amount,
        currency: razorpayData.currency || 'INR',
        receipt: razorpayData.receipt || receipt,
      },
      200,
      request
    );
  } catch {
    return jsonResponse(
      { error: 'Could not connect to Razorpay Orders API. Please try again.' },
      502,
      request
    );
  }
}
