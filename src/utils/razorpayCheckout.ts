export const RAZORPAY_PUBLIC_KEY =
  (typeof import.meta !== 'undefined' &&
    (import.meta.env as Record<string, string | undefined>)?.VITE_RAZORPAY_KEY_ID?.trim()) ||
  'rzp_live_Tj8CEld1m32qDU';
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

export interface StartRazorpayCheckoutParams {
  amountInr: number;
  productName: string;
  description: string;
  signal?: AbortSignal;
  onSuccess: (receipt: RazorpayPaymentReceipt) => void;
  onDismiss?: () => void;
  onError?: (message: string) => void;
}

export async function startRazorpayCheckout({
  amountInr,
  productName,
  description,
  signal,
  onSuccess,
  onDismiss,
  onError,
}: StartRazorpayCheckoutParams): Promise<void> {
  try {
    if (!RAZORPAY_PUBLIC_KEY) {
      throw new Error(
        'Razorpay payment key is not configured. Please add your new VITE_RAZORPAY_KEY_ID in environment settings.'
      );
    }

    const amountPaise = Math.round(amountInr * 100);

    await ensureRazorpayScriptLoaded();

    if (signal?.aborted) {
      onDismiss?.();
      return;
    }

    if (typeof window.Razorpay !== 'function') {
      throw new Error('Razorpay Checkout failed to initialize. Please refresh and try again.');
    }

    let completed = false;

    const checkoutOptions: RazorpayCheckoutOptions = {
      key: RAZORPAY_PUBLIC_KEY,
      amount: amountPaise,
      currency: 'INR',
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
      handler: (response: RazorpaySuccessResponse) => {
        if (completed) return;
        completed = true;

        const paymentId = response?.razorpay_payment_id || '';
        if (!paymentId) {
          onError?.('Payment confirmation was incomplete. Please try again.');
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
          orderId: response?.razorpay_order_id || `direct_${Date.now()}`,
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
    if (signal?.aborted) {
      onDismiss?.();
      return;
    }
    const message =
      err instanceof Error ? err.message : 'Unable to initiate Razorpay payment right now.';
    onError?.(message);
  }
}
