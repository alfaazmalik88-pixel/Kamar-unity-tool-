import React from 'react';
import { gstCategories } from '../data/gstCategories';
import { Calculator, ShieldCheck, Heart, Sparkles, ExternalLink } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (slug: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-16 pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 pb-10 border-b border-slate-800">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                <Calculator className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white text-base tracking-tight">
                GSTCalc<span className="text-emerald-400">Pro</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              High-velocity programmatic SEO micro-tools platform engineered for Indian small businesses, freelancers, CAs, and e-commerce traders. Instant GST, CGST, SGST, IGST calculations and HSN/SAC classification under current CBIC tax slabs.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Compliant with CGST &amp; IGST Act 2017 (Updated for 2024–2026)</span>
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

        {/* Bottom Disclaimer & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} GSTCalc Pro. Educational and informational tool. Consult a certified Chartered Accountant or tax professional for statutory filings.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://cbic-gst.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 flex items-center gap-1"
            >
              <span>CBIC Official</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <span className="text-emerald-400">Zero Server Compute Cost</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
