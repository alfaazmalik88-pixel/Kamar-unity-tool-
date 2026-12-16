/**
 * Cloudflare Worker Entry Point — FastUtility (viralclipai.in)
 *
 * Handles:
 *  - POST /api/create-order   : Creates a real Razorpay Order via Basic Auth
 *  - POST /api/verify-payment : Verifies Razorpay HMAC-SHA256 payment signature
 *  - GET  /*                  : Serves built Vite static assets via env.ASSETS
 *                               with SPA /index.html fallback and edge SEO meta tags
 *
 * Required Cloudflare Worker Secrets / Environment Variables:
 *  - RAZORPAY_KEY_ID
 *  - RAZORPAY_KEY_SECRET
 */

interface AssetFetcher {
  fetch(input: Request | URL | string, init?: RequestInit): Promise<Response>;
}

interface WorkerEnv {
  ASSETS: AssetFetcher;
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

interface HTMLRewriterElement {
  setInnerContent(content: string): void;
  setAttribute(name: string, value: string): void;
}

interface HTMLRewriterInstance {
  on(
    selector: string,
    handlers: { element?: (el: HTMLRewriterElement) => void }
  ): HTMLRewriterInstance;
  transform(response: Response): Response;
}

declare const HTMLRewriter:
  | (new () => HTMLRewriterInstance)
  | undefined;

const SITE_ORIGIN = 'https://viralclipai.in';

const ALLOWED_ORIGINS = new Set<string>([
  'https://viralclipai.in',
  'https://www.viralclipai.in',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:8787',
  'http://127.0.0.1:8787',
]);

const ROUTE_META: Record<
  string,
  { title: string; description: string; keywords: string; canonical: string }
> = {
  '/': {
    title: 'FastUtility – Free GST Bill Maker, Sarkari Exam & PDF Tools 2027',
    description:
      'FastUtility offers 14 fast browser-native tools for 2027: GST Bill Maker PDF, Passport Photo & Signature Resizer (20KB-50KB), Shaadi Bio-Data PDF, ATS Resume Builder, UPI QR & Cash Memo Maker.',
    keywords:
      'fastutility, gst bill maker online 2027, gst invoice generator pdf 2027, sarkari exam tools 2027, photo resizer 20kb 50kb 2027, shaadi biodata maker pdf 2027, resume builder 2027',
    canonical: `${SITE_ORIGIN}/`,
  },
  '/gst-bill-maker': {
    title: 'GST Bill Maker Online PDF – Free GST Tax Invoice Generator 2027 | FastUtility',
    description:
      'Create professional A4 GST Tax Invoice & Bill PDF online with automatic CGST, SGST & IGST calculation, HSN codes, and 20 business bill themes on FastUtility. No login required.',
    keywords:
      'gst bill maker online 2027, gst invoice generator pdf 2027, free gst bill format a4 2027, cgst sgst igst tax invoice maker, fastutility gst bill maker, hsn code gst calculator',
    canonical: `${SITE_ORIGIN}/gst-bill-maker`,
  },
  '/gst-invoice-maker': {
    title: 'GST Bill Maker Online PDF – Free GST Tax Invoice Generator 2027 | FastUtility',
    description:
      'Create professional A4 GST Tax Invoice & Bill PDF online with automatic CGST, SGST & IGST calculation, HSN codes, and 20 business bill themes on FastUtility. No login required.',
    keywords:
      'gst bill maker online 2027, gst invoice generator pdf 2027, free gst bill format a4 2027, cgst sgst igst tax invoice maker, fastutility gst bill maker',
    canonical: `${SITE_ORIGIN}/gst-bill-maker`,
  },
  '/gst-bill': {
    title: 'GST Bill Maker Online PDF – Free GST Tax Invoice Generator 2027 | FastUtility',
    description:
      'Create professional A4 GST Tax Invoice & Bill PDF online with automatic CGST, SGST & IGST calculation, HSN codes, and 20 business bill themes on FastUtility. No login required.',
    keywords:
      'gst bill maker online 2027, gst invoice generator pdf 2027, free gst bill format a4 2027, cgst sgst igst tax invoice maker',
    canonical: `${SITE_ORIGIN}/gst-bill-maker`,
  },
  '/gst-calculator-invoice': {
    title: 'GST Calculator & Tax Invoice Generator PDF 2027 | FastUtility',
    description:
      'Calculate Inclusive & Exclusive GST across 5%, 12%, 18% and 28% slabs with CGST/SGST/IGST split, HSN code lookup, and A4 GST Bill PDF export on FastUtility.',
    keywords:
      'gst calculator india 2027, gst bill maker online 2027, cgst sgst igst calculator, hsn code gst rate lookup, fastutility gst calculator',
    canonical: `${SITE_ORIGIN}/gst-calculator-invoice`,
  },
  '/marriage-biodata-maker': {
    title: 'Free Shaadi Bio-Data Maker Online PDF 2027 | FastUtility',
    description:
      'Create traditional Hindu, Islamic, Christian, Sikh, and Modern marriage bio-data PDFs with 1-page HD A4 templates on FastUtility. Instant preview & download.',
    keywords:
      'shaadi biodata maker online 2027, marriage biodata format pdf 2027, hindu biodata maker, muslim nikah biodata pdf, fastutility biodata',
    canonical: `${SITE_ORIGIN}/marriage-biodata-maker`,
  },
  '/professional-cv-maker': {
    title: 'Professional CV & ATS Resume Builder Online PDF 2027 | FastUtility',
    description:
      'Build ATS-friendly 1-page A4 resumes for freshers and professionals on FastUtility. Free clean Black & White laser format and designer color PDF themes.',
    keywords:
      'ats resume builder online 2027, free cv maker pdf india 2027, fresher resume format a4, fastutility resume builder',
    canonical: `${SITE_ORIGIN}/professional-cv-maker`,
  },
  '/photo-signature-resizer': {
    title: 'Photo & Signature Resizer (20KB–50KB & 10KB–20KB) 2027 | FastUtility',
    description:
      'Resize passport photos to 20KB-50KB (3.5x4.5cm) and signatures to 10KB-20KB for SSC, UPSC, IBPS, Railway & State PSC exam forms directly in your browser on FastUtility.',
    keywords:
      'photo resizer 20kb to 50kb 2027, signature resizer 10kb to 20kb 2027, ssc upsc photo compressor, fastutility resizer',
    canonical: `${SITE_ORIGIN}/photo-signature-resizer`,
  },
  '/name-date-on-photo-dop': {
    title: 'Name & Date on Photo Maker (DOP) for SSC & UPSC 2027 | FastUtility',
    description:
      'Add candidate full name and Date of Photo (DD-MM-YYYY) on a clean white bottom strip under 50KB JPG for SSC, UPSC & Govt exams on FastUtility.',
    keywords:
      'name and date on photo maker 2027, dop photo maker online, ssc photo with date generator, fastutility dop',
    canonical: `${SITE_ORIGIN}/name-date-on-photo-dop`,
  },
  '/upi-qr-code-generator': {
    title: 'UPI QR Code Generator (No Expiry) – Shop, URL & Text 2027 | FastUtility',
    description:
      'Generate no-expiry UPI payment QR codes for Google Pay, PhonePe, Paytm & BHIM plus Website URL QR codes in high-resolution PNG and SVG on FastUtility.',
    keywords:
      'upi qr code generator 2027, shop payment qr standee maker, custom amount upi qr, fastutility qr generator',
    canonical: `${SITE_ORIGIN}/upi-qr-code-generator`,
  },
  '/cash-memo-receipt-maker': {
    title: 'Cash Memo & Non-GST Retail Receipt Maker (A4 & 80mm POS) 2027 | FastUtility',
    description:
      'Generate instant Non-GST Cash Memos and shop estimates with auto-total, Rupees in Words, A4/80mm thermal PDF & WhatsApp sharing on FastUtility.',
    keywords:
      'cash memo maker online 2027, non gst bill generator pdf, kacha bill format, 80mm thermal receipt maker',
    canonical: `${SITE_ORIGIN}/cash-memo-receipt-maker`,
  },
  '/sarkari-age-calculator': {
    title: 'Sarkari Exam Age Calculator & Cutoff Eligibility Checker 2027 | FastUtility',
    description:
      'Calculate exact age in years, months, and days on UPSC, SSC, IBPS, Railway & Police cutoff dates with category relaxation check on FastUtility.',
    keywords:
      'sarkari exam age calculator 2027, ssc upsc age eligibility checker, age cutoff calculator india',
    canonical: `${SITE_ORIGIN}/sarkari-age-calculator`,
  },
  '/photo-book-pdf-maker': {
    title: 'Photo Book PDF Maker – Merge Multiple Photos to A4 PDF 2027 | FastUtility',
    description:
      'Combine multiple photos, marksheets, and documents into a clean printable A4 PDF booklet directly inside your browser on FastUtility.',
    keywords:
      'photo to pdf maker online 2027, merge multiple photos into pdf, jpg to a4 pdf free',
    canonical: `${SITE_ORIGIN}/photo-book-pdf-maker`,
  },
  '/tools/reels-safe-zone-checker': {
    title: 'Instagram Reels & YouTube Shorts Safe-Zone Checker 2027 | FastUtility',
    description:
      'Preview Instagram Reels, YouTube Shorts, and TikTok UI overlay safe zones on 9:16 images and video frames directly in your browser on FastUtility.',
    keywords:
      'reels safe zone checker 2027, youtube shorts safe area overlay, 9:16 video safe zone tool',
    canonical: `${SITE_ORIGIN}/tools/reels-safe-zone-checker`,
  },
  '/tools/youtube-thumbnail-downloader': {
    title: 'YouTube HD Thumbnail Downloader (1280x720 MaxRes & Shorts) | FastUtility',
    description:
      'Extract and download Max Resolution HD (1280x720), SD, and HQ thumbnails from any YouTube video or Shorts URL instantly on FastUtility.',
    keywords:
      'youtube thumbnail downloader hd, download youtube shorts thumbnail, 1280x720 thumbnail saver',
    canonical: `${SITE_ORIGIN}/tools/youtube-thumbnail-downloader`,
  },
  '/tools/reels-script-timer': {
    title: 'Reels & Shorts Script Timer – Voiceover Duration Calculator | FastUtility',
    description:
      'Calculate exact speaking duration in seconds for Hindi, Hinglish, and English Reels & Shorts scripts with live WPM pacing on FastUtility.',
    keywords:
      'reels script timer, voiceover duration calculator, speech length timer wpm',
    canonical: `${SITE_ORIGIN}/tools/reels-script-timer`,
  },
  '/tools/instagram-caption-formatter': {
    title: 'Instagram Caption & Bio Line-Break Formatter | FastUtility',
    description:
      'Add clean invisible line breaks to Instagram captions and bios so paragraphs never collapse when pasted, with live character counters on FastUtility.',
    keywords:
      'instagram caption line break formatter, invisible space instagram bio, ig paragraph spacer',
    canonical: `${SITE_ORIGIN}/tools/instagram-caption-formatter`,
  },
  '/tools/stylish-font-bgmi-name-generator': {
    title: 'Instagram & BGMI Stylish Font Name Generator (30 Fonts) | FastUtility',
    description:
      'Generate 30 stylish Unicode fonts, Instagram bio styles, and 1-tap BGMI Pro Name Frames with instant copy on FastUtility.',
    keywords:
      'instagram stylish font generator, bgmi stylish name generator, unicode fancy bio fonts',
    canonical: `${SITE_ORIGIN}/tools/stylish-font-bgmi-name-generator`,
  },
  '/blogs': {
    title: '45 Sarkari Exam & Business Hinglish Guides 2027 | FastUtility',
    description:
      'Read 45 step-by-step Hinglish guides for UPSC/SSC photo & DOP specs, GST billing, UPI QR codes, Cash Memos, ATS resumes, and Shaadi bio-data on FastUtility.',
    keywords:
      'fastutility guides 2027, gst invoice rules india, sarkari exam photo guide, shadi biodata tips',
    canonical: `${SITE_ORIGIN}/blogs`,
  },
  '/about': {
    title: 'About Us – Privacy-First Browser Utility Hub | FastUtility',
    description:
      'Learn about FastUtility, offering 14 fast, 100% browser-native tools for GST billing, Sarkari exams, PDF documents, and social creators.',
    keywords: 'about fastutility, browser utility tools india',
    canonical: `${SITE_ORIGIN}/about`,
  },
  '/contact': {
    title: 'Contact Us & Customer Support | FastUtility',
    description:
      'Need help with a tool or Razorpay PDF download on FastUtility? Reach our support team at kamarpathan0786@gmail.com.',
    keywords: 'contact fastutility, fastutility support email',
    canonical: `${SITE_ORIGIN}/contact`,
  },
  '/privacy-policy': {
    title: 'Privacy Policy – 100% Client-Side Browser Privacy | FastUtility',
    description:
      'Read the Privacy Policy for FastUtility. Your files and document details are processed locally in your browser and are never saved on our servers.',
    keywords: 'fastutility privacy policy, browser privacy',
    canonical: `${SITE_ORIGIN}/privacy-policy`,
  },
  '/terms': {
    title: 'Terms & Conditions | FastUtility',
    description:
      'Terms and Conditions governing the use of FastUtility online GST billing, document, exam, and creator tools.',
    keywords: 'fastutility terms and conditions',
    canonical: `${SITE_ORIGIN}/terms`,
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy (Razorpay PDF Downloads) | FastUtility',
    description:
      'Refund and Cancellation Policy for FastUtility explaining instant digital PDF delivery for ₹19/₹49 Razorpay downloads.',
    keywords: 'fastutility refund policy, razorpay digital pdf refund',
    canonical: `${SITE_ORIGIN}/refund-policy`,
  },
};

function resolveAllowedOrigin(request: Request): string {
  const reqOrigin = request.headers.get('Origin');
  const selfOrigin = new URL(request.url).origin;

  if (!reqOrigin) {
    return selfOrigin;
  }

  if (reqOrigin === selfOrigin || ALLOWED_ORIGINS.has(reqOrigin)) {
    return reqOrigin;
  }

  try {
    const parsed = new URL(reqOrigin);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname.endsWith('.workers.dev') || parsed.hostname.endsWith('.pages.dev'))
    ) {
      return reqOrigin;
    }
  } catch {
    // Ignore malformed Origin header
  }

  return selfOrigin;
}

