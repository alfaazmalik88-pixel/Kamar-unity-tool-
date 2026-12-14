import React from 'react';
import type { GSTCategory } from '../types/gst';
import { ShieldAlert, CheckCircle2, BookOpen, AlertCircle, Sparkles, Tag } from 'lucide-react';

interface TaxGuidanceProps {
  category: GSTCategory;
}

export const TaxGuidance: React.FC<TaxGuidanceProps> = ({ category }) => {
  return (
    <section aria-labelledby="tax-compliance-heading" className="bg-white rounded-2xl p-4 sm:p-7 border border-slate-200/90 shadow-sm space-y-4 sm:space-y-6">
      {/* Title */}
      <div>
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md w-fit mb-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Tax Compliance & ITC Rules</span>
        </div>
        <h3 id="tax-compliance-heading" className="text-lg font-bold text-slate-900">
          GST Rules, ITC Eligibility & Thresholds for {category.title.replace('GST Calculator for ', '')}
        </h3>
      </div>

      {/* Tax Notes Banner */}
      <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm leading-relaxed">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-1">
              Official Taxation Guidelines (CBIC &amp; CGST Act)
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm">
              {category.taxNotes}
            </p>
          </div>
        </div>
      </div>

      {/* Common Products / Services Covered */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5" />
          <span>Common Goods &amp; Services In This Category</span>
        </h4>
        <div className="flex flex-wrap gap-2">
          {category.examples.map((ex, idx) => (
            <span
              key={idx}
              className="inline-flex items-center text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200/80 transition"
            >
              {ex}
            </span>
          ))}
        </div>
      </div>

      {/* 3 Pillar Summary Grid: ITC Eligibility, Invoicing Rules, Reverse Charge */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/60 text-xs text-slate-700">
          <div className="flex items-center gap-2 font-bold text-emerald-900 mb-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>ITC Eligibility</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Eligible for registered businesses when goods or services are used in the course or furtherance of business, subject to GSTR-2B matching.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/60 text-xs text-slate-700">
          <div className="flex items-center gap-2 font-bold text-blue-900 mb-1.5">
            <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Invoice Thresholds</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            E-Invoicing is mandatory for businesses with aggregate turnover exceeding ₹5 Crores. E-Way bill is required for goods consignments &gt; ₹50,000.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/60 text-xs text-slate-700">
          <div className="flex items-center gap-2 font-bold text-amber-900 mb-1.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Reverse Charge (RCM)</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Check Section 9(3) for specified inward supplies (e.g., GTA, legal advocate services, or unregistered job-work) requiring tax deposit via cash ledger.
          </p>
        </div>
      </div>
    </section>
  );
};
