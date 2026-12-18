import React from 'react';
import { ArrowLeft } from 'lucide-react';
import GstRepoApp from '../gst-app/src/App';
import SeoSection from '../components/common/SeoSection';
import { GST_SEO_DATA } from '../data/toolSeoData';
import type { PageRoute } from '../App';

interface GstCalculatorProps {
  onBack: () => void;
  activeRoute?: 'gst' | 'gstCalculator' | 'gstKhataBook';
  onChangeRoute?: (route: PageRoute) => void;
}

export default function GstCalculator({
  onBack,
  activeRoute = 'gst',
  onChangeRoute,
}: GstCalculatorProps) {
  const controlledView: 'invoice' | 'calculator' | 'khatabook' =
    activeRoute === 'gstCalculator'
      ? 'calculator'
      : activeRoute === 'gstKhataBook'
      ? 'khatabook'
      : 'invoice';

  const handleViewChange = (view: 'invoice' | 'calculator' | 'khatabook') => {
    if (!onChangeRoute) return;
    if (view === 'calculator') onChangeRoute('gstCalculator');
    else if (view === 'khatabook') onChangeRoute('gstKhataBook');
    else onChangeRoute('gst');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      <div className="no-print relative z-30 bg-slate-950 text-white px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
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
        <GstRepoApp controlledView={controlledView} onViewChange={handleViewChange} />
      </div>
      {/* Dedicated Blogs, How-To & AdSense for GST Tool (FAQs rendered inside active view to prevent duplicates) */}
      <div className="px-4 pb-12 max-w-6xl mx-auto w-full">
        <SeoSection data={GST_SEO_DATA} hideFaqs />
      </div>
    </div>
  );
}
