import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  Download,
  Check,
  Smartphone,
  RotateCcw,
  Eye,
  EyeOff,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import { PageRoute } from '../../../App';
import { CREATOR_TOOLS_SEO_DATA } from '../../../data/creatorToolsSeoData';
import CreatorPromoBanner from './CreatorPromoBanner';
import CreatorFaqSection from './CreatorFaqSection';
import WhatsAppShareButton from '../../common/WhatsAppShareButton';
import TrustBadge from '../../common/TrustBadge';

type PlatformKey = 'reels' | 'shorts' | 'tiktok';

interface PlatformSpec {
  id: PlatformKey;
  label: string;
  shortLabel: string;
  topDangerPx: number;
  bottomDangerPx: number;
  rightDangerPx: number;
  leftDangerPx: number;
  topLabel: string;
  rightLabel: string;
  bottomLabel: string;
  rightIcons: string[];
  accentColor: string;
}

const CANVAS_W = 1080;
const CANVAS_H = 1920;

const PLATFORM_SPECS: Record<PlatformKey, PlatformSpec> = {
  reels: {
    id: 'reels',
    label: 'Instagram Reels',
    shortLabel: 'IG Reels',
    topDangerPx: 220,
    bottomDangerPx: 420,
    rightDangerPx: 145,
    leftDangerPx: 40,
    topLabel: 'TOP STATUS + REELS HEADER (220px)',
    rightLabel: 'LIKE / COMMENT / SHARE',
    bottomLabel: 'USERNAME + CAPTION + AUDIO BAR (420px)',
    rightIcons: ['♡', '💬', '➤', '⋯', '♪'],
    accentColor: '#E1306C',
  },
  shorts: {
    id: 'shorts',
    label: 'YouTube Shorts',
    shortLabel: 'YT Shorts',
    topDangerPx: 210,
    bottomDangerPx: 440,
    rightDangerPx: 155,
    leftDangerPx: 40,
    topLabel: 'STATUS BAR + SEARCH / MENU (210px)',
    rightLabel: 'LIKE / DISLIKE / COMMENT',
    bottomLabel: 'CHANNEL + SUBSCRIBE + TITLE + SOUND (440px)',
    rightIcons: ['👍', '👎', '💬', '↗', '♫'],
    accentColor: '#FF0000',
  },
  tiktok: {
    id: 'tiktok',
    label: 'TikTok',
    shortLabel: 'TikTok',
    topDangerPx: 230,
    bottomDangerPx: 450,
    rightDangerPx: 160,
    leftDangerPx: 40,
    topLabel: 'FOLLOWING / FOR YOU TABS (230px)',
    rightLabel: 'PROFILE / LIKE / SAVE / SHARE',
    bottomLabel: 'HANDLE + DESCRIPTION + SOUND DISC (450px)',
    rightIcons: ['+', '♥', '💬', '⚑', '↗'],
    accentColor: '#00F2EA',
  },
};

interface ReelsSafeZoneCheckerProps {
  onNavigate?: (page: PageRoute) => void;
}

