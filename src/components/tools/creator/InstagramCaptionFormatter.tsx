import React, { useState, useMemo } from 'react';
import { Copy, Check, AlignLeft, Trash2, Sparkles, AlertTriangle } from 'lucide-react';
import { PageRoute } from '../../../App';
import { CREATOR_TOOLS_SEO_DATA } from '../../../data/creatorToolsSeoData';
import CreatorPromoBanner from './CreatorPromoBanner';
import CreatorFaqSection from './CreatorFaqSection';
import WhatsAppShareButton from '../../common/WhatsAppShareButton';

type FormatMode = 'caption' | 'bio';

const CAPTION_LIMIT = 2200;
const BIO_LIMIT = 150;
// Instagram-safe invisible blank character (Braille Pattern Blank)
const INVISIBLE_LINE_BREAK_CHAR = '\u2800';

const SAMPLE_CAPTION = `3 simple habits that doubled my Reels reach in 2026 🚀

1. Hook viewers inside the first 3 seconds.
2. Keep text cleanly inside the 9:16 safe zone.
3. End with a save-worthy summary.

Save this post for your next shoot!

#ReelsIndia #CreatorTips #InstagramGrowth`;

const SAMPLE_BIO = `Digital Creator & Tech Educator 🇮🇳
Helping 100K+ creators grow with AI & Reels

Free Creator Tools 👇`;

function formatForInstagram(rawText: string): string {
  if (!rawText) return '';
  const normalized = rawText.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');

  const formattedLines = lines.map((line) => {
    // Strip trailing whitespace which causes Instagram to ignore manual breaks
    const trimmedRight = line.replace(/[ \t]+$/g, '');
    if (trimmedRight.trim() === '') {
      return INVISIBLE_LINE_BREAK_CHAR;
    }
    return trimmedRight;
  });

  return formattedLines.join('\n');
}

interface InstagramCaptionFormatterProps {
  onNavigate?: (page: PageRoute) => void;
}