function getCorsHeaders(request: Request): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': resolveAllowedOrigin(request),
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  request: Request
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...getCorsHeaders(request),
    },
  });
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function computeHmacSha256Hex(secret: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signatureBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  const bytes = new Uint8Array(signatureBuffer);
  let hex = '';
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

async function handleCreateOrder(request: Request, env: WorkerEnv): Promise<Response> {
  const keyId = typeof env.RAZORPAY_KEY_ID === 'string' ? env.RAZORPAY_KEY_ID.trim() : '';
  const keySecret =
    typeof env.RAZORPAY_KEY_SECRET === 'string' ? env.RAZORPAY_KEY_SECRET.trim() : '';

  if (!keyId || !keySecret) {
    return jsonResponse({ error: 'Missing Razorpay server credentials' }, 500, request);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ error: 'Invalid JSON request body.' }, 400, request);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400, request);
  }

  const rawAmount = Number(body.amount);
  // Expect amount in paise (e.g. 1900 for ₹19, 4900 for ₹49). Allow ₹1 (100) to ₹50,000 (5000000).
  if (!Number.isInteger(rawAmount) || rawAmount < 100 || rawAmount > 5000000) {
    return jsonResponse(
      { error: 'Invalid amount. Provide an integer amount in paise between 100 and 5000000.' },
      400,
      request
    );
  }

  const productName =
    typeof body.product === 'string' && body.product.trim()
      ? body.product.trim().slice(0, 80)
      : 'FastUtility Digital PDF Download';

  const customReceipt =
    typeof body.receipt === 'string' && /^[a-zA-Z0-9_-]{4,40}$/.test(body.receipt.trim())
      ? body.receipt.trim()
      : '';

  const receipt =
    customReceipt ||
    `fu_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`.slice(0, 40);

  const authHeader = `Basic ${btoa(`${keyId}:${keySecret}`)}`;

  let razorpayRes: Response;
  try {
    razorpayRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: rawAmount,
        currency: 'INR',
        receipt,
        notes: {
          product: productName,
          source: 'viralclipai.in',
        },
      }),
    });
  } catch {
    return jsonResponse(
      { error: 'Unable to reach Razorpay Orders API. Please try again.' },
      502,
      request
    );
  }

  const razorpayData = (await razorpayRes.json().catch(() => null)) as {
    id?: string;
    amount?: number;
    currency?: string;
    receipt?: string;
    error?: { description?: string };
  } | null;

  if (!razorpayRes.ok || !razorpayData?.id) {
    const errorMessage =
      razorpayData?.error?.description ||
      `Razorpay order creation failed (HTTP ${razorpayRes.status}).`;
    return jsonResponse(
      { error: errorMessage },
      razorpayRes.status >= 400 && razorpayRes.status < 500 ? razorpayRes.status : 502,
      request
    );
  }

  return jsonResponse(
    {
      id: razorpayData.id,
      order_id: razorpayData.id,
      amount: razorpayData.amount ?? rawAmount,
      currency: razorpayData.currency || 'INR',
      receipt: razorpayData.receipt || receipt,
      key_id: keyId,
    },
    200,
    request
  );
}

