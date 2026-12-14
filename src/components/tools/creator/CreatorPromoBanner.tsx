import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import ToolTrustStrip from '../../common/ToolTrustStrip';

export default function CreatorPromoBanner() {
  return (
    <>
      <ToolTrustStrip showCheckoutBadge={false} />
      <aside
        aria-label="ViralClipAI.pro creator tool recommendation"
        className="mt-4 rounded-xl bg-gradient-to-r from-[#0B192C] via-[#122645] to-[#1A355C] border border-sky-500/30 p-4 sm:p-5 text-white shadow-sm"
      >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-orange-500/15 border border-orange-400/30 text-orange-300 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300 block">
              AI Video Workflow for Indian Creators
            </span>
            <p className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
              Want AI to automatically find viral clips &amp; generate Roman Hinglish captions from long videos?{' '}
              <a
                href="https://viralclipai.pro/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 underline underline-offset-4 font-extrabold transition-colors"
              >
                Try ViralClipAI.pro →
              </a>
            </p>
          </div>
        </div>

        <a
          href="https://viralclipai.pro/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-xs"
        >
          <span>Try ViralClipAI.pro</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
      </aside>
    </>
  );
}
