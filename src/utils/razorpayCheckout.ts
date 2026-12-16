const RAZORPAY_CHECKOUT_SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';
const RAZORPAY_LOGO_URL = 'https://viralclipai.in/logo-mark.png';

export interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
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
  verified: boolean;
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
  order_id: string;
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

interface ServerOrderData {
  id: string;
  amount: number;
  currency: string;
  key_id: string;
}

async function createServerOrder(
  amountPaise: number,
  productName: string
): Promise<ServerOrderData> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch('/api/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        product: productName,
      }),
      signal: controller.signal,
    });

    const contentType = response.headers.get('Content-Type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error(
        `Payment server error (HTTP ${response.status}): /api/create-order did not return JSON. Ensure the Cloudflare Worker backend is deployed.`
      );
    }

    const data = (await response.json().catch(() => null)) as {
      id?: string;
      order_id?: string;
      amount?: number;
      currency?: string;
      key_id?: string;
      error?: string;
    } | null;

    if (!response.ok) {
      throw new Error(
        data?.error || `Unable to create Razorpay order (HTTP ${response.status}).`
      );
    }

    const orderId = data?.id || data?.order_id;
    const keyId = data?.key_id;
    const orderAmount = typeof data?.amount === 'number' ? data.amount : amountPaise;
    const orderCurrency = data?.currency || 'INR';

    if (!orderId || !keyId) {
      throw new Error(
        data?.error || 'Payment server returned an incomplete Razorpay order response.'
      );
    }

    return {
      id: orderId,
      amount: orderAmount,
      currency: orderCurrency,
      key_id: keyId,
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Payment server timed out while creating order. Please try again.');
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function verifyServerPayment(
  response: RazorpaySuccessResponse
): Promise<{ verified: boolean; error?: string }> {
  if (
    !response.razorpay_order_id ||
    !response.razorpay_payment_id ||
    !response.razorpay_signature
  ) {
    return {
      verified: false,
      error: 'Incomplete Razorpay payment response. Missing order ID, payment ID, or signature.',
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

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
      signal: controller.signal,
    });

    const contentType = verifyRes.headers.get('Content-Type') || '';
    if (!contentType.includes('application/json')) {
      return {
        verified: false,
        error: `Payment verification server error (HTTP ${verifyRes.status}). Payment ID: ${response.razorpay_payment_id}`,
      };
    }

    const data = (await verifyRes.json().catch(() => null)) as {
      verified?: boolean;
      error?: string;
    } | null;

    if (verifyRes.ok && data?.verified === true) {
      return { verified: true };
    }

    return {
      verified: false,
      error:
        data?.error ||
        `Payment signature verification failed (HTTP ${verifyRes.status}). Payment ID: ${response.razorpay_payment_id}`,
    };
  } catch (err) {
    const message =
      err instanceof Error && err.name === 'AbortError'
        ? 'Payment verification timed out.'
        : 'Unable to reach payment verification server.';
    return {
      verified: false,
      error: `${message} Please contact support with Payment ID: ${response.razorpay_payment_id}`,
    };
  } finally {
    window.clearTimeout(timeoutId);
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
    const amountPaise = Math.round(amountInr * 100);

    const [, orderData] = await Promise.all([
      ensureRazorpayScriptLoaded(),
      createServerOrder(amountPaise, productName),
    ]);

    if (typeof window.Razorpay !== 'function') {
      throw new Error('Razorpay Checkout failed to initialize. Please refresh and try again.');
    }

    let completed = false;

    const checkoutOptions: RazorpayCheckoutOptions = {
      key: orderData.key_id,
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.id,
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

        const verifyResult = await verifyServerPayment(response);
        if (!verifyResult.verified) {
          onError?.(verifyResult.error || 'Payment verification failed. PDF was not unlocked.');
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
          paymentId: response.razorpay_payment_id,
          orderId: response.razorpay_order_id || orderData.id,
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
