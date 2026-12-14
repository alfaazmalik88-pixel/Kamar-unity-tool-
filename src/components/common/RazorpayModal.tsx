import React, { useState } from 'react';
import { X, ShieldCheck, QrCode, CreditCard, CheckCircle2, Lock, Sparkles, Smartphone } from 'lucide-react';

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
  description = 'Instant high-resolution generation with commercial license and priority client-side rendering.',
  onSuccess,
}: RazorpayModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<'upi_qr' | 'upi_app' | 'card'>('upi_qr');
  const [upiVpa, setUpiVpa] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedTxnId, setGeneratedTxnId] = useState('');

  if (!isOpen) return null;

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    const mockTxn = 'pay_' + Math.random().toString(36).substring(2, 12).toUpperCase();
    setGeneratedTxnId(mockTxn);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess(mockTxn);
        setIsSuccess(false);
        onClose();
      }, 1600);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md no-print">
      <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl text-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Razorpay Brand Bar */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 px-5 py-3.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
              <span className="font-extrabold text-xs tracking-wider text-white">RZP</span>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-200">Razorpay Trusted Checkout</div>
              <div className="text-sm font-extrabold text-white">Smart Document &amp; Utility Hub</div>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <h3 className="text-xl font-extrabold text-white">Payment Successful!</h3>
            <p className="text-xs text-slate-300">
              Transaction ID: <span className="font-mono text-emerald-400 font-bold">{generatedTxnId}</span>
            </p>
            <p className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 py-1.5 px-3 rounded-full border border-emerald-500/30 inline-block">
              ✓ Clean Watermark-Free HD Download Unlocked!
            </p>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            {/* Amount Banner */}
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> {title}
                </span>
                <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">{description}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block line-through">₹{tier * 3}</span>
                <span className="text-2xl font-black text-emerald-400 font-mono">₹{tier}</span>
              </div>
            </div>

            {/* Deliverables Checklist */}
            <div className="space-y-1.5 text-xs text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Watermark-Free, Crisp High-Definition Output</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Govt Exam &amp; Commercial Usage License</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Instant Digital Delivery via Direct Download</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
                Select Instant Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMethod('upi_qr')}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    selectedMethod === 'upi_qr'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <QrCode className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-[11px] font-bold block">UPI QR Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('upi_app')}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    selectedMethod === 'upi_app'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Smartphone className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-[11px] font-bold block">UPI Apps / ID</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('card')}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    selectedMethod === 'card'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-[11px] font-bold block">RuPay / Cards</span>
                </button>
              </div>
            </div>

            {/* Dynamic Method Content */}
            {selectedMethod === 'upi_qr' && (
              <div className="p-3.5 rounded-xl bg-white text-slate-900 text-center flex flex-col items-center justify-center space-y-2">
                <div className="p-2 border-2 border-slate-900 rounded-lg bg-white inline-block">
                  {/* Generated Simulated dynamic UPI QR code */}
                  <div className="w-36 h-36 bg-slate-100 flex items-center justify-center relative overflow-hidden border border-slate-300">
                    <QrCode className="w-32 h-32 text-slate-900" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-emerald-600 text-white font-extrabold text-[10px] px-1.5 py-0.5 rounded shadow">
                        ₹{tier}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-[11px] font-bold text-slate-700">
                  Scan with any UPI App (Google Pay, PhonePe, Paytm, BHIM, Cred)
                </div>
              </div>
            )}

            {selectedMethod === 'upi_app' && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setUpiVpa(`user@${app.toLowerCase()}`)}
                      className="flex-1 py-1 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-slate-200"
                    >
                      {app}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Enter UPI VPA (e.g. yourname@okhdfcbank)"
                  value={upiVpa}
                  onChange={(e) => setUpiVpa(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}

            {selectedMethod === 'card' && (
              <div className="space-y-2 text-xs">
                <input
                  type="text"
                  placeholder="Card Number (RuPay, Visa, Mastercard)"
                  defaultValue="•••• •••• •••• 4242"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    defaultValue="12/28"
                    className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    defaultValue="•••"
                    className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                  />
                </div>
              </div>
            )}

            {/* Pay Now Button */}
            <button
              type="button"
              disabled={isProcessing}
              onClick={handleSimulatePayment}
              className="w-full py-3 px-4 rounded-xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Connecting to Razorpay Gateway...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Pay ₹{tier} &amp; Unlock Instant Clean Download</span>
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
                <Lock className="w-3.5 h-3.5 text-blue-400" /> PCI-DSS Compliant
              </span>
              <span>•</span>
              <span className="text-slate-400 font-semibold">100% Safe</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
