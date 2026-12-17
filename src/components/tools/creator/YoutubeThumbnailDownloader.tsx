import React, { useState } from 'react';
import {
  Download,
  Copy,
  Check,
  Youtube,
  AlertCircle,
  Link2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { PageRoute } from '../../../App';
import { CREATOR_TOOLS_SEO_DATA } from '../../../data/creatorToolsSeoData';
import CreatorPromoBanner from './CreatorPromoBanner';
import CreatorFaqSection from './CreatorFaqSection';
import WhatsAppShareButton from '../../common/WhatsAppShareButton';

interface YoutubeThumbnailDownloaderProps {
  onNavigate?: (page: PageRoute) => void;
}

interface ThumbnailVariant {
  id: 'maxres' | 'sd' | 'hq';
  title: string;
  resolution: string;
  filename: string;
  description: string;
}

const THUMBNAIL_VARIANTS: ThumbnailVariant[] = [
  {
    id: 'maxres',
    title: 'Max Resolution HD',
    resolution: '1280 × 720',
    filename: 'maxresdefault.jpg',
    description: 'Best for YouTube banners, design breakdowns & high-DPI mockups',
  },
  {
    id: 'sd',
    title: 'Standard Quality (SD)',
    resolution: '640 × 480',
    filename: 'sddefault.jpg',
    description: 'Clean medium-size thumbnail for blog embeds & quick previews',
  },
  {
    id: 'hq',
    title: 'High Quality (HQ)',
    resolution: '480 × 360',
    filename: 'hqdefault.jpg',
    description: 'Universally available on every YouTube video and Short',
  },
];

function extractYoutubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Bare 11-character YouTube Video ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match && match[1]) {
      return match[1];
    }
  }
  return null;
}

