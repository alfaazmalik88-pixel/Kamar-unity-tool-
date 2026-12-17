import React, { useState, useMemo } from 'react';
import { Copy, Check, Clock, Trash2, Sparkles, Gauge } from 'lucide-react';
import { PageRoute } from '../../../App';
import { CREATOR_TOOLS_SEO_DATA } from '../../../data/creatorToolsSeoData';
import CreatorPromoBanner from './CreatorPromoBanner';
import CreatorFaqSection from './CreatorFaqSection';
import WhatsAppShareButton from '../../common/WhatsAppShareButton';

type SpeedOption = {
  id: 'slow' | 'normal' | 'fast';
  label: string;
  wpm: number;
  hint: string;
};

const SPEED_OPTIONS: SpeedOption[] = [
  { id: 'slow', label: 'Slow', wpm: 110, hint: 'Calm / Storytelling' },
  { id: 'normal', label: 'Normal', wpm: 135, hint: 'Standard Creator Pace' },
  { id: 'fast', label: 'Fast / Energetic', wpm: 160, hint: 'High-Retention Hook Pace' },
];

const SAMPLE_HINGLISH_SCRIPT = `Agar aapke Instagram Reels pe views 200 pe atak jaate hain, toh yeh 3 galtiyan aaj hi band karo.

Sabse pehli galti: aapke video ke pehle 3 second me koi strong hook nahi hota. Viewer ko turant reason do rukne ka.

Doosri galti: captions aur text safe-zone ke bahar chale jaate hain, jisse Like aur Comment button ke piche sab chhup jaata hai.

Aur teesri galti: script lamba kheenchna. Crisp 45 se 60 second ka value-packed video watch-time double kar deta hai. Save kar lo aur next Reel me try karo!`;

interface ReelsScriptTimerProps {
  onNavigate?: (page: PageRoute) => void;
}

