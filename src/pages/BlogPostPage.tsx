import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Crop,
  QrCode,
  Receipt,
  FileUser,
  Heart,
  BookImage,
  CheckCircle2,
  Clock,
  FileCheck,
  Globe,
  Share2,
  Copy,
  Check,
  HelpCircle,
  ChevronDown,
  ListChecks,
  ExternalLink,
  Smartphone,
  Youtube,
  Timer,
  AlignLeft,
  Type,
  Compass,
  Calculator,
  FileSpreadsheet,
  ScanLine,
  PenTool,
} from 'lucide-react';
import {
  ALL_BLOG_LIST,
  ALL_TOOL_BLOGS,
  ToolBlogItem,
  getBlogBySlug,
} from '../data/toolBlogs';
import {
  getToolParagraphHeadings,
  getToolSpecsLabels,
  getToolBlogFaqs,
} from '../data/blogConfigHelper';
import { PageRoute } from '../App';
import AdSlot from '../components/common/AdSlot';
import { applyPageSeoMeta, PAGE_META_MAP, PRIMARY_ORIGIN } from '../utils/seoManager';

interface BlogPostPageProps {
  slug: string;
  onSelectBlog: (slug: string) => void;
  onNavigateToTool: (toolId: PageRoute) => void;
  onBackToBlogsDirectory: (toolFilter?: ToolBlogItem['toolId'] | 'all') => void;
  onBackToHome: () => void;
}

const TOOL_ICONS: Record<
  ToolBlogItem['toolId'],
  React.ComponentType<{ className?: string }>
> = {
  resizer: Crop,
  dop: Calendar,
  qr: QrCode,
  cashmemo: Receipt,
  age: Calendar,
  photopdf: BookImage,
  cv: FileUser,
  gst: Receipt,
  biodata: Heart,
  reelsSafeZone: Smartphone,
  ytThumbnail: Youtube,
  scriptTimer: Timer,
  igCaption: AlignLeft,
  stylishFont: Type,
  landConverter: Compass,
  khatauni: Calculator,
  corporateInvoice: FileSpreadsheet,
  docScanner: ScanLine,
  signaturePng: PenTool,
};

export const BLOG_TOOL_THEMES: Record<
  ToolBlogItem['toolId'],
  {
    name: string;
    shortName: string;
    spec: string;
    path: string;
    topBar: string;
    btnStyle: string;
    accentText: string;
    iconBox: string;
    badgeBg: string;
  }