async function handleVerifyPayment(request: Request, env: WorkerEnv): Promise<Response> {
  const keySecret =
    typeof env.RAZORPAY_KEY_SECRET === 'string' ? env.RAZORPAY_KEY_SECRET.trim() : '';

  if (!keySecret) {
    return jsonResponse(
      { verified: false, error: 'Missing Razorpay server credentials' },
      500,
      request
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse(
        { verified: false, error: 'Invalid JSON request body.' },
        400,
        request
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse(
      { verified: false, error: 'Invalid JSON request body.' },
      400,
      request
    );
  }

  const orderId =
    typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
  const paymentId =
    typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
  const signature =
    typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

  if (
    !orderId ||
    !paymentId ||
    !signature ||
    orderId.length > 128 ||
    paymentId.length > 128 ||
    !/^[a-fA-F0-9]{64}$/.test(signature)
  ) {
    return jsonResponse({ verified: false, error: 'Invalid signature' }, 400, request);
  }

  const expectedSignature = await computeHmacSha256Hex(keySecret, `${orderId}|${paymentId}`);
  const isValid = timingSafeEqualHex(expectedSignature, signature.toLowerCase());

  if (!isValid) {
    return jsonResponse({ verified: false, error: 'Invalid signature' }, 400, request);
  }

  return jsonResponse(
    {
      verified: true,
      order_id: orderId,
      payment_id: paymentId,
    },
    200,
    request
  );
}

function applySeoMetaTags(response: Response, pathname: string): Response {
  const contentType = response.headers.get('Content-Type') || '';
  if (!contentType.includes('text/html') || typeof HTMLRewriter === 'undefined') {
    return response;
  }

  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const meta = ROUTE_META[normalizedPath] || {
    ...ROUTE_META['/'],
    canonical: `${SITE_ORIGIN}${normalizedPath === '/' ? '/' : normalizedPath}`,
  };

  const rewritten = new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[name="keywords"]', {
      element(el) {
        el.setAttribute('content', meta.keywords);
      },
    })
    .on('meta[name="author"]', {
      element(el) {
        el.setAttribute('content', 'FastUtility');
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', meta.canonical);
      },
    })
    .on('meta[property="og:site_name"]', {
      element(el) {
        el.setAttribute('content', 'FastUtility');
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', meta.canonical);
      },
    })
    .transform(response);

  const headers = new Headers(rewritten.headers);
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate');

  return new Response(rewritten.body, {
    status: rewritten.status,
    statusText: rewritten.statusText,
    headers,
  });
}

