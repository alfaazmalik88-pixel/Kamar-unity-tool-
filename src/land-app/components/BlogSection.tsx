import { ArrowLeft, ArrowRight, Calculator, Compass } from 'lucide-react';
import { BLOG_POSTS, BlogCategory, BlogPost } from '../data/blogs';

export type BlogFilter = 'all' | BlogCategory;

interface BlogSectionProps {
  selectedPostId: string | null;
  filter: BlogFilter;
  onSelectPost: (postId: string | null) => void;
  onChangeFilter: (filter: BlogFilter) => void;
  onOpenTool: (tool: BlogCategory) => void;
}

export function BlogSection({
  selectedPostId,
  filter,
  onSelectPost,
  onChangeFilter,
  onOpenTool,
}: BlogSectionProps) {
  const activePost: BlogPost | undefined = selectedPostId
    ? BLOG_POSTS.find((p) => p.id === selectedPostId)
    : undefined;

  if (activePost) {
    const sameCategoryPosts = BLOG_POSTS.filter(
      (p) => p.category === activePost.category && p.id !== activePost.id
    );
    const currentIndex = BLOG_POSTS.findIndex((p) => p.id === activePost.id);
    const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
    const nextPost =
      currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1
        ? BLOG_POSTS[currentIndex + 1]
        : null;

    return (
      <div className="space-y-6">
        {/* Top Article Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectPost(null)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 hover:bg-slate-50 text-sm font-medium text-slate-700 inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Sabhi Hinglish Guides (10)
          </button>

          <button
            type="button"
            onClick={() => onOpenTool(activePost.category)}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            {activePost.category === 'khatauni' ? (
              <>
                <Calculator className="w-4 h-4" aria-hidden="true" />
                Khatauni Calculator Kholien
              </>
            ) : (
              <>
                <Compass className="w-4 h-4" aria-hidden="true" />
                Area Converter Kholien
              </>
            )}
          </button>
        </div>

        {/* Article Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-8 space-y-7">
            <header className="space-y-3 border-b border-slate-100 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="text-emerald-800">{activePost.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.updatedAt}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance leading-tight">
                {activePost.title}
              </h2>

              <p className="text-base text-slate-600 leading-relaxed">
                {activePost.excerpt}
              </p>
            </header>

            <div className="space-y-7">
              {activePost.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-900 tracking-tight">
                    {section.heading}
                  </h3>

                  {section.paragraphs.map((para, idx) => (
                    <p key={idx} className="text-[15px] sm:text-base text-slate-700 leading-relaxed">
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-[15px] sm:text-base text-slate-700 leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-700 before:font-bold"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.exampleTable && (
                    <div className="overflow-x-auto pt-2">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50">
                            {section.exampleTable.headers.map((header) => (
                              <th
                                key={header}
                                className="py-2.5 px-3 font-semibold text-slate-800 whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {section.exampleTable.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-50/60">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-2.5 px-3 text-slate-700 ${
                                    cIdx > 0 ? 'font-mono tabular-nums whitespace-nowrap' : 'font-medium text-slate-900'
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
              ))}
            </div>

            {/* Key Takeaway */}
            <div className="bg-emerald-50/90 rounded-2xl p-5 space-y-1.5">
              <div className="text-xs font-semibold text-emerald-900">
                Mukhya Baat (Key Takeaway)
              </div>
              <p className="text-sm sm:text-base font-medium text-emerald-950 leading-relaxed">
                {activePost.keyTakeaway}
              </p>
            </div>

            {/* Prev / Next Navigation */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {prevPost ? (
                <button
                  type="button"
                  onClick={() => onSelectPost(prevPost.id)}
                  className="text-left p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors min-h-[56px] space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <div className="text-xs font-medium text-slate-500 inline-flex items-center gap-1">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Pichhla Guide
                  </div>
                  <div className="text-sm font-semibold text-slate-900 line-clamp-1">
                    {prevPost.title}
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextPost && (
                <button
                  type="button"
                  onClick={() => onSelectPost(nextPost.id)}
                  className="text-left sm:text-right p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors min-h-[56px] space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <div className="text-xs font-medium text-slate-500 inline-flex items-center gap-1 sm:justify-end w-full">
                    Agla Guide
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="text-sm font-semibold text-slate-900 line-clamp-1">
                    {nextPost.title}
                  </div>
                </button>
              )}
            </div>
          </article>

          {/* Right Sidebar: Related Guides in Same Tool */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-slate-900">
                  {activePost.categoryLabel} ke Aur Guides
                </h3>
                <p className="text-xs text-slate-500">
                  Isi tool se jude baaki Hinglish articles padhein
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                {sameCategoryPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onSelectPost(post.id)}
                    className="w-full text-left py-3 first:pt-1 last:pb-1 group space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-lg"
                  >
                    <div className="text-sm font-medium text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                      {post.title}
                    </div>
                    <div className="text-xs text-slate-500">{post.readTime}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3">
              <h3 className="text-base font-semibold text-slate-900">
                Abhi Calculate Karein
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activePost.category === 'khatauni'
                  ? 'Apni Khatauni ka 4-decimal Hectare Raqba daal kar turant Bigha, Biswa, Gaj aur Hissa dekhein.'
                  : 'Apne state ke hisab se Bigha, Biswa, Katha, Kanal, Marla, Gaj aur Sq Ft turant convert karein.'}
              </p>
              <button
                type="button"
                onClick={() => onOpenTool(activePost.category)}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {activePost.category === 'khatauni'
                  ? 'Khatauni Calculator Par Jayein'
                  : 'Area Converter Par Jayein'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Blog Directory View
  const filteredPosts =
    filter === 'all' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === filter);

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-0.5">
          <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
            Hinglish Land &amp; Khatauni Guides
          </h2>
          <p className="text-sm text-slate-600">
            Area Converter ke 5 aur Khatauni Calculator ke 5 asaan Hinglish blog pages.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {(
            [
              { key: 'all', label: 'Sabhi Guides (10)' },
              { key: 'converter', label: 'Area Converter (5)' },
              { key: 'khatauni', label: 'Khatauni Calculator (5)' },
            ] as const
          ).map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onChangeFilter(item.key)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPosts.map((post, index) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between gap-4 hover:border-emerald-300 transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="text-emerald-800">{post.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 tracking-tight leading-snug">
                <button
                  type="button"
                  onClick={() => onSelectPost(post.id)}
                  className="text-left hover:text-emerald-800 transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  {post.title}
                </button>
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSelectPost(post.id)}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors whitespace-nowrap shrink-0"
              >
                Padhein (Read Guide)
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