> = {
  resizer: {
    name: 'Photo & Signature Resizer',
    shortName: 'Photo Resizer',
    spec: '20–50KB JPG',
    path: 'viralclipai.in/photo-signature-resizer',
    topBar: 'bg-sky-600',
    btnStyle: 'bg-sky-600 hover:bg-sky-700 text-white',
    accentText: 'text-sky-700',
    iconBox: 'bg-sky-50 text-sky-600 border-sky-200',
    badgeBg: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
  },
  dop: {
    name: 'Name & Date on Photo (DOP)',
    shortName: 'DOP Photo Maker',
    spec: 'SSC/UPSC Strip',
    path: 'viralclipai.in/name-date-on-photo-dop',
    topBar: 'bg-orange-600',
    btnStyle: 'bg-orange-600 hover:bg-orange-700 text-white',
    accentText: 'text-orange-700',
    iconBox: 'bg-orange-50 text-orange-600 border-orange-200',
    badgeBg: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  },
  qr: {
    name: 'QR Code Generator',
    shortName: 'UPI & QR Maker',
    spec: 'NPCI URI / SVG',
    path: 'viralclipai.in/upi-qr-code-generator',
    topBar: 'bg-emerald-600',
    btnStyle: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    accentText: 'text-emerald-700',
    iconBox: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  },
  cashmemo: {
    name: 'Cash Memo & Receipt Maker',
    shortName: 'Cash Memo Maker',
    spec: 'A4 & 80mm POS',
    path: 'viralclipai.in/cash-memo-receipt-maker',
    topBar: 'bg-amber-600',
    btnStyle: 'bg-amber-600 hover:bg-amber-700 text-white',
    accentText: 'text-amber-700',
    iconBox: 'bg-amber-50 text-amber-600 border-amber-200',
    badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  },
  age: {
    name: 'Age Calculator & Cutoffs',
    shortName: 'Age Calculator',
    spec: 'Exact Y-M-D',
    path: 'viralclipai.in/sarkari-age-calculator',
    topBar: 'bg-teal-600',
    btnStyle: 'bg-teal-600 hover:bg-teal-700 text-white',
    accentText: 'text-teal-700',
    iconBox: 'bg-teal-50 text-teal-600 border-teal-200',
    badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
  },
  photopdf: {
    name: 'Photo Book PDF Maker',
    shortName: 'Photo PDF Maker',
    spec: 'Multi-Page A4',
    path: 'viralclipai.in/photo-book-pdf-maker',
    topBar: 'bg-red-600',
    btnStyle: 'bg-red-600 hover:bg-red-700 text-white',
    accentText: 'text-red-700',
    iconBox: 'bg-red-50 text-red-600 border-red-200',
    badgeBg: 'bg-red-500/20 text-red-300 border-red-500/30',
  },
  cv: {
    name: 'Professional CV Maker',
    shortName: 'ATS CV Maker',
    spec: 'Free B&W / Color',
    path: 'viralclipai.in/professional-cv-maker',
    topBar: 'bg-violet-600',
    btnStyle: 'bg-violet-600 hover:bg-violet-700 text-white',
    accentText: 'text-violet-700',
    iconBox: 'bg-violet-50 text-violet-600 border-violet-200',
    badgeBg: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  },
  gst: {
    name: 'GST Bill Maker & Invoice',
    shortName: 'GST Bill Maker',
    spec: 'CGST/SGST/IGST',
    path: 'viralclipai.in/gst-bill-maker',
    topBar: 'bg-blue-700',
    btnStyle: 'bg-blue-700 hover:bg-blue-800 text-white',
    accentText: 'text-blue-700',
    iconBox: 'bg-blue-50 text-blue-700 border-blue-200',
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  },
  biodata: {
    name: 'Free Marriage Biodata Maker',
    shortName: 'Free Shadi Biodata',
    spec: 'Free Basic / Royal A4',
    path: 'viralclipai.in/marriage-biodata-maker',
    topBar: 'bg-rose-600',
    btnStyle: 'bg-rose-600 hover:bg-rose-700 text-white',
    accentText: 'text-rose-700',
    iconBox: 'bg-rose-50 text-rose-600 border-rose-200',
    badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  },
  reelsSafeZone: {
    name: 'Reels Safe Zone Checker',
    shortName: 'Safe Zone Checker',
    spec: '9:16 Video / PNG',
    path: 'viralclipai.in/tools/reels-safe-zone-checker',
    topBar: 'bg-pink-600',
    btnStyle: 'bg-pink-600 hover:bg-pink-700 text-white',
    accentText: 'text-pink-700',
    iconBox: 'bg-pink-50 text-pink-600 border-pink-200',
    badgeBg: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  },
  ytThumbnail: {
    name: 'YouTube Thumbnail Downloader',
    shortName: 'YT Thumbnail',
    spec: '1280×720 HD JPG',
    path: 'viralclipai.in/tools/youtube-thumbnail-downloader',
    topBar: 'bg-red-600',
    btnStyle: 'bg-red-600 hover:bg-red-700 text-white',
    accentText: 'text-red-700',
    iconBox: 'bg-red-50 text-red-600 border-red-200',
    badgeBg: 'bg-red-500/20 text-red-300 border-red-500/30',
  },
  scriptTimer: {
    name: 'Reels Script Timer',
    shortName: 'Script Timer',
    spec: 'WPM Word Timing',
    path: 'viralclipai.in/tools/reels-script-timer',
    topBar: 'bg-amber-600',
    btnStyle: 'bg-amber-600 hover:bg-amber-700 text-white',
    accentText: 'text-amber-700',
    iconBox: 'bg-amber-50 text-amber-600 border-amber-200',
    badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  },
  igCaption: {
    name: 'Instagram Caption Formatter',
    shortName: 'Caption Formatter',
    spec: 'Invisible Spacers',
    path: 'viralclipai.in/tools/instagram-caption-formatter',
    topBar: 'bg-purple-600',
    btnStyle: 'bg-purple-600 hover:bg-purple-700 text-white',
    accentText: 'text-purple-700',
    iconBox: 'bg-purple-50 text-purple-600 border-purple-200',
    badgeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  },
  stylishFont: {
    name: 'Stylish Font Generator',
    shortName: 'Stylish Font',
    spec: 'Unicode VIP Fonts',
    path: 'viralclipai.in/tools/stylish-font-bgmi-name-generator',
    topBar: 'bg-emerald-600',
    btnStyle: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    accentText: 'text-emerald-700',
    iconBox: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  },
  landConverter: {
    name: 'Indian Land & Plot Area Converter',
    shortName: 'Land Converter',
    spec: 'Bigha · Gaj · Acre',
    path: 'viralclipai.in/land-area-converter',
    topBar: 'bg-emerald-700',
    btnStyle: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    accentText: 'text-emerald-800',
    iconBox: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  },
  khatauni: {
    name: 'Khatauni Calculator (Hectare & Hissa)',
    shortName: 'Khatauni Calc',
    spec: '4-Decimal Ha · Hissa',
    path: 'viralclipai.in/khatauni-calculator',
    topBar: 'bg-teal-700',
    btnStyle: 'bg-teal-700 hover:bg-teal-800 text-white',
    accentText: 'text-teal-800',
    iconBox: 'bg-teal-50 text-teal-700 border-teal-200',
    badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
  },
  corporateInvoice: {
    name: 'Corporate Invoice Generator & Work Tracker',
    shortName: 'Corporate Invoice',
    spec: 'A4 PDF · % & Fixed',
    path: 'viralclipai.in/corporate-invoice-generator',
    topBar: 'bg-slate-900',
    btnStyle: 'bg-slate-900 hover:bg-slate-800 text-white',
    accentText: 'text-slate-800',
    iconBox: 'bg-slate-100 text-slate-900 border-slate-300',
    badgeBg: 'bg-slate-500/20 text-slate-200 border-slate-500/30',
  },
  docScanner: {
    name: 'Document Scanner to PDF',
    shortName: 'Document Scanner',
    spec: 'CamScanner Alt · A4 PDF',
    path: 'viralclipai.in/document-scanner-to-pdf',
    topBar: 'bg-sky-600',
    btnStyle: 'bg-sky-600 hover:bg-sky-700 text-white',
    accentText: 'text-sky-700',
    iconBox: 'bg-sky-50 text-sky-600 border-sky-200',
    badgeBg: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
  },
  signaturePng: {
    name: 'Signature Transparent PNG Maker',
    shortName: 'Signature PNG',
    spec: 'No AI · Alpha PNG',
    path: 'viralclipai.in/signature-transparent-png',
    topBar: 'bg-blue-600',
    btnStyle: 'bg-blue-600 hover:bg-blue-700 text-white',
    accentText: 'text-blue-700',
    iconBox: 'bg-blue-50 text-blue-600 border-blue-200',
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  },
};

