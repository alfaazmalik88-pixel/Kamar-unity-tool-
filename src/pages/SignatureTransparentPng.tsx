import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Upload,
  Download,
  SlidersHorizontal,
  RotateCcw,
  HelpCircle,
  ChevronDown,
  BookOpen,
  ArrowRight,
  Check,
  Image as ImageIcon,
  Layers,
  FileText,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import TrustBadge from '../components/common/TrustBadge';
import WhatsAppShareButton from '../components/common/WhatsAppShareButton';
import AdSlot from '../components/common/AdSlot';
import { ALL_TOOL_BLOGS } from '../data/toolBlogs';
import { applyPageSeoMeta, navigateToBlogPage, PRIMARY_ORIGIN } from '../utils/seoManager';

export type InkColorMode = 'original' | 'black' | 'blue';
type OutputMode = 'plain' | 'transparent';
type ExportFormat = 'png' | 'jpg' | 'webp' | 'pdf';

const PNG_TOOL_FAQS = [
  {
    q: 'Plain PNG aur Transparent PNG option me kya fark hai?',
    a: 'Plain PNG option aapki JPG, JPEG ya WebP photo ko bina background hataye full-quality lossless PNG me badalta hai. Transparent PNG option white/light background ko hata kar transparent PNG banata hai.',
  },
  {
    q: 'Kya meri photo kisi server ya cloud par upload hoti hai?',
    a: 'Bilkul nahi. Yeh tool 100% browser ke andar HTML5 Canvas se kaam karta hai. Aap page khulne ke baad internet band karke bhi ise use kar sakte hain.',
  },
  {
    q: 'Kya Transparent PNG option me Background Threshold adjust kar sakte hain?',
    a: 'Haan. Background Sensitivity / Threshold slider se halka ya gehra safed background apne hisaab se clean kar sakte hain aur Original, Pure Black ya Blue Ink color choose kar sakte hain.',
  },
  {
    q: 'Kya ek hi photo ko dono modes me check karke download kiya ja sakta hai?',
    a: 'Haan. Ek baar photo upload karne ke baad aap upar diye Plain PNG aur Transparent PNG tabs ke beech 1 tap me switch karke apni pasand ka PNG download kar sakte hain.',
  },
];

const CHECKERBOARD_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)',
  backgroundSize: '18px 18px',
  backgroundPosition: '0 0, 0 9px, 9px -9px, -9px 0px',
  backgroundColor: '#f8fafc',
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function estimateDataUrlBytes(dataUrl: string) {
  const base64Len = dataUrl.split(',')[1]?.length || 0;
  return Math.round((base64Len * 3) / 4);
}

interface SignatureTransparentPngProps {
  onBack: () => void;
}

