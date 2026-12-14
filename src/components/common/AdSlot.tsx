import React from 'react';

interface AdSlotProps {
  format?: 'horizontal' | 'rectangle' | 'banner';
  className?: string;
  slotId?: string;
}

export default function AdSlot({ format = 'horizontal', className = '', slotId = 'default-ad-slot' }: AdSlotProps) {
  return (
    <div
      className={`relative my-6 mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs text-center overflow-hidden no-print ${className}`}
      data-ad-slot={slotId}
    >
      <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
        <span>Sponsored Advertisement</span>
        <span className="font-mono text-slate-400">FastUtility · AdSense Partner</span>
      </div>

      {format === 'horizontal' && (
        <div className="min-h-[84px] flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl bg-slate-50 border border-dashed border-slate-300 px-4 py-3 text-slate-600">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 font-bold text-xs shrink-0">
              AD
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                Digital Document Verification &amp; Enterprise Cloud Hosting
              </p>
              <p className="text-[11px] text-slate-500">
                Explore high-speed web hosting, custom domains, and instant Aadhaar eSign workflows on FastUtility.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-bold px-3.5 py-1.5 rounded-lg bg-orange-50 text-orange-700 border border-orange-200 shrink-0">
            Learn More ↗
          </span>
        </div>
      )}

      {format === 'rectangle' && (
        <div className="min-h-[220px] flex flex-col items-center justify-center rounded-xl bg-slate-50 border border-dashed border-slate-300 p-4 text-slate-600">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
            Responsive Display Ad
          </span>
          <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 font-bold text-sm mb-2">
            300×250
          </div>
          <p className="text-xs text-slate-700 font-semibold text-center max-w-xs">
            Affordable Business Registration &amp; GST Filing Services for Indian Startups.
          </p>
        </div>
      )}

      {format === 'banner' && (
        <div className="min-h-[56px] flex items-center justify-between px-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-slate-600">
          <span className="text-xs font-semibold text-slate-800">
            Instant UPI Invoicing &amp; Billing Tools for Kirana &amp; Retail Stores — FastUtility
          </span>
          <span className="text-[10px] text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-200 font-bold">
            Open Free
          </span>
        </div>
      )}
    </div>
  );
}
