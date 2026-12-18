import { useMemo, useState } from 'react';
import { BookOpen, Calculator, Compass, ExternalLink, MapPin } from 'lucide-react';
import { AreaConverter } from './components/AreaConverter';
import { BlogFilter, BlogSection } from './components/BlogSection';
import { KhatauniCalculator } from './components/KhatauniCalculator';
import { BLOG_POSTS, BlogCategory } from './data/blogs';
import { getStateProfile, INDIAN_STATES, StateCode } from './data/landUnits';

export type LandToolMode = 'converter' | 'khatauni' | 'blogs';

interface LandAppProps {
  activeMode: LandToolMode;
  onSelectMode: (mode: LandToolMode) => void;
  onOpenBlogSlug: (slug: string) => void;
}

export default function LandApp({
  activeMode,
  onSelectMode,
  onOpenBlogSlug,
}: LandAppProps) {
  const [selectedState, setSelectedState] = useState<StateCode>('UP');
  const [blogFilter, setBlogFilter] = useState<BlogFilter>('all');

  const stateProfile = useMemo(() => getStateProfile(selectedState), [selectedState]);

  const handleOpenBlog = (postId: string) => {
    const matched = BLOG_POSTS.find((p) => p.id === postId || p.slug === postId);
    if (matched) {
      onOpenBlogSlug(matched.slug);
    }
  };

  const handleOpenTool = (tool: BlogCategory) => {
    onSelectMode(tool);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBlogsTab = () => {
    setBlogFilter('all');
    onSelectMode('blogs');
  };

  const handleJumpBhulekh = () => {
    if (activeMode !== 'khatauni') {
      onSelectMode('khatauni');
      window.setTimeout(() => {
        document.getElementById('bhulekh-portals-heading')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('bhulekh-portals-heading')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#F6F7F5] text-slate-900 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6">
        {/* Intro & Workspace Controls */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-800">
                <span>
                  {activeMode === 'khatauni'
                    ? 'viralclipai.in/khatauni-calculator'
                    : activeMode === 'blogs'
                    ? 'viralclipai.in/land-blogs'
                    : 'viralclipai.in/land-area-converter'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                {activeMode === 'khatauni'
                  ? 'Khatauni Calculator (Hectare & Hissa)'
                  : activeMode === 'blogs'
                  ? 'Hinglish Land & Khatauni Blogs'
                  : 'Indian Land & Plot Area Converter'}
              </h1>
              <p className="text-sm sm:text-base text-slate-600">
                {activeMode === 'khatauni'
                  ? 'Convert 4-decimal Khatauni Hectare (Raqba) into Bigha, Biswa, Katha, Gaj, and Sq Ft and calculate Hissa / Batwara shares.'
                  : activeMode === 'blogs'
                  ? 'Area Converter ke 5 aur Khatauni Calculator ke 5 detailed Hinglish guides — har blog ka apna alag shareable URL hai.'
                  : 'Fast, zero-login conversion across Bigha, Biswa, Katha, Guntha, Kanal, Marla, Gaj, Sq Ft, Acre, and Hectare.'}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={handleJumpBhulekh}
                className="px-3.5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-xl transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Bhulekh Portals</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Workspace Toolbar: Tab Switcher (Separate URL per Tab) + State Selector */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-white p-2.5 rounded-2xl border border-slate-200/80 shadow-2xs">
            {/* Segmented Tab Controls */}
            <div
              role="tablist"
              aria-label="Land calculator modes"
              className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'converter'}
                onClick={() => onSelectMode('converter')}
                className={`min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeMode === 'converter'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                Area Converter
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'khatauni'}
                onClick={() => onSelectMode('khatauni')}
                className={`min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeMode === 'khatauni'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                Khatauni Calculator (Hectare &amp; Hissa)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'blogs'}
                onClick={handleSelectBlogsTab}
                className={`min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeMode === 'blogs'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                Hinglish Blogs (10)
              </button>
            </div>

            {/* State Selector */}
            {activeMode !== 'blogs' && (
              <div className="flex items-center gap-2.5 px-1.5">
                <label
                  htmlFor="indian-state-select"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  Indian State:
                </label>
                <select
                  id="indian-state-select"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value as StateCode)}
                  className="w-full lg:w-56 h-11 px-3 text-sm font-medium text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                >
                  {INDIAN_STATES.map((state) => (
                    <option key={state.code} value={state.code}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Active Mode Content */}
        {activeMode === 'khatauni' ? (
          <KhatauniCalculator stateProfile={stateProfile} onOpenBlog={handleOpenBlog} />
        ) : activeMode === 'converter' ? (
          <AreaConverter stateProfile={stateProfile} onOpenBlog={handleOpenBlog} />
        ) : (
          <BlogSection
            selectedPostId={null}
            filter={blogFilter}
            onSelectPost={(postId) => {
              if (postId) handleOpenBlog(postId);
            }}
            onChangeFilter={setBlogFilter}
            onOpenTool={handleOpenTool}
          />
        )}
      </div>
    </div>
  );
}
