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
      className={`rounded-lg border border-emerald-200 bg-emerald-50/95 px-2.5 py-1.5 text-left ${className}`}
      role="note"
      aria-label="100% Safe Offline Privacy Guarantee"
    >
      <p className="text-[10px] sm:text-xs font-semibold text-emerald-900 leading-tight">
        🔒 <strong className="font-extrabold">100% Safe:</strong> Photo phone mein hi rehta hai, server par upload nahi hota — offline bhi kaam karta hai.
      </p>
    </div>
  );
}
