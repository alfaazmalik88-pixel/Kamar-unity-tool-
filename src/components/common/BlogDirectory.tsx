import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Wrench,
  ExternalLink,
} from 'lucide-react';
import {
  ALL_TOOL_BLOGS,
  ALL_BLOG_LIST,
  ToolBlogItem,
} from '../../data/toolBlogs';
import { PageRoute } from '../../App';
import { BLOG_TOOL_THEMES } from '../../pages/BlogPostPage';
import { applyPageSeoMeta } from '../../utils/seoManager';

interface BlogDirectoryProps {
  initialToolId?: ToolBlogItem['toolId'] | 'all';
  onOpenBlogPage: (slug: string) => void;
  onNavigateToTool: (toolId: PageRoute) => void;
  onBackToHome: () => void;
}

export default function BlogDirectory({
  initialToolId = 'all',
  onOpenBlogPage,
  onNavigateToTool,
  onBackToHome,
}: BlogDirectoryProps) {
  const [selectedTool, setSelectedTool] = useState<ToolBlogItem['toolId'] | 'all'>(initialToolId);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSelectedTool(initialToolId);
  }, [initialToolId]);

  useEffect(() => {
    applyPageSeoMeta('blogs', null);
  }, []);

  const filteredArticles = useMemo(() => {
    let list = selectedTool === 'all' ? ALL_BLOG_LIST : ALL_TOOL_BLOGS[selectedTool] || [];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.targetExamOrUseCase.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.slug.toLowerCase().includes(q) ||
          item.excerpt.toLowerCase().includes(q)
      );
    }

    return list;
  }, [selectedTool, searchQuery]);

  const leadArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900 pb-14">
      {/* Executive Navy Knowledge Hub Masthead */}
      <section className="bg-gradient-to-b from-[#0B192C] via-[#102542] to-[#16325B] text-white border-b border-slate-800 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-medium">
                <span className="text-orange-400 font-bold inline-flex items-center gap-1">
                  <Wrench className="w-3.5 h-3.5" />
                  viralclipai.in/blogs
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-sky-300 font-bold">
                  {ALL_BLOG_LIST.length} Alag-Alag Hinglish Blog Pages
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">Har Tool Ke 5 Dedicated Blogs</span>
              </div>

              <h1
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {ALL_BLOG_LIST.length} Sarkari Exam, Photo, PDF &amp; Business Hinglish Blogs
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">FastUtility</strong> ke har blog ka apna alag URL page (<code className="text-sky-300 font-mono text-xs">viralclipai.in/blog/&lt;slug&gt;</code>), unique SEO meta, official size table aur step-by-step Hinglish tarika diya gaya hai.
              </p>
            </div>

            {/* Search Input & Back Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`${ALL_BLOG_LIST.length} Hinglish blogs me khojein (UPSC, SSC, Bigha, Khatauni, GST)...`}
                  className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#0B192C] border border-slate-700 focus:border-sky-400 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-sky-400 hover:text-white cursor-pointer"
                  >
                    Saaf Karein
                  </button>
                )}
              </div>

              <button
                onClick={onBackToHome}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Sabhi Tools Dekhein</span>
              </button>
            </div>
          </div>

          {/* Interactive Segmented Category Filter Bar */}
          <div className="pt-4 border-t border-slate-700/70 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-bold text-sky-300">Tool ke Hisab se Hinglish Blogs Filter Karein</span>
              <span className="font-mono tabular-nums">
                Kul {filteredArticles.length} / {ALL_BLOG_LIST.length} Hinglish Blogs
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              <button
                onClick={() => setSelectedTool('all')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedTool === 'all'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'bg-[#162B48] text-slate-200 border border-slate-700 hover:border-sky-400 hover:text-white'
                }`}
              >
                Sabhi {ALL_BLOG_LIST.length} Hinglish Blogs
              </button>

              {(Object.keys(ALL_TOOL_BLOGS) as ToolBlogItem['toolId'][]).map((toolKey) => {
                const meta = BLOG_TOOL_THEMES[toolKey];
                const isSelected = selectedTool === toolKey;
                return (
                  <button
                    key={toolKey}
                    onClick={() => setSelectedTool(toolKey)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'bg-[#162B48] text-slate-300 border border-slate-700 hover:border-sky-400 hover:text-white'
                    }`}
                  >
                    <span>{meta.shortName}</span>
                    <span className="font-mono tabular-nums text-[11px] opacity-80">
                      ({ALL_TOOL_BLOGS[toolKey]?.length || 0} {ALL_TOOL_BLOGS[toolKey]?.length === 1 ? 'Blog' : 'Blogs'})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* TIER 1: Featured Lead Blog Page */}
        {leadArticle && !searchQuery.trim() && (
          <div className="rounded-xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            <div className={`h-1.5 w-full ${BLOG_TOOL_THEMES[leadArticle.toolId].topBar}`} />
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                {/* Unboxed Metadata Line */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="text-orange-600 font-extrabold">
                    Pramukh Hinglish Blog #{String(ALL_BLOG_LIST.findIndex((b) => b.id === leadArticle.id) + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={`font-bold ${BLOG_TOOL_THEMES[leadArticle.toolId].accentText}`}>
                    {leadArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[11px] text-slate-500">
                    viralclipai.in/blog/{leadArticle.slug}
                  </span>
                </div>

                <h2
                  onClick={() => onOpenBlogPage(leadArticle.slug)}
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 hover:text-sky-700 transition-colors cursor-pointer leading-snug"
                  style={{ textWrap: 'balance' }}
                >
                  {leadArticle.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {leadArticle.excerpt}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onOpenBlogPage(leadArticle.slug)}
                    className={`px-4 py-2.5 rounded-lg font-bold text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs ${BLOG_TOOL_THEMES[leadArticle.toolId].btnStyle}`}
                  >
                    <span>Pura Hinglish Blog Padhein</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onNavigateToTool(leadArticle.toolId)}
                    className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>{BLOG_TOOL_THEMES[leadArticle.toolId].shortName} Chalayein</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right 4 Cols: Quick Specification Summary Box */}
              <div className="lg:col-span-4 rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pb-2 border-b border-slate-200">
                  <span>Official Size aur Niyam</span>
                  <span className="text-sky-700 font-mono lowercase">viralclipai.in</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Kiske Liye</span>
                  <span className="font-bold text-slate-800 truncate max-w-[160px]">
                    {leadArticle.targetExamOrUseCase}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Dimensions</span>
                  <span className="font-mono tabular-nums text-slate-900 font-bold">
                    {leadArticle.requiredSpecs.dimensions}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Size Limit</span>
                  <span className={`font-mono tabular-nums font-extrabold ${BLOG_TOOL_THEMES[leadArticle.toolId].accentText}`}>
                    {leadArticle.requiredSpecs.fileSize}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">File Format</span>
                  <span className="font-mono tabular-nums text-slate-900 font-bold">
                    {leadArticle.requiredSpecs.fileFormat}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TIER 2: Color-Coded Standalone Blog Pages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(searchQuery.trim() ? filteredArticles : remainingArticles).map((article) => {
            const meta = BLOG_TOOL_THEMES[article.toolId];
            const globalPageNo = ALL_BLOG_LIST.findIndex((b) => b.id === article.id) + 1;

            return (
              <article
                key={article.id}
                className="group rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 flex flex-col justify-between transition-all shadow-sm hover:shadow-lg overflow-hidden"
              >
                <div className={`h-1.5 w-full ${meta.topBar}`} />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="min-w-0 space-y-3">
                    {/* Unboxed Metadata Kicker */}
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-slate-500 max-w-full">
                      <div className="flex items-center gap-1.5 min-w-0 max-w-full">
                        <span className="font-mono tabular-nums font-extrabold text-slate-700 shrink-0">
                          Blog #{String(globalPageNo).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-extrabold break-words ${meta.accentText}`}>
                          {article.category}
                        </span>
                      </div>
                      <span className="font-mono tabular-nums text-[11px] font-bold text-emerald-700 break-words max-w-full whitespace-normal">
                        {article.requiredSpecs.fileSize}
                      </span>
                    </div>

                    {/* Headline */}
                    <h3
                      onClick={() => onOpenBlogPage(article.slug)}
                      className="text-base font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors cursor-pointer line-clamp-2 leading-snug"
                    >
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>

                    {/* Standalone URL Path Line */}
                    <div className="pt-1 flex items-center gap-1.5 text-[11px] text-sky-700 font-mono truncate">
                      <span>viralclipai.in/blog/{article.slug}</span>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onOpenBlogPage(article.slug)}
                      className={`flex-1 py-2 px-3.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shadow-2xs ${meta.btnStyle}`}
                    >
                      <span>Pura Blog Padhein</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onNavigateToTool(article.toolId)}
                      className="py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {meta.shortName}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">
              &ldquo;{searchQuery}&rdquo; se juda koi Hinglish blog nahi mila
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              UPSC, SSC, Signature, DOP, UPI QR, Cash Memo, GST ya Biodata type karke dubara khojein.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTool('all');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              Sabhi {ALL_BLOG_LIST.length} Blogs Dikhayein
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
