import React from 'react';

interface TrustBadgeProps {
  className?: string;
}

/**
 * Reusable privacy & offline proof badge for file/photo/document upload tools only.
 * Never mount this on tools without local file uploads (e.g. Age Calc, GST, QR, Text tools).
 */
export default function TrustBadge({ className = '' }: TrustBadgeProps) {
  return (
    <div
      className={`rounded-xl border border-emerald-200 bg-emerald-50/95 px-3.5 py-2.5 text-left shadow-2xs ${className}`}
      role="note"
      aria-label="100% Safe Offline Privacy Guarantee"
    >
      <p className="text-xs sm:text-[13px] font-bold text-emerald-900 leading-snug">
        🔒 100% Safe — Aapki photo ya document aapke phone mein hi rehta hai, hamare server par upload ya save nahi hota.
      </p>
      <p className="mt-1 text-[11px] font-medium text-emerald-800/90 leading-snug">
        Chahe to page khulne ke baad internet band karke bhi check kar lein, yeh tool phir bhi kaam karega.
      </p>
    </div>
  );
}
