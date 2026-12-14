import React from 'react';
import { ArrowLeft } from 'lucide-react';
import GstRepoApp from '../gst-app/src/App';
import SeoSection from '../components/common/SeoSection';
import { GST_SEO_DATA } from '../data/toolSeoData';

interface GstCalculatorProps {
  onBack: () => void;
}

export default function GstCalculator({ onBack }: GstCalculatorProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      <div className="no-print sticky top-0 z-40 bg-slate-950 text-white px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home Dashboard</span>
        </button>
        <span className="text-xs font-semibold text-emerald-400">
          GST Calculator, GST Bill Download &amp; Khata Book
        </span>
      </div>
      <div className="flex-1">
        <GstRepoApp />
      </div>
      {/* Dedicated 50 Blogs, FAQs & AdSense for GST Tool */}
      <div className="px-4 pb-12 max-w-6xl mx-auto w-full">
        <SeoSection data={GST_SEO_DATA} />
      </div>
    </div>
  );
}