export default function ReelsSafeZoneChecker({ onNavigate }: ReelsSafeZoneCheckerProps) {
  const seo = CREATOR_TOOLS_SEO_DATA.reelsSafeZone;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [platform, setPlatform] = useState<PlatformKey>('reels');
  const [showOverlay, setShowOverlay] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');

  const [mediaType, setMediaType] = useState<'sample' | 'image' | 'video'>('sample');
  const [fileName, setFileName] = useState<string>('');
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [videoTime, setVideoTime] = useState<number>(0);
  const [videoFrameTick, setVideoFrameTick] = useState<number>(0);
  const [downloadFeedback, setDownloadFeedback] = useState(false);

  const spec = PLATFORM_SPECS[platform];
  const safeWidth = CANVAS_W - spec.leftDangerPx - spec.rightDangerPx;
  const safeHeight = CANVAS_H - spec.topDangerPx - spec.bottomDangerPx;

  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [videoUrl]);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // 1. Background / Media Layer
    if (mediaType === 'image' && loadedImage) {
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      drawMediaFitted(ctx, loadedImage, loadedImage.naturalWidth, loadedImage.naturalHeight, fitMode);
    } else if (mediaType === 'video' && videoRef.current && videoRef.current.readyState >= 2) {
      const vid = videoRef.current;
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      drawMediaFitted(ctx, vid, vid.videoWidth || CANVAS_W, vid.videoHeight || CANVAS_H, fitMode);
    } else {
      // Crisp built-in 9:16 Creator Demo Frame
      const grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
      grad.addColorStop(0, '#0B192C');
      grad.addColorStop(0.5, '#16325B');
      grad.addColorStop(1, '#1E293B');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle alignment grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 2;
      for (let x = 180; x < CANVAS_W; x += 180) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_H);
        ctx.stroke();
      }
      for (let y = 240; y < CANVAS_H; y += 240) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_W, y);
        ctx.stroke();
      }

      // Demo creator typography inside Safe Area
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '800 68px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('9:16 PREVIEW', CANVAS_W / 2 - 40, CANVAS_H / 2 - 80);

      ctx.fillStyle = '#38BDF8';
      ctx.font = '700 44px system-ui, -apple-system, sans-serif';
      ctx.fillText('Upload your Reel / Short frame', CANVAS_W / 2 - 40, CANVAS_H / 2);

      ctx.fillStyle = 'rgba(226, 232, 240, 0.8)';
      ctx.font = '500 34px system-ui, -apple-system, sans-serif';
      ctx.fillText('Keep hooks & captions inside green box', CANVAS_W / 2 - 40, CANVAS_H / 2 + 70);
    }

    if (!showOverlay) return;

    // 2. Semi-Transparent Red Danger Zones
    const dangerFill = 'rgba(220, 38, 38, 0.36)';
    const dangerStroke = 'rgba(248, 113, 113, 0.85)';

    // Top Danger Zone (Status Bar + Platform Header)
    ctx.fillStyle = dangerFill;
    ctx.fillRect(0, 0, CANVAS_W, spec.topDangerPx);

    // Bottom Danger Zone (Caption + Username + Audio)
    ctx.fillRect(0, CANVAS_H - spec.bottomDangerPx, CANVAS_W, spec.bottomDangerPx);

    // Right Danger Zone (Like / Comment / Share Column)
    const middleHeight = CANVAS_H - spec.topDangerPx - spec.bottomDangerPx;
    ctx.fillRect(CANVAS_W - spec.rightDangerPx, spec.topDangerPx, spec.rightDangerPx, middleHeight);

    // Left Edge Buffer
    ctx.fillStyle = 'rgba(220, 38, 38, 0.22)';
    ctx.fillRect(0, spec.topDangerPx, spec.leftDangerPx, middleHeight);

    // Red dashed separators
    ctx.save();
    ctx.strokeStyle = dangerStroke;
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(0, spec.topDangerPx);
    ctx.lineTo(CANVAS_W, spec.topDangerPx);
    ctx.moveTo(0, CANVAS_H - spec.bottomDangerPx);
    ctx.lineTo(CANVAS_W, CANVAS_H - spec.bottomDangerPx);
    ctx.moveTo(CANVAS_W - spec.rightDangerPx, spec.topDangerPx);
    ctx.lineTo(CANVAS_W - spec.rightDangerPx, CANVAS_H - spec.bottomDangerPx);
    ctx.stroke();
    ctx.restore();

    // 3. Green Safe Area Border
    const safeX = spec.leftDangerPx;
    const safeY = spec.topDangerPx;
    ctx.save();
    ctx.strokeStyle = '#22C55E';
    ctx.lineWidth = 8;
    ctx.strokeRect(safeX + 4, safeY + 4, safeWidth - 8, safeHeight - 8);

    // Corner L-brackets for crisp guide feel
    ctx.strokeStyle = '#86EFAC';
    ctx.lineWidth = 10;
    const bLen = 48;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(safeX + 4, safeY + bLen);
    ctx.lineTo(safeX + 4, safeY + 4);
    ctx.lineTo(safeX + bLen, safeY + 4);
    // Top-right
    ctx.moveTo(safeX + safeWidth - bLen, safeY + 4);
    ctx.lineTo(safeX + safeWidth - 4, safeY + 4);
    ctx.lineTo(safeX + safeWidth - 4, safeY + bLen);
    // Bottom-left
    ctx.moveTo(safeX + 4, safeY + safeHeight - bLen);
    ctx.lineTo(safeX + 4, safeY + safeHeight - 4);
    ctx.lineTo(safeX + bLen, safeY + safeHeight - 4);
    // Bottom-right
    ctx.moveTo(safeX + safeWidth - bLen, safeY + safeHeight - 4);
    ctx.lineTo(safeX + safeWidth - 4, safeY + safeHeight - 4);
    ctx.lineTo(safeX + safeWidth - 4, safeY + safeHeight - bLen);
    ctx.stroke();
    ctx.restore();

    // 4. Visual Platform Mock Icons + Labels
    if (showLabels) {
      // Top Danger Label
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.fillRect(48, 72, CANVAS_W - 96, 76);
      ctx.fillStyle = '#FECACA';
      ctx.font = '700 30px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`DANGER ZONE · ${spec.topLabel}`, CANVAS_W / 2, 120);

      // Green Safe Area Tag inside top-left of safe box
      ctx.fillStyle = 'rgba(22, 163, 74, 0.92)';
      ctx.fillRect(safeX + 20, safeY + 20, 470, 62);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 30px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`SAFE AREA (${safeWidth}×${safeHeight}px)`, safeX + 38, safeY + 62);

      // Platform watermark badge top-right of safe box
      ctx.fillStyle = 'rgba(11, 25, 44, 0.85)';
      ctx.fillRect(safeX + safeWidth - 270, safeY + 20, 250, 62);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 28px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(spec.shortLabel.toUpperCase(), safeX + safeWidth - 145, safeY + 62);

      // Right Icon Rail Mock Circles
      const iconStartY = CANVAS_H - spec.bottomDangerPx - 580;
      const iconCenterX = CANVAS_W - spec.rightDangerPx / 2;
      spec.rightIcons.forEach((glyph, idx) => {
        const cy = iconStartY + idx * 112;
        ctx.beginPath();
        ctx.arc(iconCenterX, cy, 38, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 34px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(glyph, iconCenterX, cy + 2);
      });
      ctx.textBaseline = 'alphabetic';

      // Bottom Caption + Audio Mock Skeleton Bars
      const bottomStart = CANVAS_H - spec.bottomDangerPx;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(48, bottomStart + 42, CANVAS_W - 220, 56);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 28px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('@creator_handle · Follow', 72, bottomStart + 80);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.fillRect(48, bottomStart + 122, CANVAS_W - 280, 26);
      ctx.fillRect(48, bottomStart + 164, CANVAS_W - 400, 26);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
      ctx.fillRect(48, bottomStart + 225, CANVAS_W - 96, 72);
      ctx.fillStyle = '#FECACA';
      ctx.font = '700 28px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`DANGER ZONE · ${spec.bottomLabel}`, CANVAS_W / 2, bottomStart + 271);
    }
  }, [mediaType, loadedImage, fitMode, showOverlay, showLabels, spec, safeWidth, safeHeight, videoFrameTick]);

  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    if (file.type.startsWith('video/')) {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setLoadedImage(null);
      setMediaType('video');
      setVideoTime(0);
    } else if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          setLoadedImage(img);
          setMediaType('image');
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoLoadedData = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setVideoDuration(vid.duration || 0);
    const initialSeek = vid.duration > 0.5 ? 0.5 : 0;
    vid.currentTime = initialSeek;
    setVideoTime(initialSeek);
  };

  const handleVideoSeeked = () => {
    setVideoFrameTick((t) => t + 1);
  };

  const handleScrubVideo = (newTime: number) => {
    setVideoTime(newTime);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
  };

  const handleReset = () => {
    setMediaType('sample');
    setLoadedImage(null);
    setFileName('');
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
      setVideoUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `safe-zone-${platform}-1080x1920.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setDownloadFeedback(true);
    setTimeout(() => setDownloadFeedback(false), 2400);
  };

  return (
    <div className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Hidden local HTML5 Video element for client-side frame extraction */}
      {videoUrl && (
        <video
          ref={videoRef}
          src={videoUrl}
          muted
          playsInline
          preload="auto"
          onLoadedData={handleVideoLoadedData}
          onSeeked={handleVideoSeeked}
          className="hidden"
        />
      )}

      {/* Page Header */}
      <header className="mb-2 sm:mb-4 space-y-0.5 sm:space-y-1">
        <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-600">
          <span className="font-bold text-rose-700">Creator Tools</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">1080×1920 (9:16)</span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-700 font-semibold">Offline Canvas</span>
        </div>
        <h1 className="text-base sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
          {seo.h1}
        </h1>
        <p className="hidden sm:block text-sm text-slate-600 max-w-3xl leading-snug">{seo.subtitle}</p>
      </header>

      {/* Main Two-Column Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-5 items-start">
        {/* Right Column on Desktop / Shown First Compactly on Mobile? Keep single canvas via CSS order */}
        <div className="lg:col-span-7 lg:order-2">
          <div className="rounded-xl bg-white border border-slate-200/90 p-2.5 sm:p-4 shadow-2xs flex flex-row lg:flex-col items-center gap-3">
            <div className="w-[104px] sm:w-[160px] lg:w-full lg:max-w-[320px] rounded-xl overflow-hidden border-2 sm:border-4 border-slate-900 bg-slate-950 shadow-md shrink-0">
              <canvas
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className="w-full h-auto block"
              />
            </div>

            <div className="flex-1 min-w-0 w-full space-y-2 lg:text-center">
              <div className="flex flex-wrap lg:justify-center items-center justify-between gap-1.5 text-[11px] sm:text-xs">
                <span className="font-extrabold text-slate-900">
                  {spec.label} (9:16)
                </span>
                <div className="flex items-center gap-2 font-semibold text-[10px] sm:text-xs">
                  <span className="inline-flex items-center gap-1 text-rose-700">
                    <span className="w-2.5 h-2.5 rounded-xs bg-rose-500/45 border border-rose-500 inline-block" />
                    Danger
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <span className="w-2.5 h-2.5 rounded-xs border-2 border-emerald-500 inline-block" />
                    Safe
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[10px] sm:text-xs lg:hidden">
                <div className="px-2 py-1 rounded-md bg-emerald-50 border border-emerald-200/80">
                  <span className="text-[9px] font-semibold text-emerald-800 block leading-none">Safe Box</span>
                  <span className="font-mono font-extrabold text-emerald-950 tabular-nums">
                    {safeWidth}×{safeHeight}
                  </span>
                </div>
                <div className="px-2 py-1 rounded-md bg-rose-50 border border-rose-200/80">
                  <span className="text-[9px] font-semibold text-rose-800 block leading-none">Margins</span>
                  <span className="font-mono font-bold text-rose-950 tabular-nums">
                    T:{spec.topDangerPx} B:{spec.bottomDangerPx}
                  </span>
                </div>
              </div>

              <p className="text-[10px] sm:text-xs text-slate-500">
                Export: <span className="font-mono font-bold text-slate-700">1080×1920</span> PNG
              </p>

              {/* Quick Download on Mobile + Desktop */}
              <div className="space-y-1.5 lg:max-w-[320px] lg:mx-auto">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className={`w-full py-2 px-3 rounded-lg font-extrabold text-[11px] sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm ${
                    downloadFeedback
                      ? 'bg-emerald-600 text-white'
                      : 'bg-sky-600 hover:bg-sky-700 text-white'
                  }`}
                >
                  {downloadFeedback ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Downloaded!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Download PNG</span>
                    </>
                  )}
                </button>
                <WhatsAppShareButton fullWidth size="sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Left Column on Desktop: Platform Toggle + Upload + Display Options */}
        <div className="lg:col-span-5 lg:order-1 space-y-2.5 sm:space-y-3">
          {/* Platform Toggle Card */}
          <div className="rounded-xl bg-white border border-slate-200/90 p-2.5 sm:p-4 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-700">
                1. Target Platform
              </span>
              <Smartphone className="w-3.5 h-3.5 text-slate-400" />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {(['reels', 'shorts', 'tiktok'] as PlatformKey[]).map((key) => {
                const item = PLATFORM_SPECS[key];
                const isActive = platform === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPlatform(key)}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                      isActive
                        ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Exact Safe-Zone Pixel Specs (Desktop only — mobile shows beside canvas) */}
            <div className="hidden lg:grid pt-2 border-t border-slate-100 grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200/80">
                <span className="text-[10px] font-semibold text-emerald-800 block">Green Safe Box</span>
                <span className="font-mono font-extrabold text-emerald-950 tabular-nums text-xs">
                  {safeWidth} × {safeHeight} px
                </span>
              </div>
              <div className="p-2 rounded-lg bg-rose-50 border border-rose-200/80">
                <span className="text-[10px] font-semibold text-rose-800 block">Danger Margins</span>
                <span className="font-mono font-bold text-rose-950 tabular-nums text-xs">
                  T:{spec.topDangerPx} B:{spec.bottomDangerPx} R:{spec.rightDangerPx}
                </span>
              </div>
            </div>
          </div>

          {/* Upload Card */}
          <div className="rounded-xl bg-white border border-slate-200/90 p-2.5 sm:p-4 shadow-2xs space-y-2">
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
              2. Upload Image or Video Frame
            </span>

            <TrustBadge />

            <label
              htmlFor="safezone-file-upload"
              className="flex flex-col items-center justify-center gap-1 p-3 sm:p-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-sky-500 bg-slate-50 hover:bg-sky-50/40 transition-colors cursor-pointer text-center"
            >
              <Upload className="w-5 h-5 text-sky-600" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">
                Tap to Upload PNG, JPG, WebP or MP4
              </span>
              <input
                ref={fileInputRef}
                id="safezone-file-upload"
                type="file"
                accept="image/png,image/jpeg,image/webp,video/mp4,video/webm,video/quicktime"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {fileName && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-100 text-[11px]">
                <div className="flex items-center gap-1.5 min-w-0">
                  {mediaType === 'video' ? (
                    <Film className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  ) : (
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                  <span className="font-semibold text-slate-800 truncate">{fileName}</span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-slate-600 hover:text-rose-600 font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            )}

            {/* Video Frame Scrubber when video is uploaded */}
            {mediaType === 'video' && videoDuration > 0 && (
              <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-sky-950">
                  <span>Video Frame Timestamp</span>
                  <span className="font-mono tabular-nums">
                    {videoTime.toFixed(1)}s / {videoDuration.toFixed(1)}s
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={videoDuration}
                  step={0.1}
                  value={videoTime}
                  onChange={(e) => handleScrubVideo(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer h-1.5"
                />
              </div>
            )}

            {/* Display Options */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowOverlay((v) => !v)}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                    showOverlay
                      ? 'bg-rose-50 text-rose-800 border-rose-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {showOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{showOverlay ? 'Overlay ON' : 'Overlay OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowLabels((v) => !v)}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border cursor-pointer whitespace-nowrap ${
                    showLabels
                      ? 'bg-sky-50 text-sky-800 border-sky-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {showLabels ? 'Labels: ON' : 'Labels: OFF'}
                </button>
              </div>

              {mediaType !== 'sample' && (
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className="text-slate-600 font-semibold">Fit:</span>
                  <button
                    type="button"
                    onClick={() => setFitMode('cover')}
                    className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                      fitMode === 'cover' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Fill 9:16
                  </button>
                  <button
                    type="button"
                    onClick={() => setFitMode('contain')}
                    className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                      fitMode === 'contain' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Fit Full
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Cross-Promotion CTA Banner Below Output/Download Area */}
      <CreatorPromoBanner />

      {/* FAQ & How-To Section */}
      <CreatorFaqSection toolId="reelsSafeZone" onNavigate={onNavigate} />
    </div>
  );
}

function drawMediaFitted(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  srcW: number,
  srcH: number,
  mode: 'cover' | 'contain'
) {
  if (!srcW || !srcH) return;
  const targetRatio = CANVAS_W / CANVAS_H;
  const srcRatio = srcW / srcH;

  let drawW = CANVAS_W;
  let drawH = CANVAS_H;
  let offsetX = 0;
  let offsetY = 0;

  if (mode === 'cover') {
    if (srcRatio > targetRatio) {
      drawH = CANVAS_H;
      drawW = CANVAS_H * srcRatio;
      offsetX = (CANVAS_W - drawW) / 2;
    } else {
      drawW = CANVAS_W;
      drawH = CANVAS_W / srcRatio;
      offsetY = (CANVAS_H - drawH) / 2;
    }
  } else {
    if (srcRatio > targetRatio) {
      drawW = CANVAS_W;
      drawH = CANVAS_W / srcRatio;
      offsetY = (CANVAS_H - drawH) / 2;
    } else {
      drawH = CANVAS_H;
      drawW = CANVAS_H * srcRatio;
      offsetX = (CANVAS_W - drawW) / 2;
    }
  }

  ctx.drawImage(source, offsetX, offsetY, drawW, drawH);
}