export default function BlogPostPage({
  slug,
  onSelectBlog,
  onNavigateToTool,
  onBackToBlogsDirectory,
  onBackToHome,
}: BlogPostPageProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const article = getBlogBySlug(slug) || ALL_BLOG_LIST[0];
  const currentIndex = ALL_BLOG_LIST.findIndex((b) => b.slug === article.slug);
  const pageNumber = currentIndex >= 0 ? currentIndex + 1 : 1;
  const prevArticle = currentIndex > 0 ? ALL_BLOG_LIST[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < ALL_BLOG_LIST.length - 1
      ? ALL_BLOG_LIST[currentIndex + 1]
      : null;

  useEffect(() => {
    applyPageSeoMeta('blogPost', article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article]);

  const IconComponent = TOOL_ICONS[article.toolId] || BookOpen;
  const toolMeta = BLOG_TOOL_THEMES[article.toolId];
  const sameToolBlogs = ALL_TOOL_BLOGS[article.toolId] || [];
  const otherCategoryBlogs = ALL_BLOG_LIST.filter(
    (b) => b.toolId !== article.toolId
  ).slice(0, 6);

  const canonicalFullUrl = `${PRIMARY_ORIGIN}/blog/${article.slug}`;
  const displayUrlPath = `viralclipai.in/blog/${article.slug}`;
  const toolCanonicalPath = PAGE_META_MAP[article.toolId]?.canonicalPath || '/';

  // Category-specific headings, specification table labels, and verified Hinglish FAQs
  const headingsConfig = getToolParagraphHeadings(article.toolId, article);
  const specsLabels = getToolSpecsLabels(article.toolId);
  const blogFaqs = getToolBlogFaqs(article);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(canonicalFullUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = canonicalFullUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = `${article.title} — Step-by-step Hinglish guide padhein aur free tool use karein FastUtility par: ${canonicalFullUrl}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900 pb-16">
      {/* ==================================================================== */}
      {/* STANDALONE BLOG PAGE URL & BREADCRUMB BAR                            */}
      {/* ==================================================================== */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2.5 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-slate-600 min-w-0">
            <button
              onClick={onBackToHome}
              className="font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-sky-600" />
              <span>viralclipai.in</span>
            </button>
            <span className="text-slate-300">/</span>
            <button
              onClick={() => onBackToBlogsDirectory('all')}
              className="font-semibold text-slate-600 hover:text-sky-700 cursor-pointer shrink-0"
            >
              hinglish-blogs
            </button>
            <span className="text-slate-300">/</span>
            <button
              onClick={() => onBackToBlogsDirectory(article.toolId)}
              className={`font-bold ${toolMeta.accentText} hover:underline cursor-pointer shrink-0`}
            >
              {toolMeta.shortName}
            </button>
            <span className="text-slate-300 hidden md:inline">/</span>
            <span className="font-mono text-[11px] text-slate-500 truncate max-w-[220px] lg:max-w-md hidden md:inline">
              {article.slug}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono tabular-nums text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
              Blog #{String(pageNumber).padStart(2, '0')} / {ALL_BLOG_LIST.length}
            </span>

            <button
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-bold text-[11px] transition-colors cursor-pointer"
              title="Blog Link Copy Karein"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700">Link Copy Ho Gaya!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Link Copy Karein</span>
                </>
              )}
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-[11px] transition-colors cursor-pointer"
            >
              <Share2 className="w-3 h-3" />
              <span className="hidden sm:inline">WhatsApp Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* STANDALONE BLOG PAGE HERO MASTHEAD (EXECUTIVE NAVY)                  */}
      {/* ==================================================================== */}
      <header className="bg-gradient-to-b from-[#0B192C] via-[#102542] to-[#16325B] text-white border-b border-slate-800 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Top Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onBackToBlogsDirectory('all')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#162B48] hover:bg-sky-600 text-xs font-bold text-white border border-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Sabhi {ALL_BLOG_LIST.length} Hinglish Blogs Dekhein</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-[11px] text-sky-300 bg-[#162B48] px-3 py-1.5 rounded-lg border border-sky-500/30">
                https://{displayUrlPath}
              </span>
              <button
                onClick={() => onNavigateToTool(article.toolId)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-sm"
              >
                <span>{toolMeta.shortName} Tool Chalayein</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Article Title & Metadata */}
          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-300">
              <span className="px-2.5 py-0.5 rounded-md bg-orange-500/20 text-orange-300 border border-orange-500/30 font-bold">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-sky-300 font-bold">{article.targetExamOrUseCase}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{article.date}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-emerald-300">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {article.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* STANDALONE BLOG PAGE BODY                                            */}
      {/* ==================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Top AdSense Slot */}
        <AdSlot slotId={`blog-page-${article.id}-top`} format="horizontal" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 8 COLUMNS: Dedicated Standalone Blog Article */}
          <article className="lg:col-span-8 space-y-8">
            {/* 1. Official Portal Specification Table */}
            <div
              id="specs-table"
              className="rounded-xl bg-white border border-slate-200/90 shadow-xs overflow-hidden"
            >
              <div className={`h-1.5 w-full ${toolMeta.topBar}`} />
              <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50">
                <div className="flex items-center gap-2">
                  <FileCheck className={`w-4 h-4 ${toolMeta.accentText}`} />
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    {specsLabels.tableTitle}
                  </h2>
                </div>
                <span className={`text-xs font-mono tabular-nums font-bold ${toolMeta.accentText}`}>
                  {article.targetExamOrUseCase}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 text-xs">
                <div className="p-4">
                  <span className="block text-slate-500 text-[11px] mb-1">{specsLabels.label1}</span>
                  <span className="font-mono tabular-nums font-bold text-slate-900">
                    {article.requiredSpecs.dimensions}
                  </span>
                </div>
                <div className="p-4">
                  <span className="block text-slate-500 text-[11px] mb-1">{specsLabels.label2}</span>
                  <span className={`font-mono tabular-nums font-extrabold ${toolMeta.accentText}`}>
                    {article.requiredSpecs.fileSize}
                  </span>
                </div>
                <div className="p-4">
                  <span className="block text-slate-500 text-[11px] mb-1">{specsLabels.label3}</span>
                  <span className="font-mono tabular-nums font-bold text-slate-900">
                    {article.requiredSpecs.fileFormat}
                  </span>
                </div>
                <div className="p-4">
                  <span className="block text-slate-500 text-[11px] mb-1">{specsLabels.label4}</span>
                  <span className="font-bold text-slate-900">
                    {article.requiredSpecs.bgColor}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Quick Table of Contents & Direct CTR Action Bar */}
            <div className="rounded-xl bg-white border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  <ListChecks className={`w-4 h-4 ${toolMeta.accentText}`} />
                  <span>Is Hinglish Blog me Kya-Kya Milega (Index)</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {displayUrlPath}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {headingsConfig.headings.map((heading, idx) => (
                  <a
                    key={idx}
                    href={`#blog-section-${idx + 1}`}
                    className="p-2.5 rounded-lg bg-[#F8FAFC] hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 font-semibold text-slate-700 hover:text-sky-800 transition-colors truncate"
                  >
                    {heading}
                  </a>
                ))}
                <a
                  href="#blog-checklist"
                  className="p-2.5 rounded-lg bg-[#F8FAFC] hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 font-semibold text-slate-700 hover:text-sky-800 transition-colors truncate"
                >
                  {headingsConfig.checklistTitle}
                </a>
                <a
                  href="#blog-faq"
                  className="p-2.5 rounded-lg bg-[#F8FAFC] hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 font-semibold text-slate-700 hover:text-sky-800 transition-colors truncate"
                >
                  06. Aksar Puche Jane Wale Sawal (Hinglish FAQ)
                </a>
              </div>
            </div>

            {/* 3. Long-Form Editorial Sections */}
            <div className="rounded-xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-9 space-y-8">
              {article.intro && (
                <div className="rounded-xl bg-sky-50/70 border border-sky-200/80 p-4 sm:p-5 text-sm sm:text-[15px] text-slate-800 leading-relaxed font-medium">
                  {article.intro}
                </div>
              )}

              {article.richSections && article.richSections.length > 0
                ? article.richSections.map((sec, idx) => (
                    <React.Fragment key={idx}>
                      <section
                        id={`blog-section-${idx + 1}`}
                        className={
                          idx > 0 || article.intro
                            ? 'pt-7 border-t border-slate-100 space-y-4'
                            : 'space-y-4'
                        }
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight">
                            {sec.heading}
                          </h2>
                          <span className="text-[11px] font-mono text-slate-400 shrink-0">
                            Bhag 0{idx + 1}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {sec.paragraphs.map((p, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                            >
                              {p}
                            </p>
                          ))}
                        </div>

                        {sec.inlineLink && (
                          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed bg-[#F8FAFC] border border-slate-200/80 rounded-lg px-4 py-3">
                            {sec.inlineLink.prefixText}{' '}
                            <a
                              href={sec.inlineLink.href}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigateToTool(sec.inlineLink!.toolId);
                              }}
                              className="font-bold text-sky-700 hover:text-sky-900 underline underline-offset-2"
                            >
                              {sec.inlineLink.linkText}
                            </a>{' '}
                            {sec.inlineLink.suffixText}
                          </p>
                        )}

                        {sec.bullets && sec.bullets.length > 0 && (
                          <ul className="space-y-2 pt-1 pl-1">
                            {sec.bullets.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                              >
                                <span
                                  className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${toolMeta.topBar}`}
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {sec.table && (
                          <div className="overflow-x-auto rounded-xl border border-slate-200 mt-3">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                              <thead>
                                <tr className="bg-[#0B192C] text-white">
                                  {sec.table.headers.map((header, hIdx) => (
                                    <th
                                      key={hIdx}
                                      className="px-3.5 py-2.5 font-bold whitespace-nowrap border-b border-slate-700"
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200 bg-white">
                                {sec.table.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-3.5 py-2.5 ${
                                          cIdx === 0
                                            ? 'font-bold text-slate-900'
                                            : 'text-slate-700'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </section>

                      {/* Mid-Article High-CTR Tool Launch Box after Section 2 */}
                      {idx === 1 && (
                        <div className="my-6 rounded-xl bg-[#F8FAFC] border-2 border-dashed border-sky-300 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <span
                              className={`text-[11px] font-mono font-extrabold uppercase ${toolMeta.accentText}`}
                            >
                              Direct Online Tool · {toolMeta.path}
                            </span>
                            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                              {article.ctaText}
                            </h3>
                            <p className="text-xs text-slate-600">
                              {specsLabels.label1}:{' '}
                              <strong>{article.requiredSpecs.dimensions}</strong> ·{' '}
                              {specsLabels.label2}:{' '}
                              <strong>{article.requiredSpecs.fileSize}</strong> (
                              {article.requiredSpecs.fileFormat})
                            </p>
                          </div>
                          <a
                            href={toolCanonicalPath}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigateToTool(article.toolId);
                            }}
                            className={`px-5 py-2.5 rounded-lg font-bold text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs ${toolMeta.btnStyle}`}
                          >
                            <span>{toolMeta.shortName} Open Karein</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </React.Fragment>
                  ))
                : article.fullContent.map((paragraph, idx) => (
                    <React.Fragment key={idx}>
                      <section
                        id={`blog-section-${idx + 1}`}
                        className={idx > 0 ? 'pt-7 border-t border-slate-100 space-y-3' : 'space-y-3'}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight">
                            {headingsConfig.headings[idx] || `0${idx + 1}. Vistrit Hinglish Jankari`}
                          </h2>
                          <span className="text-[11px] font-mono text-slate-400 shrink-0">
                            Bhag 0{idx + 1}
                          </span>
                        </div>
                        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                          {paragraph}
                        </p>
                      </section>

                      {/* Mid-Article High-CTR Tool Launch Box after Section 2 */}
                      {idx === 1 && (
                        <div className="my-6 rounded-xl bg-[#F8FAFC] border-2 border-dashed border-sky-300 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <span className={`text-[11px] font-mono font-extrabold uppercase ${toolMeta.accentText}`}>
                              Direct Online Tool · {toolMeta.path}
                            </span>
                            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                              {article.ctaText}
                            </h3>
                            <p className="text-xs text-slate-600">
                              {specsLabels.label1}: <strong>{article.requiredSpecs.dimensions}</strong> · {specsLabels.label2}:{' '}
                              <strong>{article.requiredSpecs.fileSize}</strong> ({article.requiredSpecs.fileFormat})
                            </p>
                          </div>
                          <a
                            href={toolCanonicalPath}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigateToTool(article.toolId);
                            }}
                            className={`px-5 py-2.5 rounded-lg font-bold text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs ${toolMeta.btnStyle}`}
                          >
                            <span>{toolMeta.shortName} Open Karein</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </React.Fragment>
                  ))}

              {article.quickTakeawayBox && (
                <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-4 sm:p-5 space-y-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 block">
                    Quick Key Takeaway
                  </span>
                  <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
                    {article.quickTakeawayBox}
                  </p>
                </div>
              )}
            </div>

            {/* 4. Mandatory Verification Checklist */}
            <div
              id="blog-checklist"
              className="rounded-xl bg-white border border-slate-200/90 shadow-xs p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {headingsConfig.checklistTitle}
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-slate-500">viralclipai.in</span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {article.keyTakeaways.map((point, pIdx) => (
                  <li
                    key={pIdx}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F8FAFC] border border-slate-200/70 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <span className={`font-mono tabular-nums text-xs font-extrabold mt-0.5 shrink-0 ${toolMeta.accentText}`}>
                      0{pIdx + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Blog-Specific Hinglish FAQ Section */}
            <div
              id="blog-faq"
              className="rounded-xl bg-white border border-slate-200/90 shadow-xs p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm sm:text-base">
                <HelpCircle className={`w-4 h-4 ${toolMeta.accentText}`} />
                <h2>06. Aksar Puche Jane Wale Sawal (FAQ) — {article.targetExamOrUseCase}</h2>
              </div>

              <div className="space-y-2.5">
                {blogFaqs.map((faq, fIdx) => {
                  const isOpen = openFaqIdx === fIdx;
                  return (
                    <div
                      key={fIdx}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : fIdx)}
                        className="w-full flex items-center justify-between p-4 text-left font-bold text-xs sm:text-sm text-slate-900 hover:text-sky-700 transition-colors cursor-pointer"
                      >
                        <span className="pr-4">{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-sky-600 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 bg-white">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6. Primary Bottom Tool CTA Box */}
            <div className="rounded-xl bg-[#0B192C] text-white border border-slate-800 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-md">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-orange-400 block">
                  https://{toolMeta.path}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {article.ctaText}
                </h3>
                <p className="text-xs text-slate-300">{article.ctaSubtext}</p>
              </div>

              <a
                href={toolCanonicalPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToTool(article.toolId);
                }}
                className="w-full sm:w-auto px-5 py-3 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap shadow-sm"
              >
                <span>{article.toolName} Abhi Chalayein</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* 7. Previous & Next Standalone Blog Page Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {prevArticle ? (
                <button
                  onClick={() => onSelectBlog(prevArticle.slug)}
                  className="p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-500 text-left space-y-1.5 transition-all shadow-2xs group cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 group-hover:text-sky-700">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Pichla Hinglish Blog (#{String(currentIndex).padStart(2, '0')})</span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-sky-700 line-clamp-2">
                    {prevArticle.title}
                  </p>
                  <span className="block font-mono text-[10px] text-slate-400 truncate">
                    viralclipai.in/blog/{prevArticle.slug}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextArticle && (
                <button
                  onClick={() => onSelectBlog(nextArticle.slug)}
                  className="p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-500 text-left sm:text-right space-y-1.5 transition-all shadow-2xs group cursor-pointer"
                >
                  <div className="flex items-center sm:justify-end gap-1.5 text-xs font-bold text-slate-500 group-hover:text-sky-700">
                    <span>Agla Hinglish Blog (#{String(currentIndex + 2).padStart(2, '0')})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-sky-700 line-clamp-2">
                    {nextArticle.title}
                  </p>
                  <span className="block font-mono text-[10px] text-slate-400 truncate">
                    viralclipai.in/blog/{nextArticle.slug}
                  </span>
                </button>
              )}
            </div>
          </article>

          {/* RIGHT 4 COLUMNS: Sticky Tool Launcher & All Standalone Blog Pages for This Tool */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
            {/* Primary Tool Card */}
            <div className="rounded-xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
              <div className={`h-1.5 w-full ${toolMeta.topBar}`} />
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${toolMeta.iconBox}`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className={`text-[11px] font-mono font-bold block truncate ${toolMeta.accentText}`}>
                      {toolMeta.path}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-snug truncate">
                      {article.toolName}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {article.ctaSubtext}
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                  <div className="flex items-center justify-between">
                    <span>{specsLabels.sidebarLabel1}</span>
                    <span className="font-mono tabular-nums text-slate-900 font-bold">
                      {article.requiredSpecs.fileSize}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{specsLabels.sidebarLabel2}</span>
                    <span className="font-mono tabular-nums text-slate-900 font-bold">
                      {article.requiredSpecs.dimensions}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{specsLabels.sidebarLabel3}</span>
                    <span className="font-mono tabular-nums text-slate-900 font-bold">
                      {article.requiredSpecs.fileFormat}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigateToTool(article.toolId)}
                  className={`w-full py-2.5 px-4 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-xs ${toolMeta.btnStyle}`}
                >
                  <span>{toolMeta.shortName} Chalayein</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* All 5 Standalone Blog Pages for This Specific Utility */}
            <div className="rounded-xl bg-white border border-slate-200/90 shadow-xs p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  {toolMeta.shortName} ke Sabhi {sameToolBlogs.length} Hinglish Blogs
                </h3>
                <span className={`text-[11px] font-mono font-bold ${toolMeta.accentText}`}>
                  {sameToolBlogs.length} Blogs
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {sameToolBlogs.map((rel, idx) => {
                  const isCurrent = rel.slug === article.slug;
                  return (
                    <button
                      key={rel.id}
                      onClick={() => onSelectBlog(rel.slug)}
                      className={`w-full py-3 first:pt-1 last:pb-1 text-left group cursor-pointer ${
                        isCurrent ? 'opacity-100' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5 text-[11px] text-slate-500 mb-1">
                        <span className={`font-bold ${toolMeta.accentText}`}>
                          Blog 0{idx + 1} · {rel.category}
                        </span>
                        {isCurrent ? (
                          <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-bold text-[10px]">
                            Abhi Padh Rahe Hain
                          </span>
                        ) : (
                          <span className="font-mono tabular-nums">{rel.readTime}</span>
                        )}
                      </div>
                      <h4
                        className={`text-xs font-bold transition-colors line-clamp-2 leading-snug ${
                          isCurrent
                            ? 'text-sky-700 underline'
                            : 'text-slate-800 group-hover:text-sky-700'
                        }`}
                      >
                        {rel.title}
                      </h4>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Other Standalone Blog Pages Across FastUtility */}
            <div className="rounded-xl bg-white border border-slate-200/90 shadow-xs p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Dusre Zaroori Hinglish Blogs
                </h3>
                <button
                  onClick={() => onBackToBlogsDirectory('all')}
                  className="text-[11px] font-bold text-orange-600 hover:underline cursor-pointer"
                >
                  Sabhi {ALL_BLOG_LIST.length} Dekhein →
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {otherCategoryBlogs.map((other) => {
                  const otherMeta = BLOG_TOOL_THEMES[other.toolId];
                  return (
                    <button
                      key={other.id}
                      onClick={() => onSelectBlog(other.slug)}
                      className="w-full py-2.5 first:pt-1 last:pb-1 text-left group cursor-pointer"
                    >
                      <span className={`text-[10px] font-bold block ${otherMeta.accentText}`}>
                        {otherMeta.shortName} · viralclipai.in/blog/{other.slug.slice(0, 18)}...
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 group-hover:text-sky-700 line-clamp-1">
                        {other.title}
                      </h4>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom AdSlot */}
        <AdSlot slotId={`blog-page-${article.id}-bottom`} format="horizontal" />
      </div>
    </div>
  );
}
