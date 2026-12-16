import React, { useRef, useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Sparkles,
  AlertCircle,
  Receipt,
} from 'lucide-react';
import {
  startRazorpayCheckout,
  type RazorpayPaymentReceipt,
} from '../../utils/razorpayCheckout';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  tier?: 19 | 49;
  title?: string;
  description?: string;
  onSuccess: (paymentId: string) => void;
}

export default function RazorpayModal({
  isOpen,
  onClose,
  tier = 19,
  title = 'Unlock Clean Watermark-Free Export',
  description = 'Instant high-resolution digital PDF download with no login required.',
  onSuccess,
}: RazorpayModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<RazorpayPaymentReceipt | null>(null);
  const checkoutAbortRef = useRef<AbortController | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
      checkoutAbortRef.current = null;
    }
    setIsProcessing(false);
    setErrorMessage('');
    setReceipt(null);
    onClose();
  };

  const handlePayNow = async () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
    }
    const controller = new AbortController();
    checkoutAbortRef.current = controller;

    setErrorMessage('');
    setIsProcessing(true);

    await startRazorpayCheckout({
      amountInr: tier,
      productName: title,
      description,
      signal: controller.signal,
      onSuccess: (paymentReceipt) => {
        checkoutAbortRef.current = null;
        setIsProcessing(false);
        setReceipt(paymentReceipt);
        onSuccess(paymentReceipt.paymentId);
      },
      onDismiss: () => {
        checkoutAbortRef.current = null;
        setIsProcessing(false);
      },
      onError: (message) => {
        checkoutAbortRef.current = null;
        setIsProcessing(false);
        setErrorMessage(message);
      },
    });
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md no-print"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl text-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Razorpay Brand Bar */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 px-5 py-3.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
              <span className="font-extrabold text-xs tracking-wider text-white">RZP</span>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                Razorpay Standard Checkout
              </div>
              <div className="text-sm font-extrabold text-white">
                FastUtility — Instant Digital Download
              </div>
            </div>
          </div>
          <button
            onClick={handleClose}
            type="button"
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close payment modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {receipt ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">Payment Successful!</h3>
              <p className="text-xs text-slate-300 mt-1">
                Your clean watermark-free download has started automatically.
              </p>
            </div>

            <div className="rounded-xl bg-slate-950/80 border border-emerald-500/30 p-3.5 text-left space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
                <Receipt className="w-3.5 h-3.5" /> Payment Receipt
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Payment ID</span>
                <span className="font-mono font-bold text-emerald-300 break-all text-right">
                  {receipt.paymentId}
                </span>
              </div>
              {receipt.orderId && (
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Order ID</span>
                  <span className="font-mono text-slate-200 break-all text-right">
                    {receipt.orderId}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Amount Paid</span>
                <span className="font-bold text-white">₹{receipt.amountInr} INR</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Date &amp; Time</span>
                <span className="text-slate-200">{receipt.paidAt}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            {/* Amount Banner */}
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> {title}
                </span>
                <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">{description}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] text-slate-400 block line-through">₹{tier * 3}</span>
                <span className="text-2xl font-black text-emerald-400 font-mono">₹{tier}</span>
              </div>
            </div>

            {/* Deliverables Checklist */}
            <div className="space-y-1.5 text-xs text-slate-300 bg-slate-950/60 p-3.5 rounded-lg border border-slate-800">
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Watermark-Free, Crisp High-Definition PDF Output</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Pay via UPI (GPay, PhonePe, Paytm), Cards, or NetBanking</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No Login Required — Instant Direct Download After Payment</span>
              </div>
            </div>

            {errorMessage && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Pay Now Button */}
            <button
              type="button"
              disabled={isProcessing}
              onClick={handlePayNow}
              className="w-full py-3 px-4 rounded-xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 disabled:opacity-60 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Opening Razorpay Checkout...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Pay ₹{tier} &amp; Unlock Instant Download</span>
                </>
              )}
            </button>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-3 pt-1 text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 256-Bit SSL Encrypted
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-blue-400" /> Powered by Razorpay
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
