import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    question: 'Kya FastUtility (viralclipai.in) ke sabhi 17 tools mobile aur computer par bina login ke chalte hain?',
    answer:
      'Haan! FastUtility ke sabhi 17 tools—Corporate Invoice & Work Tracker, Photo & Signature Resizer, DOP Maker, GST Bill Maker, Land Area Converter, Khatauni Calculator, Cash Memo, CV Maker, Shaadi Biodata aur Creator Tools—100% browser-based hain aur bina account ya login ke turant kaam karte hain.',
  },
  {
    question: 'Kya meri upload ki gayi photo, signature ya Khatauni details server par save hoti hain?',
    answer:
      'Bilkul nahi. Photo compression, PDF generation, aur Bigha/Khatauni calculation 100% aapke apne device ke browser me hoti hai. Koi bhi personal photo, document ya business bill hamare server par upload ya store nahi hota.',
  },
  {
    question: 'Kaun se tools 100% free hain aur kin PDF tools me ₹19 / ₹49 charge lagta hai?',
    answer:
      'Photo & Signature Resizer, Name & Date on Photo (DOP), Sarkari Age Calculator, Photo Book PDF Maker, UPI QR Generator, Cash Memo Maker, Indian Land Area Converter, Khatauni Calculator aur sabhi 5 Creator Tools 100% free hain. GST Tax Invoice A4 PDF & Premium Color CV ke liye ₹19 aur Royal Marriage Biodata Themes ke liye ₹49 ka one-time Razorpay unlock hai (jisme B&W CV bilkul free hai).',
  },
  {
    question: 'Kya Downloaded PDF high quality (Full HD) me aate hain aur WhatsApp par share kar sakte hain?',
    answer:
      'Haan! Sabhi PDF documents 300 DPI Full HD resolution par render hote hain taaki zoom karne par bhi text aur borders bilkul crisp dikhein. Har tool par aapko 1-click "Share on WhatsApp" button bhi milta hai.',
  },
  {
    question: 'Indian Land Area Converter aur Khatauni Calculator kin states ko support karta hai?',
    answer:
      'Land & Khatauni tools Uttar Pradesh, Bihar, Jharkhand, Rajasthan, Madhya Pradesh, Haryana, Punjab, Uttarakhand, West Bengal, Gujarat aur Maharashtra ke hisab se calibrated hain—jisme Pucca/Kaccha Bigha, Biswa, Katha, Guntha, Kanal, Marla, Gaj, Sq Ft, Acre aur 4-decimal Hectare Raqba + Hissa Batwara shamil hai.',
  },
  {
    question: 'Agar Razorpay payment ke baad koi dikkat aaye toh support kahan milega?',
    answer:
      'Agar PDF download ya payment verification me koi bhi dikkat aaye toh aap hamare official support email support@viralclipai.in par transaction ID ke saath mail kar sakte hain.',
  },
];

export default function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="home-faq-heading"
      className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-extrabold text-sky-700 uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-sky-600" />
            <span>Aksar Puche Jane Wale Sawal</span>
          </div>
          <h2
            id="home-faq-heading"
            className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight"
          >
            FastUtility Portal FAQs (Hinglish Help)
          </h2>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500 font-semibold">
          {HOME_FAQS.length} Answers
        </span>
      </div>

      <div className="space-y-2.5">
        {HOME_FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 p-4 text-left font-bold text-xs sm:text-sm text-slate-900 hover:text-sky-700 transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-sky-600 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 bg-white">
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
