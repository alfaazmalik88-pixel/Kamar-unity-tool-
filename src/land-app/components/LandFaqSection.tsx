import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { KHATAUNI_FAQS, LAND_CONVERTER_FAQS } from '../data/landFaqs';

interface LandFaqSectionProps {
  category: 'converter' | 'khatauni';
}

export function LandFaqSection({ category }: LandFaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqs = category === 'khatauni' ? KHATAUNI_FAQS : LAND_CONVERTER_FAQS;
  const headingTitle =
    category === 'khatauni'
      ? 'Khatauni & Hissa Calculator FAQs (Aksar Puche Jane Wale Sawal)'
      : 'Land & Plot Area Converter FAQs (Aksar Puche Jane Wale Sawal)';

  return (
    <section
      aria-labelledby={`land-faq-heading-${category}`}
      className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <h2
            id={`land-faq-heading-${category}`}
            className="text-base sm:text-lg font-semibold text-slate-900 tracking-tight"
          >
            {headingTitle}
          </h2>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500">
          {faqs.length} Hinglish Answers
        </span>
      </div>

      <div className="space-y-2.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 p-4 text-left font-semibold text-sm text-slate-900 hover:text-emerald-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-emerald-700 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2.5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 bg-white">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