export default function InstagramCaptionFormatter({ onNavigate }: InstagramCaptionFormatterProps) {
  const seo = CREATOR_TOOLS_SEO_DATA.igCaption;

  const [mode, setMode] = useState<FormatMode>('caption');
  const [rawText, setRawText] = useState(SAMPLE_CAPTION);
  const [copied, setCopied] = useState(false);

  const formattedText = useMemo(() => formatForInstagram(rawText), [rawText]);

  const metrics = useMemo(() => {
    const charCount = formattedText.length;
    const activeLimit = mode === 'caption' ? CAPTION_LIMIT : BIO_LIMIT;
    const isOverCaption = charCount > CAPTION_LIMIT;
    const isOverBio = charCount > BIO_LIMIT;
    const isOverActive = charCount > activeLimit;
    const lineCount = rawText ? rawText.replace(/\r\n/g, '\n').split('\n').length : 0;
    const blankLinesProtected = rawText
      ? rawText
          .replace(/\r\n/g, '\n')
          .split('\n')
          .filter((l) => l.trim() === '').length
      : 0;

    return {
      charCount,
      activeLimit,
      isOverCaption,
      isOverBio,
      isOverActive,
      lineCount,
      blankLinesProtected,
    };
  }, [formattedText, rawText, mode]);

  const handleSwitchMode = (nextMode: FormatMode) => {
    setMode(nextMode);
    if (nextMode === 'bio' && rawText === SAMPLE_CAPTION) {
      setRawText(SAMPLE_BIO);
    } else if (nextMode === 'caption' && rawText === SAMPLE_BIO) {
      setRawText(SAMPLE_CAPTION);
    }
  };

  const handleCopyFormatted = async () => {
    if (!formattedText) return;
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = formattedText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-6 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-bold text-violet-700">Creator Tools</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">Caption 2,200 · Bio 150</span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-700 font-semibold">Invisible Line-Break Spacer</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {seo.h1}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{seo.subtitle}</p>
      </header>

      {/* Main Editor + Live Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Input Editor */}
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200/90 p-5 shadow-2xs space-y-4">
          {/* Mode Toggle + Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => handleSwitchMode('caption')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'caption'
                    ? 'bg-[#0B192C] text-white shadow-2xs'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Caption (2,200 limit)
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('bio')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'bio'
                    ? 'bg-[#0B192C] text-white shadow-2xs'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Bio (150 limit)
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRawText(mode === 'bio' ? SAMPLE_BIO : SAMPLE_CAPTION)}
                className="px-2.5 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-orange-600" />
                <span>Sample</span>
              </button>
              <button
                type="button"
                onClick={() => setRawText('')}
                className="px-2.5 py-1.5 rounded-md bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <label
            htmlFor="ig-caption-textarea"
            className="block text-xs font-extrabold uppercase tracking-wider text-slate-700"
          >
            Write Your {mode === 'caption' ? 'Instagram Caption' : 'Instagram Bio'} (Use Normal Enter Key for Blank Lines)
          </label>

          <textarea
            id="ig-caption-textarea"
            rows={mode === 'bio' ? 6 : 11}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Write your caption here with normal paragraph breaks..."
            className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-violet-600 focus:bg-white text-sm text-slate-900 leading-relaxed focus:outline-none transition-colors resize-y"
          />

          {/* Dual Character Limit Counters (Caption 2,200 + Bio 150) */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div
              className={`p-3 rounded-lg border ${
                metrics.isOverCaption
                  ? 'bg-rose-50 border-rose-200'
                  : 'bg-slate-50 border-slate-200/80'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">Caption Limit</span>
                <span
                  className={`font-mono font-extrabold tabular-nums ${
                    metrics.isOverCaption ? 'text-rose-700' : 'text-slate-900'
                  }`}
                >
                  {metrics.charCount.toLocaleString()} / 2,200
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    metrics.isOverCaption ? 'bg-rose-600' : 'bg-violet-600'
                  }`}
                  style={{ width: `${Math.min(100, (metrics.charCount / CAPTION_LIMIT) * 100)}%` }}
                />
              </div>
            </div>

            <div
              className={`p-3 rounded-lg border ${
                metrics.isOverBio
                  ? 'bg-amber-50 border-amber-200'
                  : 'bg-slate-50 border-slate-200/80'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">Bio Limit</span>
                <span
                  className={`font-mono font-extrabold tabular-nums ${
                    metrics.isOverBio ? 'text-amber-800' : 'text-emerald-700'
                  }`}
                >
                  {metrics.charCount.toLocaleString()} / 150
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    metrics.isOverBio ? 'bg-amber-600' : 'bg-emerald-600'
                  }`}
                  style={{ width: `${Math.min(100, (metrics.charCount / BIO_LIMIT) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {metrics.isOverActive && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800 flex items-center gap-2 font-semibold">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>
                Over {mode === 'bio' ? 'Bio' : 'Caption'} limit by{' '}
                <strong className="font-mono tabular-nums">
                  {(metrics.charCount - metrics.activeLimit).toLocaleString()}
                </strong>{' '}
                characters.
              </span>
            </div>
          )}

          {/* Primary Copy CTA */}
          <button
            type="button"
            onClick={handleCopyFormatted}
            disabled={!rawText}
            className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm disabled:opacity-50 ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-violet-600 hover:bg-violet-700 text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Formatted {mode === 'bio' ? 'Bio' : 'Caption'} Copied! Paste in Instagram</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Formatted Caption</span>
              </>
            )}
          </button>
        </div>

        {/* Right 5 Cols: Formatted Instagram Preview */}
        <div className="lg:col-span-5 rounded-xl bg-white border border-slate-200/90 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <AlignLeft className="w-4 h-4 text-violet-600" />
              <span>Instagram-Safe Preview</span>
            </h2>
            <span className="text-xs font-mono text-emerald-700 font-bold tabular-nums">
              {metrics.blankLinesProtected} Blank Lines Fixed
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-violet-600 text-white font-extrabold flex items-center justify-center text-[11px] shrink-0">
                IG
              </div>
              <span className="font-bold text-slate-900">@your_creator_handle</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500 font-mono text-[11px] tabular-nums">
                {metrics.lineCount} lines
              </span>
            </div>

            {formattedText ? (
              <div className="text-xs sm:text-sm text-slate-800 whitespace-pre-wrap break-words leading-relaxed font-sans">
                {formattedText}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic py-4">
                Your formatted Instagram caption preview will appear here...
              </p>
            )}
          </div>

          <div className="text-xs text-slate-600 space-y-1.5 bg-slate-50 border border-slate-200/70 rounded-lg p-3.5">
            <div className="font-bold text-slate-800">What this formatter fixes automatically:</div>
            <p className="leading-relaxed">
              • Replaces empty lines with invisible Braille Blank (<code className="font-mono text-violet-700">U+2800</code>) spacers so paragraphs stay separated.
            </p>
            <p className="leading-relaxed">
              • Trims accidental trailing spaces at the end of lines that cause Instagram to collapse formatting.
            </p>
          </div>

          <WhatsAppShareButton fullWidth />
        </div>
      </div>

      {/* Mandatory Cross-Promotion CTA Banner */}
      <CreatorPromoBanner />

      {/* FAQ & How-To Section */}
      <CreatorFaqSection toolId="igCaption" onNavigate={onNavigate} />
    </div>
  );
}
