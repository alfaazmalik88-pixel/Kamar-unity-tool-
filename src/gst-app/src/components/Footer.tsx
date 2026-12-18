import React from 'react';
import { gstCategories } from '../data/gstCategories';
import { Calculator, ShieldCheck, Heart, Sparkles, ExternalLink } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (slug: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  return (
    <section
      aria-label="GST Category Calculators Directory"
      className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-12 pt-10 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                <Calculator className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white text-base tracking-tight">
                GST Category Directory
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Browse 16 industry-specific GST calculators with CGST, SGST, IGST tax bifurcation and HSN/SAC classification under CBIC tax slabs.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Compliant with CGST &amp; IGST Act</span>
              </span>
              <span aria-hidden="true">•</span>
              <a
                href="https://cbic-gst.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-300 inline-flex items-center gap-1"
              >
                <span>CBIC Official</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Goods Calculators
            </h4>
            <ul className="space-y-2">
              {gstCategories.slice(0, 8).map(c => (
                <li key={c.slug}>
                  <a
                    href={`#/${c.slug}`}
                    onClick={e => {
                      e.preventDefault();
                      onSelectCategory(c.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-emerald-400 transition"
                  >
                    {c.title.replace('GST Calculator for ', '')} ({c.defaultGSTRate}%)
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Services &amp; Tech
            </h4>
            <ul className="space-y-2">
              {gstCategories.slice(8).map(c => (
                <li key={c.slug}>
                  <a
                    href={`#/${c.slug}`}
                    onClick={e => {
                      e.preventDefault();
                      onSelectCategory(c.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-emerald-400 transition"
                  >
                    {c.title.replace('GST Calculator for ', '')} ({c.defaultGSTRate}%)
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
