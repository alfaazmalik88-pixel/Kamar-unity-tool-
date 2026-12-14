import React, { useState } from 'react';
import type { GSTCategory } from '../types/gst';
import { gstCategories } from '../data/gstCategories';
import { Layers, ArrowRight, Search, Sparkles } from 'lucide-react';

interface RelatedCalculatorsProps {
  currentSlug: string;
  onSelectCategory: (slug: string) => void;
}

export const RelatedCalculators: React.FC<RelatedCalculatorsProps> = ({
  currentSlug,
  onSelectCategory,
}) => {
  const [filterGroup, setFilterGroup] = useState<string>('All');

  const groups = ['All', ...Array.from(new Set(gstCategories.map(c => c.categoryGroup)))];

  const filteredCategories = gstCategories
    .filter(cat => cat.slug !== currentSlug)
    .filter(cat => filterGroup === 'All' || cat.categoryGroup === filterGroup);

  return (
    <nav aria-labelledby="related-tools-heading" className="bg-white rounded-2xl p-4 sm:p-7 border border-slate-200/90 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5 pb-3 sm:pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md w-fit mb-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>Internal Linking Hub</span>
          </div>
          <h3 id="related-tools-heading" className="text-lg font-bold text-slate-900">
            Explore All 16+ Specialized Indian GST Calculators
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Browse targeted programmatic calculation micro-tools tailored for Indian tax compliance.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 max-w-full">
          {groups.slice(0, 4).map(group => (
            <button
              key={group}
              type="button"
              onClick={() => setFilterGroup(group)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                filterGroup === group
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map(cat => (
          <a
            key={cat.slug}
            href={`#/${cat.slug}`}
            onClick={e => {
              e.preventDefault();
              onSelectCategory(cat.slug);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group p-4 rounded-xl border border-slate-200 hover:border-purple-300 hover:shadow-md bg-slate-50/50 hover:bg-white transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-purple-700 bg-purple-100/60 px-2 py-0.5 rounded">
                  {cat.categoryGroup.split('&')[0]}
                </span>
                <span className="text-xs font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-mono-numbers">
                  {cat.defaultGSTRate}% GST
                </span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 group-hover:text-purple-700 transition line-clamp-2">
                {cat.title}
              </h4>

              <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                {cat.metaDescription}
              </p>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-purple-600 group-hover:text-purple-700">
              <span className="text-[11px] text-slate-400 font-normal">
                {cat.hsnCodeList.length} HSN/SAC codes
              </span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Open Calculator <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </nav>
  );
};
