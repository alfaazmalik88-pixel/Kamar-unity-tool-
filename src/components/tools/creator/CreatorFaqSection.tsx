import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, HelpCircle, ArrowRight, BookOpen } from 'lucide-react';
import {
  CREATOR_TOOLS_SEO_DATA,
  CreatorToolRouteId,
} from '../../../data/creatorToolsSeoData';
import { ALL_TOOL_BLOGS } from '../../../data/toolBlogs';
import { navigateToBlogPage } from '../../../utils/seoManager';
import { PageRoute } from '../../../App';
import WhatsAppShareButton from '../../common/WhatsAppShareButton';

interface CreatorFaqSectionProps {
  toolId: CreatorToolRouteId;
  onNavigate?: (page: PageRoute) => void;
}

const CREATOR_QUICK_LINKS: { id: CreatorToolRouteId; label: string; path: string }[] = [
  { id: 'reelsSafeZone', label: 'Reels Safe-Zone Checker', path: '/tools/reels-safe-zone-checker' },
  { id: 'ytThumbnail', label: 'YouTube HD Thumbnail Downloader', path: '/tools/youtube-thumbnail-downloader' },
  { id: 'scriptTimer', label: 'Reels & Shorts Script Timer', path: '/tools/reels-script-timer' },
  { id: 'igCaption', label: 'Instagram Caption Formatter', path: '/tools/instagram-caption-formatter' },
  { id: 'stylishFont', label: 'Instagram & BGMI Stylish Font Generator', path: '/tools/stylish-font-bgmi-name-generator' },
];

export default function CreatorFaqSection({ toolId, onNavigate }: CreatorFaqSectionProps) {
  const data = CREATOR_TOOLS_SEO_DATA[toolId];
  const toolBlogs = ALL_TOOL_BLOGS[toolId] || [];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mt-10 space-y-8">
      {/* How to Use Section */}
      <section
        aria-labelledby="how-to-use-heading"
        className="rounded-xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-2xs"
      >
        <h2
          id="how-to-use-heading"
          className="text-base sm:text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>How to Use This Tool</span>
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.howToSteps.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200/70"
            >
              <span className="w-6 h-6 rounded-md bg-[#0B192C] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                {index + 1}
              </span>
              <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ Section (Matches JSON-LD FAQPage Schema) */}
      <section
        aria-labelledby="creator-faq-heading"
        className="rounded-xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-2xs"
      >
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <h2
            id="creator-faq-heading"
            className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2"
          >
            <HelpCircle className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Frequently Asked Questions</span>
          </h2>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {data.faqs.length} Answers
          </span>
        </div>

        <div className="divide-y divide-slate-200/80">
          {data.faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <span className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-sky-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated 5 Standalone Hinglish Blog Guides for This Tool */}
      {toolBlogs.length > 0 && (
        <section
          aria-labelledby="creator-blogs-heading"
          className="rounded-xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-2xs"
        >
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 mb-4">
            <h2
              id="creator-blogs-heading"
              className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-orange-600 shrink-0" />
              <span>{toolBlogs.length} Hinglish Guides for This Tool</span>
            </h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {toolBlogs.length} Standalone Pages
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {toolBlogs.map((blog) => (
              <a
                key={blog.id}
                href={`/blog/${blog.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToBlogPage(blog.slug);
                }}
                className="p-3.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200/90 hover:border-sky-300 flex flex-col justify-between gap-2 transition-colors group"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-orange-600 block">
                    {blog.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-sky-800 leading-snug line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
                <span className="text-xs font-bold text-sky-700 inline-flex items-center gap-1 pt-1">
                  <span>Guide Padhein</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Cross-Link Strip to Other 4 Creator Tools */}
      {onNavigate && (
        <section
          aria-label="More Creator Tools"
          className="rounded-xl bg-white border border-slate-200/90 p-5 shadow-2xs"
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            More Free Creator &amp; Social Media Tools
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CREATOR_QUICK_LINKS.filter((item) => item.id !== toolId).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="p-3 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-left transition-colors cursor-pointer group flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 group-hover:text-sky-700 truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 truncate">
                    {item.path}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* WhatsApp Share CTA Banner at bottom of creator tool */}
      <WhatsAppShareButton variant="banner" />
    </div>
  );
}
