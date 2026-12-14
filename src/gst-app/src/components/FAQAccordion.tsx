import React, { useState } from 'react';
import type { FAQItem } from '../types/gst';
import { HelpCircle, ChevronDown, Calculator, Tag } from 'lucide-react';
import { CALCULATOR_FAQS } from './SEOMetadata';

interface FAQAccordionProps {
  faqs: FAQItem[];
  categoryTitle: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ faqs, categoryTitle }) => {
  // All combined FAQs with source tags
  const allFaqs = [
    ...CALCULATOR_FAQS.map(f => ({
      question: f.q,
      answer: f.a,
      isGeneral: true,
    })),
    ...faqs.map(f => ({
      question: f.question,
      answer: f.answer,
      isGeneral: false,
    })),
  ];

  const [openIndices, setOpenIndices] = useState<number[]>([0]); // First FAQ open by default

  const toggleItem = (idx: number) => {
    setOpenIndices(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const expandAll = () => {
    setOpenIndices(allFaqs.map((_, i) => i));
  };

  const collapseAll = () => {
    setOpenIndices([]);
  };

  return (
    <section aria-labelledby="faq-section-heading" className="bg-white rounded-2xl p-4 sm:p-7 border border-slate-200/90 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md w-fit mb-1.5 border border-emerald-100">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Frequently Asked Questions &amp; Guidance</span>
          </div>
          <h3 id="faq-section-heading" className="text-base sm:text-lg font-bold text-slate-900">
            Vyapar Calculator &amp; {categoryTitle.replace('GST Calculator for ', '')} FAQs
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Privacy, commercial rounding, cross-device usage aur tax bifurcation par aksar pooche jaane wale sawaal.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs shrink-0">
          <button
            type="button"
            onClick={expandAll}
            className="text-slate-500 hover:text-emerald-700 font-medium px-2 py-1 rounded hover:bg-slate-100"
          >
            Expand All
          </button>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={collapseAll}
            className="text-slate-500 hover:text-emerald-700 font-medium px-2 py-1 rounded hover:bg-slate-100"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {allFaqs.map((faq, idx) => {
          const isOpen = openIndices.includes(idx);
          return (
            <div
              key={idx}
              className={`rounded-xl border transition-all ${
                isOpen
                  ? 'border-emerald-300 bg-emerald-50/20 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-expanded={isOpen}
                className="w-full text-left p-3.5 sm:p-4 flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-slate-900"
              >
                <span className="flex items-start gap-2.5">
                  <span
                    className={`text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5 ${
                      faq.isGeneral
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    Q
                  </span>
                  <div>
                    <span>{faq.question}</span>
                    {faq.isGeneral && (
                      <span className="ml-2 inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.2 rounded">
                        Vyapar Calculator
                      </span>
                    )}
                  </div>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-emerald-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-emerald-100/60 mt-1 pl-11">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
