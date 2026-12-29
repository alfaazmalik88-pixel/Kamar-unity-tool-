import React, { useState, useMemo, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  HelpCircle,
  BookOpen,
  Search,
  ShieldCheck,
  Globe,
  ExternalLink,
} from 'lucide-react';
import { PageRoute } from '../../App';
import { ALL_BLOG_LIST, ALL_TOOL_BLOGS, ToolBlogItem } from '../../data/toolBlogs';
import AdSlot from './AdSlot';
import ToolTrustStrip from './ToolTrustStrip';
import WhatsAppShareButton from './WhatsAppShareButton';
import {
  applyPageSeoMeta,
  PAGE_META_MAP,
  navigateToBlogPage,
  navigateToPortalPage,
} from '../../utils/seoManager';

export interface SeoSectionData {
  toolId?:
    | 'resizer'
    | 'dop'
    | 'qr'
    | 'cashmemo'
    | 'age'
    | 'photopdf'
    | 'cv'
    | 'gst'
    | 'biodata'
    | 'landConverter'
    | 'khatauni'
    | 'corporateInvoice'
    | 'docScanner'
    | 'signaturePng';
  title: string;
  subtitle: string;
  howToSteps: { step: number; title: string; desc: string }[];
  keyBenefits: { title: string; desc: string }[];
  specifications: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
  ctaText?: string;
  ctaTarget?: PageRoute;
}

interface SeoSectionProps {
  data: SeoSectionData;
  onNavigate?: (page: PageRoute) => void;
  onScrollToTool?: () => void;
  hideFaqs?: boolean;
}

