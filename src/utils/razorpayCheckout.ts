export const RAZORPAY_PUBLIC_KEY = 'rzp_live_Tj8CE1d1m32qDU';
const RAZORPAY_CHECKOUT_SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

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
  order_id: string;
  handler: (response: RazorpaySuccessResponse) => void;
  modal?: {
    ondismiss?: () => void;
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
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_CHECKOUT_SCRIPT_SRC}"]`
    );

    if (existingScript) {
      if (typeof window.Razorpay === 'function') {
        resolve();
        return;
      }
      existingScript.addEventListener('load', () => resolve(), { once: true });
      existingScript.addEventListener(
        'error',
        () => reject(new Error('Failed to load Razorpay Checkout script.')),
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = RAZORPAY_CHECKOUT_SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Razorpay Checkout script.'));
    document.head.appendChild(script);
  });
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

    const orderResponse = await fetch('/api/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountInr,
        product: productName,
      }),
    });

    const orderData = (await orderResponse.json().catch(() => null)) as {
      order_id?: string;
      id?: string;
      amount?: number;
      currency?: string;
      error?: string;
    } | null;

    const orderId = orderData?.order_id || orderData?.id;

    if (!orderResponse.ok || !orderId) {
      throw new Error(
        orderData?.error || 'Unable to start Razorpay checkout order. Please try again.'
      );
    }

    const rzp = new window.Razorpay({
      key: RAZORPAY_PUBLIC_KEY,
      amount: typeof orderData?.amount === 'number' ? orderData.amount : amountInr * 100,
      currency: orderData?.currency || 'INR',
      name: 'FastUtility',
      description,
      order_id: orderId,
      handler: (response: RazorpaySuccessResponse) => {
        const paymentId = response?.razorpay_payment_id || '';
        const paidAt = new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });

        onSuccess({
          paymentId,
          orderId: response?.razorpay_order_id || orderId,
          amountInr,
          productName,
          paidAt,
        });
      },
      modal: {
        ondismiss: () => {
          onDismiss?.();
        },
      },
      theme: {
        color: '#0ea5e9',
      },
    });

    rzp.on('payment.failed', (event: RazorpayFailureEvent) => {
      const reason =
        event?.error?.description || 'Payment failed or was declined. Please try again.';
      onError?.(reason);
    });

    rzp.open();
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to initiate Razorpay payment right now.';
    onError?.(message);
  }
}