function formatDuration(totalSeconds: number): string {
  const rounded = Math.round(totalSeconds);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export default function ReelsScriptTimer({ onNavigate }: ReelsScriptTimerProps) {
  const seo = CREATOR_TOOLS_SEO_DATA.scriptTimer;

  const [script, setScript] = useState(SAMPLE_HINGLISH_SCRIPT);
  const [speedId, setSpeedId] = useState<SpeedOption['id']>('normal');
  const [copied, setCopied] = useState(false);

  const activeSpeed = SPEED_OPTIONS.find((s) => s.id === speedId) || SPEED_OPTIONS[1];

  const stats = useMemo(() => {
    const trimmed = script.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const charCount = script.length;
    const charNoSpaces = script.replace(/\s+/g, '').length;
    const estimatedSeconds = wordCount > 0 ? (wordCount / activeSpeed.wpm) * 60 : 0;

    return {
      wordCount,
      charCount,
      charNoSpaces,
      estimatedSeconds,
    };
  }, [script, activeSpeed.wpm]);

  const targets = [
    { label: '30s Reel', targetSeconds: 30 },
    { label: '60s Short', targetSeconds: 60 },
    { label: '90s Reel', targetSeconds: 90 },
  ];

  const handleCopySummary = async () => {
    const summaryText = `${script.trim()}\n\n---\nScript Stats (${activeSpeed.label} · ${activeSpeed.wpm} WPM): ${stats.wordCount} words | ${stats.charCount} chars | Est. Time: ${formatDuration(stats.estimatedSeconds)}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-6 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-bold text-sky-700">Creator Tools</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">110 / 135 / 160 WPM</span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-700 font-semibold">Hindi, Hinglish &amp; English Ready</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {seo.h1}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{seo.subtitle}</p>
      </header>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Script Input + Speed Toggle */}
        <div className="lg:col-span-7 space-y-4">
          {/* Speed Selector Card */}
          <div className="rounded-xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-sky-600" />
                <span>Speaking Speed (Words Per Minute)</span>
              </span>
              <span className="font-mono text-xs font-bold text-sky-700 tabular-nums">
                {activeSpeed.wpm} WPM
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {SPEED_OPTIONS.map((opt) => {
                const isSelected = opt.id === speedId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSpeedId(opt.id)}
                    className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-extrabold whitespace-nowrap">{opt.label}</div>
                    <div
                      className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                        isSelected ? 'text-sky-300' : 'text-slate-500'
                      }`}
                    >
                      {opt.wpm} WPM
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Script Textarea Card */}
          <div className="rounded-xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="reels-script-input"
                className="text-xs font-extrabold uppercase tracking-wider text-slate-700"
              >
                Paste Your Hindi, Hinglish or English Script
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScript(SAMPLE_HINGLISH_SCRIPT)}
                  className="px-2.5 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-orange-600" />
                  <span>Sample</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScript('')}
                  className="px-2.5 py-1.5 rounded-md bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            <textarea
              id="reels-script-input"
              rows={10}
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="Write or paste your Instagram Reel, YouTube Short, or voiceover script here..."
              className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-sky-600 focus:bg-white text-sm text-slate-900 leading-relaxed focus:outline-none transition-colors resize-y"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs text-slate-500">
                Tip: Pause beats and dramatic hooks add ~1–2 seconds naturally.
              </span>
              <button
                type="button"
                onClick={handleCopySummary}
                disabled={!script.trim()}
                className={`px-4 py-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-sky-600 hover:bg-sky-700 text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied Script &amp; Timing!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Script &amp; Timing</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Live Timing Readout & 30s/60s/90s Progress Bars */}
        <div className="lg:col-span-5 space-y-4">
          {/* Primary Estimated Duration Card */}
          <div className="rounded-xl bg-[#0B192C] text-white border border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between text-xs text-sky-300 font-bold uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-orange-400" />
                <span>Estimated Speaking Time</span>
              </span>
              <span className="font-mono tabular-nums">{activeSpeed.wpm} WPM</span>
            </div>

            <div className="text-4xl sm:text-5xl font-extrabold font-mono tabular-nums tracking-tight text-white">
              {formatDuration(stats.estimatedSeconds)}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-700/80">
              <div>
                <span className="text-[11px] text-slate-400 block">Total Words</span>
                <span className="text-lg font-extrabold font-mono tabular-nums text-white">
                  {stats.wordCount}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Characters</span>
                <span className="text-lg font-extrabold font-mono tabular-nums text-white">
                  {stats.charCount}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">No Spaces</span>
                <span className="text-lg font-extrabold font-mono tabular-nums text-sky-300">
                  {stats.charNoSpaces}
                </span>
              </div>
            </div>
          </div>

          {/* 30s / 60s / 90s Target Progress Bars */}
          <div className="rounded-xl bg-white border border-slate-200/90 p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Short-Form Target Fit
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {Math.round(stats.estimatedSeconds)}s total
              </span>
            </div>

            <div className="space-y-4">
              {targets.map((item) => {
                const pct = Math.min(100, (stats.estimatedSeconds / item.targetSeconds) * 100);
                const isOver = stats.estimatedSeconds > item.targetSeconds;
                const isIdeal =
                  stats.estimatedSeconds >= item.targetSeconds * 0.75 &&
                  stats.estimatedSeconds <= item.targetSeconds;
                const maxWords = Math.round((item.targetSeconds / 60) * activeSpeed.wpm);
                const wordDiff = stats.wordCount - maxWords;

                const statusText =
                  stats.wordCount === 0
                    ? 'Empty'
                    : isOver
                    ? `Over by ${Math.round(stats.estimatedSeconds - item.targetSeconds)}s (Cut ~${wordDiff} words)`
                    : isIdeal
                    ? 'Ideal Fit'
                    : `${Math.max(0, maxWords - stats.wordCount)} words left`;

                const barColor = isOver
                  ? 'bg-rose-600'
                  : isIdeal
                  ? 'bg-emerald-600'
                  : 'bg-sky-600';

                const statusTextColor = isOver
                  ? 'text-rose-700'
                  : isIdeal
                  ? 'text-emerald-700'
                  : 'text-slate-600';

                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-extrabold text-slate-900">
                        {item.label}{' '}
                        <span className="font-mono font-normal text-slate-500 tabular-nums">
                          (~{maxWords}w)
                        </span>
                      </span>
                      <span className={`font-bold tabular-nums ${statusTextColor}`}>
                        {statusText}
                      </span>
                    </div>

                    <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200/70">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${barColor}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <WhatsAppShareButton fullWidth />
        </div>
      </div>

      {/* Mandatory Cross-Promotion CTA Banner */}
      <CreatorPromoBanner />

      {/* FAQ & How-To Section */}
      <CreatorFaqSection toolId="scriptTimer" onNavigate={onNavigate} />
    </div>
  );
}