export default function YoutubeThumbnailDownloader({ onNavigate }: YoutubeThumbnailDownloaderProps) {
  const seo = CREATOR_TOOLS_SEO_DATA.ytThumbnail;

  const [urlInput, setUrlInput] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  const [maxResUnavailable, setMaxResUnavailable] = useState(false);
  const [sdUnavailable, setSdUnavailable] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const videoId = extractYoutubeVideoId(urlInput);

  const handleInputChange = (val: string) => {
    setUrlInput(val);
    setMaxResUnavailable(false);
    setSdUnavailable(false);
  };

  const getResolvedUrl = (variant: ThumbnailVariant): string => {
    if (!videoId) return '';
    if (variant.id === 'maxres' && maxResUnavailable) {
      return sdUnavailable
        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        : `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`;
    }
    if (variant.id === 'sd' && sdUnavailable) {
      return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    }
    return `https://i.ytimg.com/vi/${videoId}/${variant.filename}`;
  };

  const handleImageLoad = (
    variantId: ThumbnailVariant['id'],
    e: React.SyntheticEvent<HTMLImageElement>
  ) => {
    const img = e.currentTarget;
    // YouTube serves a 120x90 grey placeholder when maxresdefault/sddefault is missing
    if (img.naturalWidth <= 120) {
      if (variantId === 'maxres' && !maxResUnavailable) {
        setMaxResUnavailable(true);
      } else if (variantId === 'sd' && !sdUnavailable) {
        setSdUnavailable(true);
      }
    }
  };

  const handleImageError = (variantId: ThumbnailVariant['id']) => {
    if (variantId === 'maxres' && !maxResUnavailable) {
      setMaxResUnavailable(true);
    } else if (variantId === 'sd' && !sdUnavailable) {
      setSdUnavailable(true);
    }
  };

  const handleDownloadThumbnail = async (variant: ThumbnailVariant) => {
    if (!videoId) return;
    const imgUrl = getResolvedUrl(variant);
    const outFileName = `youtube-thumbnail-${videoId}-${variant.id}.jpg`;
    setDownloadingId(variant.id);

    try {
      const response = await fetch(imgUrl, { mode: 'cors' });
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = outFileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    } catch {
      // Fallback: direct download link
      const a = document.createElement('a');
      a.href = imgUrl;
      a.download = outFileName;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      setDownloadingId(null);
      setDownloadedId(variant.id);
      setTimeout(() => setDownloadedId((prev) => (prev === variant.id ? null : prev)), 2200);
    }
  };

  const handleCopyUrl = async (variant: ThumbnailVariant) => {
    const url = getResolvedUrl(variant);
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(variant.id);
      setTimeout(() => setCopiedId((prev) => (prev === variant.id ? null : prev)), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-6 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-bold text-red-700">Creator Tools</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">1280×720 HD · 640×480 SD · 480×360 HQ</span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-700 font-semibold">Instant Regex Extractor</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {seo.h1}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{seo.subtitle}</p>
      </header>

      {/* URL Input Card */}
      <section className="rounded-xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-4">
        <label
          htmlFor="yt-url-input"
          className="block text-xs font-extrabold uppercase tracking-wider text-slate-700"
        >
          Paste Any YouTube Video or Shorts URL
        </label>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="yt-url-input"
              type="url"
              value={urlInput}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=... or https://youtube.com/shorts/..."
              className="w-full pl-10 pr-20 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-sky-600 focus:bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-colors"
            />
            {urlInput && (
              <button
                type="button"
                onClick={() => handleInputChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleInputChange('https://youtu.be/jNQXAC9IVRw')}
            className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            <span>Try Sample Link</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-500">
            Supports <code className="font-mono text-slate-700">watch?v=</code>,{' '}
            <code className="font-mono text-slate-700">youtu.be/</code>,{' '}
            <code className="font-mono text-slate-700">/shorts/</code>, and 11-char IDs.
          </span>

          {videoId ? (
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              Extracted Video ID: {videoId}
            </span>
          ) : urlInput.trim() ? (
            <span className="inline-flex items-center gap-1 font-bold text-rose-600">
              <AlertCircle className="w-3.5 h-3.5" />
              Enter a valid YouTube video or Shorts URL
            </span>
          ) : null}
        </div>
      </section>

      {/* Previews & Download Cards */}
      {videoId ? (
        <section aria-label="Available Thumbnail Resolutions" className="mt-6 space-y-5">
          {maxResUnavailable && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                YouTube does not have a 1280×720 <code className="font-mono">maxresdefault.jpg</code> for this video. Automatically showing the highest available fallback image below.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {THUMBNAIL_VARIANTS.map((variant) => {
              const resolvedUrl = getResolvedUrl(variant);
              const isFallback =
                (variant.id === 'maxres' && maxResUnavailable) ||
                (variant.id === 'sd' && sdUnavailable);
              const isDownloaded = downloadedId === variant.id;
              const isDownloading = downloadingId === variant.id;
              const isCopied = copiedId === variant.id;

              return (
                <article
                  key={variant.id}
                  className="rounded-xl bg-white border border-slate-200/90 overflow-hidden shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-video bg-slate-900 relative overflow-hidden border-b border-slate-200">
                      <img
                        src={resolvedUrl}
                        alt={`${variant.title} thumbnail for YouTube video ${videoId}`}
                        onLoad={(e) => handleImageLoad(variant.id, e)}
                        onError={() => handleImageError(variant.id)}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                          {variant.title}
                        </h2>
                        <span className="font-mono text-xs font-bold text-sky-700 tabular-nums">
                          {isFallback ? 'Fallback HD' : variant.resolution}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {isFallback
                          ? 'Original resolution unavailable on YouTube CDN — serving highest available quality automatically.'
                          : variant.description}
                      </p>

                      <div className="text-[11px] font-mono text-slate-500 truncate">
                        {variant.id === 'maxres' && maxResUnavailable
                          ? sdUnavailable
                            ? 'hqdefault.jpg (fallback)'
                            : 'sddefault.jpg (fallback)'
                          : variant.filename}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-0 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadThumbnail(variant)}
                      disabled={isDownloading}
                      className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                        isDownloaded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-red-600 hover:bg-red-700 text-white'
                      }`}
                    >
                      {isDownloaded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Downloaded!</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>{isDownloading ? 'Saving...' : 'Download JPG'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyUrl(variant)}
                      className="py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                      title="Copy direct thumbnail URL"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>URL</span>
                        </>
                      )}
                    </button>

                    <a
                      href={resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shrink-0"
                      title="Open raw image in new tab"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex justify-center">
            <WhatsAppShareButton className="w-full sm:w-auto" />
          </div>
        </section>
      ) : (
        <div className="mt-6 rounded-xl bg-white border border-slate-200 p-10 text-center space-y-2">
          <Youtube className="w-8 h-8 text-red-500 mx-auto" />
          <p className="text-sm font-bold text-slate-900">Paste a YouTube link above to preview HD thumbnails</p>
          <p className="text-xs text-slate-500">
            Works with standard videos, YouTube Shorts, live streams, and short youtu.be URLs.
          </p>
        </div>
      )}

      {/* Mandatory Cross-Promotion CTA Banner */}
      <CreatorPromoBanner />

      {/* FAQ & How-To Section */}
      <CreatorFaqSection toolId="ytThumbnail" onNavigate={onNavigate} />
    </div>
  );
}