const STATIC_FILE_EXT_RE =
  /\.(js|mjs|css|png|jpe?g|webp|gif|svg|ico|xml|txt|json|woff2?|ttf|eot|map|pdf|webmanifest)$/i;

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';

    // 1. CORS preflight for API routes
    if (pathname.startsWith('/api/') && request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: getCorsHeaders(request),
      });
    }

    // 2. Backend Razorpay API routes
    if (pathname === '/api/create-order') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405, request);
      }
      return handleCreateOrder(request, env);
    }

    if (pathname === '/api/verify-payment') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405, request);
      }
      return handleVerifyPayment(request, env);
    }

    // 3. Static assets & SPA fallback for all other GET/HEAD routes
    if (!env.ASSETS) {
      return new Response('Static ASSETS binding is not configured.', { status: 500 });
    }

    let assetResponse = await env.ASSETS.fetch(request);

    if (
      assetResponse.status === 404 &&
      (request.method === 'GET' || request.method === 'HEAD') &&
      !STATIC_FILE_EXT_RE.test(pathname)
    ) {
      const indexUrl = new URL('/index.html', request.url);
      assetResponse = await env.ASSETS.fetch(
        new Request(indexUrl.toString(), {
          method: request.method,
          headers: request.headers,
        })
      );
    }

    if (request.method === 'GET' && assetResponse.ok) {
      return applySeoMetaTags(assetResponse, pathname);
    }

    return assetResponse;
  },
};
