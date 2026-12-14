import React from 'react';
import { ArrowLeft } from 'lucide-react';
import OnlineAgeCalculatorApp from '../age-app/src/App';
import SeoSection from '../components/common/SeoSection';
import { AGE_SEO_DATA } from '../data/toolSeoData';

interface AgeCalculatorProps {
  onBack: () => void;
}

export default function AgeCalculator({ onBack }: AgeCalculatorProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-slate-100">
      <div className="no-print sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-2.5 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home Dashboard</span>
        </button>
        <span className="text-xs font-bold text-blue-400">Sarkari Age Calculator &amp; Cutoffs</span>
      </div>
      <div className="flex-1">
        <OnlineAgeCalculatorApp />
      </div>
      {/* Dedicated 50 Blogs, FAQs & AdSense for Age Calculator */}
      <div className="px-4 pb-12">
        <SeoSection data={AGE_SEO_DATA} />
      </div>
    </div>
  );
}