export default function SeoSection({ data, onNavigate, onScrollToTool, hideFaqs = false }: SeoSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [blogSearchQuery, setBlogSearchQuery] = useState('');
  const [visibleBlogCount, setVisibleBlogCount] = useState<number>(6);

  useEffect(() => {
    if (data.toolId && data.toolId !== 'gst') {
      applyPageSeoMeta(
        data.toolId as PageRoute,
        null,
        !hideFaqs && data.faqs && data.faqs.length > 0 ? data.faqs : undefined
      );
    }
  }, [data.toolId, data.faqs, hideFaqs]);

  const toolBlogs: ToolBlogItem[] = useMemo(() => {
    if (!data.toolId) return [];
    return ALL_TOOL_BLOGS[data.toolId] || [];
  }, [data.toolId]);

  const filteredToolBlogs = useMemo(() => {
    if (!blogSearchQuery.trim()) return toolBlogs;
    const q = blogSearchQuery.toLowerCase().trim();
    return toolBlogs.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.targetExamOrUseCase.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q)
    );
  }, [toolBlogs, blogSearchQuery]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleScrollUpToTool = () => {
    if (onScrollToTool) {
      onScrollToTool();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCtaNavigate = (target: PageRoute) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      navigateToPortalPage(target);
    }
  };

  const toolDisplayUrl = data.toolId
    ? PAGE_META_MAP[data.toolId]?.displayPath || 'viralclipai.in'
    : 'viralclipai.in';

  const isProDocumentTool =
    data.toolId === 'biodata' || data.toolId === 'cv' || data.toolId === 'gst';

  return (
    <div className="mt-8 max-w-5xl mx-auto no-print">
      {/* User Trust & Privacy Assurance Strip Directly Below Tool Workspace */}
      <ToolTrustStrip showCheckoutBadge={isProDocumentTool} />

      <section className="mt-6 rounded-2xl bg-[#EEF2F6] text-slate-900 border border-slate-200/90 p-5 sm:p-8 lg:p-10 space-y-10 shadow-sm">
        {/* 1. Tool-Specific AdSense Top Banner */}
        <AdSlot slotId={`tool-${data.toolId || 'general'}-top`} format="horizontal" />

      {/* 2. Section Header with viralclipai.in Domain */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-medium">
          <span className="text-orange-600 font-extrabold inline-flex items-center gap-1">
            <Globe className="w-3.5 h-3.5" />
            {toolDisplayUrl}
          </span>
          <span aria-hidden="true">·</span>
          <span>Official Niyam, Format Size aur Hinglish Guide</span>
        </div>
        <h2
          className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight"
          style={{ textWrap: 'balance' }}
        >
          {data.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          {data.subtitle}
        </p>
      </div>

      {/* 3. How to Use: Step-by-Step Guide */}
      <div className="rounded-xl bg-white border border-slate-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm sm:text-base">
            <BookOpen className="w-4 h-4 text-sky-600" />
            <h3>FastUtility Par Kaise Use Karein: Step-by-Step Hinglish Tarika</h3>
          </div>
          <span className="text-[11px] font-mono text-sky-700 font-bold hidden sm:inline">
            {toolDisplayUrl}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.howToSteps.map((step) => (
            <div
              key={step.step}
              className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
            >
              <span className="font-mono tabular-nums text-xs font-extrabold text-orange-600 mt-0.5 shrink-0">
                0{step.step}.
              </span>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Official Specifications Table */}
      {data.specifications && data.specifications.length > 0 && (
        <div className="rounded-xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-[#0B192C] text-white">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Official Format Size aur Specification Table
              </h3>
            </div>
            <span className="text-[11px] font-mono text-orange-400 font-bold">viralclipai.in</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 text-xs">
            {data.specifications.map((spec, sIdx) => (
              <div key={sIdx} className="p-4">
                <span className="block text-[11px] text-slate-500 mb-1">{spec.label}</span>
                <span className="block font-mono tabular-nums font-extrabold text-sky-700">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TOOL'S OWN 5 STANDALONE HINGLISH BLOG PAGES */}
      {toolBlogs.length > 0 && (
        <div className="rounded-xl bg-white border border-slate-200/90 shadow-2xs p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="text-orange-600 font-extrabold">FastUtility Hinglish Blog Pages</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums font-bold text-slate-700">
                  {toolBlogs.length} Alag-Alag Hinglish Blogs
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                Is Tool se Jude 5 Vistrit Hinglish Blog Pages
              </h3>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={blogSearchQuery}
                onChange={(e) => setBlogSearchQuery(e.target.value)}
                placeholder="Hinglish blog khojein..."
                className="w-full pl-9 pr-7 py-2 rounded-lg bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-sky-600 text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              {blogSearchQuery && (
                <button
                  onClick={() => setBlogSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  Saaf
                </button>
              )}
            </div>
          </div>

          {/* Grid of standalone blog pages for this tool */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredToolBlogs.slice(0, visibleBlogCount).map((blog) => {
              const globalPageNo = ALL_BLOG_LIST.findIndex((b) => b.id === blog.id) + 1;
              return (
                <article
                  key={blog.id}
                  className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/90 hover:border-sky-600/60 flex flex-col justify-between transition-all group"
                >
                  <div className="min-w-0 space-y-2">
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] text-slate-500 max-w-full">
                      <span className="font-extrabold text-sky-700 break-words max-w-full">
                        Blog #{String(globalPageNo).padStart(2, '0')} · {blog.category}
                      </span>
                      <span className="font-mono tabular-nums text-emerald-700 font-bold break-words max-w-full whitespace-normal">
                        {blog.requiredSpecs.fileSize}
                      </span>
                    </div>

                    <h4
                      onClick={() => navigateToBlogPage(blog.slug)}
                      className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-sky-700 cursor-pointer line-clamp-2 leading-snug"
                    >
                      {blog.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {blog.excerpt}
                    </p>

                    <span className="block font-mono text-[10px] text-slate-400 truncate">
                      viralclipai.in/blog/{blog.slug}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2">
                    <button
                      onClick={() => navigateToBlogPage(blog.slug)}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>Pura Blog Padhein</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>

                    <button
                      onClick={handleScrollUpToTool}
                      className="px-2.5 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Tool Use Karein ↑
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredToolBlogs.length > visibleBlogCount && (
            <div className="text-center pt-1">
              <button
                onClick={() => setVisibleBlogCount((prev) => prev + 12)}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Aur Hinglish Blogs Dikhayein
              </button>
            </div>
          )}

          {visibleBlogCount > 6 && (
            <div className="text-center pt-1">
              <button
                onClick={() => setVisibleBlogCount(6)}
                className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Kam Dikhayein</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* 6. TOOL-SPECIFIC FAQ ACCORDION */}
      {!hideFaqs && (
        <div className="rounded-xl bg-white border border-slate-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm sm:text-base">
            <HelpCircle className="w-4 h-4 text-sky-600" />
            <h3>Aksar Puche Jane Wale Sawal — Hinglish FAQs ({data.faqs.length})</h3>
          </div>

          <div className="space-y-2.5">
            {data.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-4 text-left font-bold text-xs sm:text-sm text-slate-900 hover:text-sky-700 transition-colors cursor-pointer"
                  >
                    <span className="pr-4">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-sky-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. In-Content Cross-Linking CTA Box */}
      {data.ctaText && data.ctaTarget && (
        <div className="p-5 sm:p-6 rounded-xl bg-[#0B192C] text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold text-orange-400 block">
              FastUtility ka Dusra Upyogi Tool
            </span>
            <p className="text-sm font-bold text-white">{data.ctaText}</p>
          </div>
          <button
            onClick={() => handleCtaNavigate(data.ctaTarget!)}
            className="px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap shadow-xs"
          >
            <span>Tool Open Karein</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 8. WhatsApp Share CTA Banner */}
      <WhatsAppShareButton variant="banner" />

      {/* 9. Tool-Specific AdSense Bottom Banner */}
      <AdSlot slotId={`tool-${data.toolId || 'general'}-bottom`} format="horizontal" />
      </section>
    </div>
  );
}
