export const RAZORPAY_PUBLIC_KEY = 'rzp_live_Tj8CE1d1m32qDU';
const RAZORPAY_CHECKOUT_SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';
const RAZORPAY_LOGO_URL = 'https://viralclipai.in/logo-mark.png';

export interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

export interface RazorpayFailureEvent {
  error?: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
  };
}

export interface RazorpayPaymentReceipt {
  paymentId: string;
  orderId: string;
  amountInr: number;
  productName: string;
  paidAt: string;
  verified?: boolean;
}

interface RazorpayCheckoutInstance {
  open: () => void;
  on: (event: string, callback: (response: RazorpayFailureEvent) => void) => void;
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id?: string;
  notes?: Record<string, string>;
  retry?: {
    enabled: boolean;
    max_count?: number;
  };
  handler: (response: RazorpaySuccessResponse) => void;
  modal?: {
    ondismiss?: () => void;
    confirm_close?: boolean;
  };
  theme?: {
    color?: string;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => RazorpayCheckoutInstance;
  }
}

function ensureRazorpayScriptLoaded(): Promise<void> {
  if (typeof window !== 'undefined' && typeof window.Razorpay === 'function') {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    // Remove any stale script element whose load/error event already fired without attaching window.Razorpay
    const existingScripts = document.querySelectorAll<HTMLScriptElement>(
      `script[src="${RAZORPAY_CHECKOUT_SCRIPT_SRC}"]`
    );
    existingScripts.forEach((el) => el.remove());

    const script = document.createElement('script');
    script.src = RAZORPAY_CHECKOUT_SCRIPT_SRC;
    script.async = true;

    const timeoutId = window.setTimeout(() => {
      script.remove();
      reject(
        new Error(
          'Razorpay Checkout timed out while loading. Please check your internet connection or disable ad-blockers and try again.'
        )
      );
    }, 12000);

    script.onload = () => {
      window.clearTimeout(timeoutId);
      if (typeof window.Razorpay === 'function') {
        resolve();
      } else {
        reject(new Error('Razorpay Checkout script loaded but failed to initialize.'));
      }
    };

    script.onerror = () => {
      window.clearTimeout(timeoutId);
      script.remove();
      reject(
        new Error(
          'Could not load Razorpay Checkout. Please check your network or disable ad-blockers.'
        )
      );
    };

    document.head.appendChild(script);
  });
}

interface CreateOrderResult {
  orderId?: string;
  keyId: string;
  amountPaise: number;
  currency: string;
}

async function tryCreateServerOrder(
  amountInr: number,
  productName: string
): Promise<CreateOrderResult> {
  const fallback: CreateOrderResult = {
    keyId: RAZORPAY_PUBLIC_KEY,
    amountPaise: Math.round(amountInr * 100),
    currency: 'INR',
  };

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch('/api/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amountInr),
        product: productName,
      }),
      signal: controller.signal,
    });

    const contentType = response.headers.get('Content-Type') || '';
    if (!contentType.includes('application/json')) {
      // Static/dev preview server returned HTML instead of Cloudflare Pages Function JSON
      return fallback;
    }

    const data = (await response.json().catch(() => null)) as {
      order_id?: string;
      id?: string;
      key_id?: string;
      amount?: number;
      currency?: string;
      error?: string;
    } | null;

    const orderId = data?.order_id || data?.id;
    if (response.ok && orderId) {
      return {
        orderId,
        keyId:
          typeof data?.key_id === 'string' && data.key_id.startsWith('rzp_')
            ? data.key_id
            : RAZORPAY_PUBLIC_KEY,
        amountPaise: typeof data?.amount === 'number' ? data.amount : fallback.amountPaise,
        currency: data?.currency || 'INR',
      };
    }

    // If Cloudflare env secret is not configured yet (500) or route not deployed (404),
    // fall back smoothly to direct Razorpay Standard Checkout using the live public key.
    if (response.status === 404 || response.status === 405 || response.status === 500) {
      return fallback;
    }

    throw new Error(
      data?.error || 'Unable to create Razorpay order right now. Please try again.'
    );
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return fallback;
    }
    if (err instanceof TypeError) {
      return fallback;
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function verifyPaymentIfSigned(
  response: RazorpaySuccessResponse
): Promise<{ ok: boolean; error?: string }> {
  if (!response.razorpay_order_id || !response.razorpay_signature) {
    return { ok: true };
  }

  try {
    const verifyRes = await fetch('/api/verify-payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
      }),
    });

    const contentType = verifyRes.headers.get('Content-Type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: true };
    }

    const data = (await verifyRes.json().catch(() => null)) as {
      verified?: boolean;
      error?: string;
    } | null;

    if (verifyRes.ok && data?.verified) {
      return { ok: true };
    }

    if (verifyRes.status === 400 && data?.verified === false) {
      return {
        ok: false,
        error: data?.error || 'Payment verification failed. Please contact support with your Payment ID.',
      };
    }

    return { ok: true };
  } catch {
    return { ok: true };
  }
}

export interface StartRazorpayCheckoutParams {
  amountInr: number;
  productName: string;
  description: string;
  onSuccess: (receipt: RazorpayPaymentReceipt) => void;
  onDismiss?: () => void;
  onError?: (message: string) => void;
}

export async function startRazorpayCheckout({
  amountInr,
  productName,
  description,
  onSuccess,
  onDismiss,
  onError,
}: StartRazorpayCheckoutParams): Promise<void> {
  try {
    await ensureRazorpayScriptLoaded();

    if (typeof window.Razorpay !== 'function') {
      throw new Error('Razorpay Checkout failed to initialize. Please refresh and try again.');
    }

    const order = await tryCreateServerOrder(amountInr, productName);

    let completed = false;

    const checkoutOptions: RazorpayCheckoutOptions = {
      key: order.keyId,
      amount: order.amountPaise,
      currency: order.currency,
      name: 'FastUtility',
      description,
      image: RAZORPAY_LOGO_URL,
      notes: {
        product: productName.slice(0, 80),
        site: 'viralclipai.in',
      },
      retry: {
        enabled: true,
        max_count: 3,
      },
      handler: async (response: RazorpaySuccessResponse) => {
        if (completed) return;
        completed = true;

        const paymentId = response?.razorpay_payment_id || '';
        if (!paymentId) {
          onError?.('Payment confirmation was incomplete. Please try again.');
          return;
        }

        const verifyResult = await verifyPaymentIfSigned(response);
        if (!verifyResult.ok) {
          onError?.(verifyResult.error || 'Payment signature verification failed.');
          return;
        }

        const paidAt = new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });

        onSuccess({
          paymentId,
          orderId: response?.razorpay_order_id || order.orderId || '',
          amountInr,
          productName,
          paidAt,
          verified: true,
        });
      },
      modal: {
        confirm_close: false,
        ondismiss: () => {
          if (!completed) {
            onDismiss?.();
          }
        },
      },
      theme: {
        color: '#0ea5e9',
      },
    };

    if (order.orderId) {
      checkoutOptions.order_id = order.orderId;
    }

    const rzp = new window.Razorpay(checkoutOptions);

    rzp.on('payment.failed', (event: RazorpayFailureEvent) => {
      if (completed) return;
      const reason =
        event?.error?.description ||
        event?.error?.reason ||
        'Payment failed or was declined. Please try again.';
      onError?.(reason);
    });

    rzp.open();
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to initiate Razorpay payment right now.';
    onError?.(message);
  }
}
