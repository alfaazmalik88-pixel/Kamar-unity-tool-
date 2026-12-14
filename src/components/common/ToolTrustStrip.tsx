import React from 'react';
import { Lock, Zap, CreditCard } from 'lucide-react';

interface ToolTrustStripProps {
  showCheckoutBadge?: boolean;
  className?: string;
}

export default function ToolTrustStrip({
  showCheckoutBadge = false,
  className = '',
}: ToolTrustStripProps) {
  return (
    <section
      aria-label="Privacy and Security Assurance"
      className={`my-6 rounded-xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-2xs no-print ${className}`}
    >
      <div
        className={`grid grid-cols-1 gap-3.5 ${
          showCheckoutBadge ? 'md:grid-cols-12' : 'md:grid-cols-12'
        } items-start md:items-center`}
      >
        {/* Safe & Private */}
        <div
          className={`flex items-start gap-2.5 ${
            showCheckoutBadge ? 'md:col-span-6' : 'md:col-span-8'
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
            <Lock className="w-4 h-4" />
          </div>
          <div className="text-xs leading-relaxed text-slate-600">
            <span className="font-extrabold text-slate-900">Safe &amp; Private:</span>{' '}
            Your photos and details are processed in your browser and are not saved on our servers.
          </div>
        </div>

        {/* Instant Preview & Download */}
        <div
          className={`flex items-center gap-2.5 ${
            showCheckoutBadge ? 'md:col-span-3' : 'md:col-span-4 md:justify-end'
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-200/80 text-sky-700 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-slate-800">
            Instant Preview &amp; Download
          </span>
        </div>

        {/* Secure UPI / Card Checkout (3 Pro Document Tools Only) */}
        {showCheckoutBadge && (
          <div className="flex items-center gap-2.5 md:col-span-3">
            <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200/80 text-orange-700 flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-800">
              Secure UPI / Card Checkout
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