export default function SignatureTransparentPng({ onBack }: SignatureTransparentPngProps) {
  const [outputMode, setOutputMode] = useState<OutputMode>('plain');

  const [originalDataUrl, setOriginalDataUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('image');
  const [sourceInfo, setSourceInfo] = useState<{
    w: number;
    h: number;
    sourceType: string;
    sourceBytes: number;
  } | null>(null);

  // Plain PNG output
  const [plainPngUrl, setPlainPngUrl] = useState<string | null>(null);
  const [plainPngBytes, setPlainPngBytes] = useState<number>(0);

  // Transparent PNG controls & output
  const [threshold, setThreshold] = useState<number>(195);
  const [inkColor, setInkColor] = useState<InkColorMode>('original');
  const [transparentPngUrl, setTransparentPngUrl] = useState<string | null>(null);
  const [transparentDims, setTransparentDims] = useState<{ w: number; h: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const sourceImageRef = useRef<HTMLImageElement | null>(null);

  const toolBlogs = ALL_TOOL_BLOGS.signaturePng || [];

  useEffect(() => {
    applyPageSeoMeta(
      'signaturePng',
      null,
      PNG_TOOL_FAQS.map((f) => ({ question: f.q, answer: f.a }))
    );
  }, []);

  const buildPlainPng = useCallback((img: HTMLImageElement) => {
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, w, h);
    const pngUrl = canvas.toDataURL('image/png');
    setPlainPngUrl(pngUrl);
    setPlainPngBytes(estimateDataUrlBytes(pngUrl));
  }, []);

  const buildTransparentPng = useCallback(
    (img: HTMLImageElement, threshVal: number, inkMode: InkColorMode) => {
      setIsProcessing(true);
      try {
        const MAX_DIM = 1600;
        const srcW = img.naturalWidth || 800;
        const srcH = img.naturalHeight || 400;
        const scale = Math.min(1, MAX_DIM / Math.max(srcW, srcH));
        const w = Math.max(1, Math.round(srcW * scale));
        const h = Math.max(1, Math.round(srcH * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        const feather = 28;
        const lowEdge = Math.max(0, threshVal - feather);
        const highEdge = Math.min(255, threshVal + 8);
        const span = Math.max(1, highEdge - lowEdge);

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          if (a === 0) continue;

          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const saturation = maxC === 0 ? 0 : (maxC - minC) / maxC;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const effectiveBrightness = saturation > 0.22 ? lum * 0.72 : lum;

          if (effectiveBrightness >= highEdge) {
            data[i + 3] = 0;
            continue;
          }

          let outAlpha = a;
          if (effectiveBrightness > lowEdge) {
            const fade = 1 - (effectiveBrightness - lowEdge) / span;
            outAlpha = Math.round(a * fade * fade);
          }

          if (outAlpha < 6) {
            data[i + 3] = 0;
            continue;
          }

          if (inkMode === 'black') {
            data[i] = 15;
            data[i + 1] = 23;
            data[i + 2] = 42;
            data[i + 3] = Math.min(255, Math.round(outAlpha * 1.15));
          } else if (inkMode === 'blue') {
            data[i] = 11;
            data[i + 1] = 71;
            data[i + 2] = 184;
            data[i + 3] = Math.min(255, Math.round(outAlpha * 1.15));
          } else {
            data[i + 3] = outAlpha;
          }
        }

        ctx.putImageData(imgData, 0, 0);
        setTransparentPngUrl(canvas.toDataURL('image/png'));
        setTransparentDims({ w, h });
      } finally {
        setIsProcessing(false);
      }
    },
    []
  );

  // Update transparent preview when slider, ink mode, or tab switches to transparent
  useEffect(() => {
    if (outputMode === 'transparent' && sourceImageRef.current) {
      buildTransparentPng(sourceImageRef.current, threshold, inkColor);
    }
  }, [outputMode, threshold, inkColor, buildTransparentPng]);

  // Update plain preview if switching to plain and image is loaded
  useEffect(() => {
    if (outputMode === 'plain' && sourceImageRef.current && !plainPngUrl) {
      buildPlainPng(sourceImageRef.current);
    }
  }, [outputMode, plainPngUrl, buildPlainPng]);

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      e.target.value = '';
      return;
    }

    const baseName = file.name.replace(/\.[^/.]+$/, '').trim() || 'image';
    const rawExt = (file.type.split('/')[1] || file.name.split('.').pop() || 'IMAGE').toUpperCase();
    const extLabel = rawExt === 'JPEG' ? 'JPG' : rawExt;

    setFileName(baseName);
    setPlainPngUrl(null);
    setTransparentPngUrl(null);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setOriginalDataUrl(dataUrl);

      const img = new Image();
      img.onload = () => {
        sourceImageRef.current = img;
        setSourceInfo({
          w: img.naturalWidth || img.width,
          h: img.naturalHeight || img.height,
          sourceType: extLabel,
          sourceBytes: file.size,
        });
        if (outputMode === 'plain') {
          buildPlainPng(img);
        } else {
          buildTransparentPng(img, threshold, inkColor);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleReset = () => {
    sourceImageRef.current = null;
    setOriginalDataUrl(null);
    setSourceInfo(null);
    setPlainPngUrl(null);
    setPlainPngBytes(0);
    setTransparentPngUrl(null);
    setTransparentDims(null);
    setThreshold(195);
    setInkColor('original');
    setFileName('image');
  };

  const handleExportFormat = useCallback(
    (sourceUrl: string | null, format: ExportFormat, suffix: string) => {
      if (!sourceUrl) return;
      const base = `${fileName}${suffix}`;

      if (format === 'png') {
        const link = document.createElement('a');
        link.href = sourceUrl;
        link.download = `${base}.png`;
        link.click();
        return;
      }

      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        if (format === 'jpg' || format === 'pdf') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
        }
        ctx.drawImage(img, 0, 0, w, h);

        if (format === 'jpg') {
          const link = document.createElement('a');
          link.href = canvas.toDataURL('image/jpeg', 0.92);
          link.download = `${base}.jpg`;
          link.click();
          return;
        }

        if (format === 'webp') {
          const link = document.createElement('a');
          link.href = canvas.toDataURL('image/webp', 0.92);
          link.download = `${base}.webp`;
          link.click();
          return;
        }

        // Single-page A4 PDF fitted with 10mm margin
        const orientation = w > h ? 'landscape' : 'portrait';
        const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4' });
        const pageW = pdf.internal.pageSize.getWidth();
        const pageH = pdf.internal.pageSize.getHeight();
        const margin = 10;
        const maxW = pageW - margin * 2;
        const maxH = pageH - margin * 2;
        const ratio = Math.min(maxW / w, maxH / h);
        const drawW = w * ratio;
        const drawH = h * ratio;
        const x = (pageW - drawW) / 2;
        const y = (pageH - drawH) / 2;
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.94), 'JPEG', x, y, drawW, drawH);
        pdf.save(`${base}.pdf`);
      };
      img.src = sourceUrl;
    },
    [fileName]
  );

  const renderDownloadButtons = (sourceUrl: string | null, suffix: string, isTransparent: boolean) => (
    <div className="space-y-2.5 pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="font-extrabold text-slate-800 uppercase tracking-wider">
          Download Format Chunein (4 Options):
        </span>
        <span className="text-[11px] text-slate-500">
          {isTransparent
            ? 'PNG & WebP keep transparency · JPG & PDF use clean white background'
            : 'Full resolution export · 100% browser-side'}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          type="button"
          disabled={!sourceUrl}
          onClick={() => handleExportFormat(sourceUrl, 'png', suffix)}
          className="min-h-[50px] px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>PNG</span>
        </button>
        <button
          type="button"
          disabled={!sourceUrl}
          onClick={() => handleExportFormat(sourceUrl, 'jpg', suffix)}
          className="min-h-[50px] px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <ImageIcon className="w-4 h-4 shrink-0" />
          <span>JPG</span>
        </button>
        <button
          type="button"
          disabled={!sourceUrl}
          onClick={() => handleExportFormat(sourceUrl, 'webp', suffix)}
          className="min-h-[50px] px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>WebP</span>
        </button>
        <button
          type="button"
          disabled={!sourceUrl}
          onClick={() => handleExportFormat(sourceUrl, 'pdf', suffix)}
          className="min-h-[50px] px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span>PDF (A4)</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900 pb-16">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/webp,image/png,.jpg,.jpeg,.webp,.png"
        onChange={handleFileSelected}
        className="hidden"
      />

      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2.5 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:text-sky-900 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Tools</span>
            </button>
            <span className="text-slate-300">/</span>
            <span className="font-mono text-[11px] text-slate-500">
              viralclipai.in/signature-transparent-png
            </span>
          </div>

          <WhatsAppShareButton size="sm" />
        </div>
      </div>

      {/* Header Masthead */}
      <header className="bg-gradient-to-b from-[#0B192C] via-[#102542] to-[#16325B] text-white border-b border-slate-800 py-3.5 sm:py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-1.5 sm:space-y-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              100% Free · Zero AI / Zero Upload
            </span>
            <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Plain PNG &amp; Transparent PNG
            </span>
          </div>
          <h1
            className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-snug"
            style={{ textWrap: 'balance' }}
          >
            Image to PNG Converter (Plain &amp; Transparent)
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-snug line-clamp-2 sm:line-clamp-none">
            Koi bhi JPG, JPEG, ya WebP image upload karein — plain PNG (original background) ya white background remove karke Transparent PNG download karein.
          </p>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 space-y-4 sm:space-y-6">
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-3 sm:p-5 space-y-3 sm:space-y-4">
          {/* 2-Option Switcher: Plain PNG vs Transparent PNG */}
          <div
            role="tablist"
            aria-label="PNG Output Mode"
            className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={outputMode === 'plain'}
              onClick={() => setOutputMode('plain')}
              className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-4 py-1.5 rounded-lg text-[11px] sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                outputMode === 'plain'
                  ? 'bg-[#0B192C] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white hover:text-slate-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Plain PNG</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={outputMode === 'transparent'}
              onClick={() => setOutputMode('transparent')}
              className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-4 py-1.5 rounded-lg text-[11px] sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                outputMode === 'transparent'
                  ? 'bg-[#0B192C] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Transparent PNG</span>
            </button>
          </div>

          {/* Trust Badge strictly just above the upload button */}
          <div className="space-y-2">
            <TrustBadge />
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 min-h-[46px] sm:min-h-[52px] py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white font-extrabold text-xs sm:text-base flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Upload className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>
                  {originalDataUrl ? 'Upload Another Image' : 'Upload Image (JPG / WebP / PNG)'}
                </span>
              </button>

              {originalDataUrl && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] sm:min-h-[52px] px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {!originalDataUrl ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="rounded-xl border-2 border-dashed border-slate-300 hover:border-blue-500 bg-[#F8FAFC] p-4 sm:p-6 text-center space-y-2 cursor-pointer transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-xl bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center">
                {outputMode === 'plain' ? (
                  <ImageIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Layers className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Select Any Image (JPG / JPEG / WebP / PNG)
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-600 max-w-md mx-auto leading-snug">
                {outputMode === 'plain'
                  ? 'Plain PNG mode: background bilkul safe rahega aur full-resolution clean PNG download ho jayegi.'
                  : 'Transparent PNG mode: white ya light background apne aap remove ho jayega (stamp, photo ya scan ke liye).'}
              </p>
            </div>
          ) : outputMode === 'plain' ? (
            <div className="space-y-5">
              <div className="rounded-xl border-2 border-blue-200 overflow-hidden bg-white">
                <div className="px-4 py-2.5 bg-blue-50 border-b border-blue-200 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-blue-900 uppercase tracking-wider">
                  <span>Plain PNG Preview (Full Quality)</span>
                  <span className="font-mono text-[11px] font-semibold text-blue-700">
                    {sourceInfo
                      ? `${sourceInfo.w}×${sourceInfo.h} px · ${sourceInfo.sourceType} → PNG`
                      : 'PNG Ready'}
                  </span>
                </div>
                <div className="p-4 sm:p-6 flex items-center justify-center min-h-[240px] sm:min-h-[300px] bg-[#F8FAFC]">
                  {plainPngUrl && (
                    <img
                      src={plainPngUrl}
                      alt="Plain PNG preview"
                      className="max-h-[320px] w-auto object-contain rounded shadow-xs border border-slate-200 bg-white"
                    />
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-600">
                {sourceInfo ? (
                  <>
                    Original <strong className="text-slate-800">{sourceInfo.sourceType}</strong> ({formatBytes(sourceInfo.sourceBytes)}) ready at full {sourceInfo.w}×{sourceInfo.h} px resolution (PNG ~{formatBytes(plainPngBytes)}).
                  </>
                ) : (
                  'Your full-quality image is ready to download.'
                )}
              </p>
              {renderDownloadButtons(plainPngUrl, '', false)}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Controls: Threshold Slider + Color Option */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5">
                <div className="lg:col-span-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="bg-threshold-slider"
                      className="text-xs sm:text-sm font-extrabold text-slate-800 inline-flex items-center gap-1.5"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                      <span>Background Sensitivity / Threshold</span>
                    </label>
                    <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                      {threshold}
                    </span>
                  </div>
                  <input
                    id="bg-threshold-slider"
                    type="range"
                    min={90}
                    max={248}
                    step={1}
                    value={threshold}
                    onChange={(e) => setThreshold(Number(e.target.value))}
                    className="w-full h-2.5 rounded-lg accent-blue-600 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span>Strong Clean (Grey BG)</span>
                    <span>Gentle (Light Details)</span>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <span className="text-xs sm:text-sm font-extrabold text-slate-800 block">
                    Color Option
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'original' as const, label: 'Original', swatch: 'bg-gradient-to-br from-slate-500 to-blue-600' },
                        { id: 'black' as const, label: 'Pure Black', swatch: 'bg-slate-900' },
                        { id: 'blue' as const, label: 'Blue Ink', swatch: 'bg-[#0B47B8]' },
                      ] as const
                    ).map((opt) => {
                      const active = inkColor === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setInkColor(opt.id)}
                          className={`min-h-[48px] px-3 py-2 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-xs'
                              : 'bg-white text-slate-800 border-slate-300 hover:border-blue-400'
                          }`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full border border-white/70 shrink-0 ${opt.swatch}`} />
                          <span>{opt.label}</span>
                          {active && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 hidden sm:inline" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Before / After Checkerboard Transparency Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                  <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                    <span>Before (Original)</span>
                    <span className="font-mono text-[11px] font-semibold text-slate-500">Original Background</span>
                  </div>
                  <div className="p-4 flex items-center justify-center min-h-[240px] sm:min-h-[280px] bg-white">
                    <img
                      src={originalDataUrl}
                      alt="Original image preview"
                      className="max-h-[260px] w-auto object-contain rounded"
                    />
                  </div>
                </div>

                <div className="rounded-xl border-2 border-blue-200 overflow-hidden bg-white">
                  <div className="px-4 py-2.5 bg-blue-50 border-b border-blue-200 flex items-center justify-between text-xs font-extrabold text-blue-900 uppercase tracking-wider">
                    <span>After (Transparent PNG)</span>
                    <span className="font-mono text-[11px] font-semibold text-blue-700">
                      {isProcessing
                        ? 'Processing...'
                        : transparentDims
                        ? `${transparentDims.w}×${transparentDims.h} px`
                        : 'Checkerboard View'}
                    </span>
                  </div>
                  <div
                    style={CHECKERBOARD_STYLE}
                    className="p-4 flex items-center justify-center min-h-[240px] sm:min-h-[280px]"
                  >
                    {transparentPngUrl && (
                      <img
                        src={transparentPngUrl}
                        alt="Transparent PNG preview"
                        className="max-h-[260px] w-auto object-contain"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Instant 4-Format Download Options */}
              <p className="text-xs text-slate-600">
                Tip: Checkerboard squares mean the background is <strong className="text-emerald-700">100% transparent</strong> and ready for invoices, PDFs, or Word documents.
              </p>
              {renderDownloadButtons(transparentPngUrl, '-transparent', true)}
            </div>
          )}
        </div>

        <AdSlot slotId="signature-png-mid" format="horizontal" />

        {/* FAQ Section */}
        <section className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base sm:text-xl">
            <HelpCircle className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>Frequently Asked Questions (Plain &amp; Transparent PNG)</h2>
          </div>

          <div className="space-y-2.5">
            {PNG_TOOL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 text-left font-bold text-xs sm:text-sm text-slate-900 hover:text-blue-700 cursor-pointer"
                  >
                    <span className="pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-blue-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 5 Dedicated Hinglish Blog Pages */}
        {toolBlogs.length > 0 && (
          <section className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-orange-600 shrink-0" />
                <h2 className="text-base sm:text-xl font-extrabold text-slate-900">
                  Transparent PNG &amp; Image Conversion Guides ({toolBlogs.length})
                </h2>
              </div>
              <span className="text-xs font-mono text-slate-500">
                {PRIMARY_ORIGIN}/blog
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {toolBlogs.map((blog, idx) => (
                <a
                  key={blog.id}
                  href={`/blog/${blog.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToBlogPage(blog.slug);
                  }}
                  className="p-4 rounded-xl bg-[#F8FAFC] hover:bg-blue-50 border border-slate-200 hover:border-blue-300 transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-orange-600">
                      Guide 0{idx + 1} · {blog.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-700 leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{blog.excerpt}</p>
                  </div>
                  <span className="text-xs font-bold text-blue-700 inline-flex items-center gap-1">
                    <span>Padhein</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
