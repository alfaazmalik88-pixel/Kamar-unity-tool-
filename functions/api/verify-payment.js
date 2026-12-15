/**
 * Cloudflare Pages Function: POST /api/verify-payment
 * Verifies Razorpay Standard Checkout HMAC-SHA256 signature using Web Crypto API
 * and context.env.RAZORPAY_KEY_SECRET.
 */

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
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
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

function timingSafeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function onRequestOptions(context) {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(context.request),
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const keySecret =
    typeof env?.RAZORPAY_KEY_SECRET === 'string' ? env.RAZORPAY_KEY_SECRET.trim() : '';

  if (!keySecret) {
    return jsonResponse(
      { verified: false, error: 'Payment verification secret is not configured.' },
      500,
      request
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ verified: false, error: 'Invalid JSON request body.' }, 400, request);
  }

  const orderId =
    typeof payload?.razorpay_order_id === 'string' ? payload.razorpay_order_id.trim() : '';
  const paymentId =
    typeof payload?.razorpay_payment_id === 'string' ? payload.razorpay_payment_id.trim() : '';
  const signature =
    typeof payload?.razorpay_signature === 'string' ? payload.razorpay_signature.trim() : '';

  if (
    !/^order_[a-zA-Z0-9]+$/.test(orderId) ||
    !/^pay_[a-zA-Z0-9]+$/.test(paymentId) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return jsonResponse(
      { verified: false, error: 'Invalid Razorpay payment verification parameters.' },
      400,
      request
    );
  }

  try {
    const encoder = new TextEncoder();
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(keySecret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signatureBuffer = await crypto.subtle.sign(
      'HMAC',
      cryptoKey,
      encoder.encode(`${orderId}|${paymentId}`)
    );

    const expectedHex = Array.from(new Uint8Array(signatureBuffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');

    const verified = timingSafeEqualHex(expectedHex, signature.toLowerCase());

    if (!verified) {
      return jsonResponse(
        { verified: false, error: 'Payment signature verification failed.' },
        400,
        request
      );
    }

    return jsonResponse({ verified: true, paymentId, orderId }, 200, request);
  } catch {
    return jsonResponse(
      { verified: false, error: 'Unable to verify payment signature right now.' },
      500,
      request
    );
  }
}
