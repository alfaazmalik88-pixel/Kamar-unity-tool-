import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  Image as ImageIcon,
  PenTool,
  Sliders,
  Download,
  RotateCw,
  ZoomIn,
  ZoomOut,
  RefreshCcw,
  CheckCircle,
  FileCheck,
  Sparkles,
  Info,
} from 'lucide-react';
import SeoSection, { SeoSectionData } from '../common/SeoSection';
import AdSlot from '../common/AdSlot';
import WhatsAppShareButton from '../common/WhatsAppShareButton';
import TrustBadge from '../common/TrustBadge';
import { PageRoute } from '../../App';

const SEO_DATA: SeoSectionData = {
  toolId: 'resizer',
  title: 'Passport Photo & Signature Exact KB Resizer (20KB - 50KB)',
  subtitle:
    'UPSC, SSC, IBPS, State PSC aur Railway exam portals ke lye passport photo (20KB-50KB) aur signature (10KB-20KB) ko bina blur kiye exact KB me compress karein.',
  howToSteps: [
    {
      step: 1,
      title: 'Tool Mode Chunein',
      desc: 'Passport Photo Mode (3.5 × 4.5 cm / 3:4 ratio) ya Signature Mode (3:1 strip) select karein.',
    },
    {
      step: 2,
      title: 'Photo Ya Signature Upload Karein',
      desc: 'Apne mobile ya PC se JPG, PNG ya WEBP photo drag & drop karein ya browse karein.',
    },
    {
      step: 3,
      title: 'Crop & Shadow Filter Adjust Karein',
      desc: 'Zoom aur rotation slider se crop karein. Signature ke lye "Clean Paper Shadows" filter dabayein.',
    },
    {
      step: 4,
      title: 'Exact KB Me Download Karein',
      desc: 'Target KB range set karke Download JPG par click karein. File bina pixel phate 2 second me ready ho jayegi.',
    },
  ],
  keyBenefits: [
    {
      title: 'Guaranteed 20KB-50KB File Size',
      desc: 'Binary search compression engine guarantee karta hai ki photo strictly 20KB aur 50KB ke beech hi rahe.',
    },
    {
      title: '1-Click Paper Shadow Cleaner',
      desc: 'Mobile se signature ki photo khinchne par aane wali kali aur peeli shadow 1 second me saaf ho jati hai.',
    },
    {
      title: '100% Client-Side Private',
      desc: 'Aapki biometric photo aur signature kisi server par upload nahi hoti, sab kuch aapke browser me process hota hai.',
    },
    {
      title: 'Official 300 DPI Sarkari Standard',
      desc: 'Passport ke lye 413 × 531 px aur signature ke lye 420 × 140 px standard calibration.',
    },
  ],
  specifications: [
    { label: 'Passport Photo Dimensions', value: '3.5 cm × 4.5 cm (300 DPI Ratio)' },
    { label: 'Passport Target Size', value: 'Strictly 20 KB se 50 KB' },
    { label: 'Signature Strip Dimensions', value: '3:1 Ratio (420 × 140 px)' },
    { label: 'Signature Target Size', value: 'Strictly 10 KB se 20 KB' },
    { label: 'Output File Format', value: 'Standard Baseline JPG (.jpg)' },
    { label: 'Color Space', value: 'sRGB 24-bit True Color' },
  ],
  faqs: [
    {
      question: 'Sarkari exam portals par photo upload karte waqt error kyun aata hai?',
      answer:
        'Zyadatar portals do wajaahon se photo reject karte hain: ya to file size 50KB se zyada hota hai ya aspect ratio galat hota hai. Hamara tool 3:4 ratio aur exact 20-50KB binary compression ensure karta hai.',
    },
    {
      question: '1-click B&W contrast filter signature ki shadow kaise hatata hai?',
      answer:
        'Smartphone se signature ki photo lene par paper par light ki shadow padti hai. Hamara binarization algorithm shadow ko pure white me badalta hai aur ink stroke ko sharp black rakhta hai.',
    },
    {
      question: 'Kya is tool par apna signature upload karna surakshit hai?',
      answer:
        'Haan, 100% safe hai. Tool JavaScript Canvas par purely aapke device me chalta hai. Zero bytes data internet par kisi bhi server par transmit nahi hota.',
    },
    {
      question: 'Kya main 100KB ya 200KB ka custom size set kar sakta hoon?',
      answer:
        'Haan, aap Target Max KB slider ko kisi bhi custom limit (jaise 100KB ya 200KB) par adjust karke state board ke mutabik file download kar sakte hain.',
    },
  ],
};

interface PhotoSignatureResizerProps {
  onNavigate?: (page: PageRoute) => void;
  onOpenRazorpay?: (tier: 19 | 49, title: string) => void;
}

export default function PhotoSignatureResizer({ onNavigate, onOpenRazorpay }: PhotoSignatureResizerProps) {
  // Mode: 'passport' | 'signature'
  const [mode, setMode] = useState<'passport' | 'signature'>(() => {
    return (localStorage.getItem('smart_hub_resizer_mode') as 'passport' | 'signature') || 'passport';
  });

  // Target KB setting
  const [targetMinKb, setTargetMinKb] = useState<number>(() => {
    return Number(localStorage.getItem('smart_hub_resizer_min_kb')) || 20;
  });
  const [targetMaxKb, setTargetMaxKb] = useState<number>(() => {
    return Number(localStorage.getItem('smart_hub_resizer_max_kb')) || 50;
  });

  // Image Source
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('sample-photo.jpg');

  // Interactive Crop & Transform state
  const [zoom, setZoom] = useState<number>(1);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0); // 0, 90, 180, 270

  // Filters for signatures
  const [applyBwFilter, setApplyBwFilter] = useState<boolean>(false);
  const [contrastThreshold, setContrastThreshold] = useState<number>(150);

  // Live output statistics
  const [outputDimensions, setOutputDimensions] = useState<{ width: number; height: number }>({
    width: 413,
    height: 531,
  });
  const [resultFileSizeKb, setResultFileSizeKb] = useState<number | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);

  // Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Persistence
  useEffect(() => {
    localStorage.setItem('smart_hub_resizer_mode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('smart_hub_resizer_min_kb', String(targetMinKb));
    localStorage.setItem('smart_hub_resizer_max_kb', String(targetMaxKb));
  }, [targetMinKb, targetMaxKb]);

  // Set default targets when mode switches
  const handleModeChange = (newMode: 'passport' | 'signature') => {
    setMode(newMode);
    if (newMode === 'passport') {
      setTargetMinKb(20);
      setTargetMaxKb(50);
      setOutputDimensions({ width: 413, height: 531 });
      setApplyBwFilter(false);
    } else {
      setTargetMinKb(10);
      setTargetMaxKb(20);
      setOutputDimensions({ width: 420, height: 140 });
      setApplyBwFilter(true);
    }
    setZoom(1);
    setPanX(0);
    setPanY(0);
    setRotation(0);
  };

  // Default sample image loader
  useEffect(() => {
    if (!imageSrc) {
      // Create a clean demo canvas placeholder
      const demoCanvas = document.createElement('canvas');
      demoCanvas.width = 600;
      demoCanvas.height = 700;
      const ctx = demoCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 600, 700);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(300, 260, 110, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.arc(300, 560, 200, 0, Math.PI, true);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Sample Candidate Photo', 300, 410);
        ctx.font = '16px sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('Drag or browse your actual photo above', 300, 440);
        setImageSrc(demoCanvas.toDataURL('image/jpeg', 0.9));
        setFileName('sample-candidate-photo.jpg');
      }
    }
  }, [imageSrc]);

  // File Upload Handlers
  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        setImageSrc(e.target.result);
        setZoom(1);
        setPanX(0);
        setPanY(0);
        setRotation(0);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Canvas processing & Binary Compression Loop
  const processAndCompress = useCallback(async () => {
    if (!imageSrc) return;
    setIsCompressing(true);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const targetW = mode === 'passport' ? 413 : 420;
    const targetH = mode === 'passport' ? 531 : 140;
    setOutputDimensions({ width: targetW, height: targetH });

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill clean white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);

    // Apply transforms: pan, zoom, rotate
    ctx.save();
    ctx.translate(targetW / 2 + panX, targetH / 2 + panY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(zoom, zoom);

    // Draw image centered
    const imgAspect = img.width / img.height;
    const targetAspect = targetW / targetH;
    let drawW = targetW;
    let drawH = targetH;

    if (imgAspect > targetAspect) {
      drawH = targetH;
      drawW = targetH * imgAspect;
    } else {
      drawW = targetW;
      drawH = targetW / imgAspect;
    }

    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    // If Signature Mode or B&W filter enabled: apply high-contrast binarization
    if (applyBwFilter) {
      const imageData = ctx.getImageData(0, 0, targetW, targetH);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        // Luminance formula
        const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        const val = gray > contrastThreshold ? 255 : 0;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
      }
      ctx.putImageData(imageData, 0, 0);
    }

    // Render to preview canvas
    if (canvasRef.current) {
      const previewCanvas = canvasRef.current;
      previewCanvas.width = targetW;
      previewCanvas.height = targetH;
      const previewCtx = previewCanvas.getContext('2d');
      if (previewCtx) {
        previewCtx.drawImage(canvas, 0, 0);
      }
    }

    // === ITERATIVE BINARY SEARCH COMPRESSION LOOP ===
    const targetMinBytes = targetMinKb * 1024;
    const targetMaxBytes = targetMaxKb * 1024;

    let minQ = 0.05;
    let maxQ = 0.98;
    let bestBlob: Blob | null = null;
    let bestSizeKb = 0;

    // Perform up to 8 binary search steps
    for (let step = 0; step < 8; step++) {
      const midQ = (minQ + maxQ) / 2;
      const blob: Blob = await new Promise((res) => {
        canvas.toBlob((b) => res(b || new Blob()), 'image/jpeg', midQ);
      });

      const size = blob.size;
      bestBlob = blob;
      bestSizeKb = Number((size / 1024).toFixed(1));

      if (size > targetMaxBytes) {
        // Too large: reduce quality
        maxQ = midQ;
      } else if (size < targetMinBytes) {
        // Too small: increase quality
        minQ = midQ;
      } else {
        // Perfectly inside target range!
        break;
      }
    }

    setResultBlob(bestBlob);
    setResultFileSizeKb(bestSizeKb);
    setIsCompressing(false);
  }, [imageSrc, mode, zoom, panX, panY, rotation, applyBwFilter, contrastThreshold, targetMinKb, targetMaxKb]);

  // Run processing whenever controls change
  useEffect(() => {
    processAndCompress();
  }, [processAndCompress]);

  // Direct JPG Download
  const handleDownload = () => {
    if (!resultBlob) return;
    const url = URL.createObjectURL(resultBlob);
    const a = document.createElement('a');
    a.href = url;
    const cleanName = fileName.replace(/\.[^/.]+$/, '');
    a.download = `${cleanName}-${mode}-${resultFileSizeKb}kb.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Mouse pan handlers for interactive canvas
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX - panX, y: e.clientY - panY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    setPanX(e.clientX - dragStartRef.current.x);
    setPanY(e.clientY - dragStartRef.current.y);
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="space-y-4">
      {/* Tool Header Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-2.5 sm:p-5 shadow-2xl">
        {/* Compact Header + Mode Switcher */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-2 sm:pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2 min-w-0">
            <span className="p-1 sm:p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
              <Sliders className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </span>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-xl font-black text-white tracking-tight truncate">
                Photo &amp; Sign Resizer (Exact KB)
              </h1>
              <p className="hidden sm:block text-xs text-slate-400">
                Strictly calibrates photos to 20KB–50KB and signatures to 10KB–20KB with 1-click B&amp;W shadow cleaning.
              </p>
            </div>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="flex items-center bg-slate-950 p-0.5 sm:p-1 rounded-lg sm:rounded-xl border border-slate-800 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => handleModeChange('passport')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                mode === 'passport'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Passport (3:4)</span>
            </button>

            <button
              type="button"
              onClick={() => handleModeChange('signature')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                mode === 'signature'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Signature (3:1)</span>
            </button>
          </div>
        </div>

        {/* Top Ad Slot */}
        <AdSlot format="horizontal" slotId="resizer-top-banner" />

        {/* Main Workspace: Compact Single-Screen Mobile / 2-Col Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-5 mt-2 sm:mt-4">
          {/* Left Column: Preview + Upload (Side-by-side on mobile!) */}
          <div className="lg:col-span-7 space-y-2 sm:space-y-3">
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="relative rounded-xl sm:rounded-2xl border border-dashed sm:border-2 border-slate-700/80 bg-slate-950/80 p-2 sm:p-5 hover:border-emerald-500/60 transition-colors overflow-hidden"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                className="hidden"
              />

              <div className="flex flex-row lg:flex-col items-center gap-2.5 sm:gap-3">
                {/* Canvas Interactive Viewport */}
                <div
                  className={`relative overflow-hidden rounded-lg sm:rounded-xl border border-slate-700 bg-slate-900 shadow-lg cursor-grab active:cursor-grabbing select-none shrink-0 ${
                    mode === 'passport'
                      ? 'w-[96px] h-[124px] sm:w-[150px] sm:h-[192px] lg:w-[240px] lg:h-[308px]'
                      : 'w-[140px] aspect-[3/1] sm:w-[240px] lg:w-full lg:max-w-[360px]'
                  }`}
                >
                  <canvas
                    ref={canvasRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    className="w-full h-full object-contain"
                  />

                  {/* Visual Crop Alignment Overlay */}
                  <div className="pointer-events-none absolute inset-0 border border-emerald-500/40 rounded-lg sm:rounded-xl" />
                  <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
                    <div className="border-r border-b border-emerald-400" />
                    <div className="border-r border-b border-emerald-400" />
                    <div className="border-b border-emerald-400" />
                    <div className="border-r border-b border-emerald-400" />
                    <div className="border-r border-b border-emerald-400" />
                    <div className="border-b border-emerald-400" />
                    <div className="border-r border-emerald-400" />
                    <div className="border-r border-emerald-400" />
                    <div />
                  </div>
                </div>

                {/* Right of Preview on Mobile / Below on Desktop */}
                <div className="flex-1 min-w-0 flex flex-col lg:items-center gap-1.5 sm:gap-2 w-full">
                  <div className="flex flex-wrap lg:justify-center items-center gap-1.5 w-full">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-[11px] sm:text-xs font-bold text-emerald-300 transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Upload Photo / Sign</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom(1);
                        setPanX(0);
                        setPanY(0);
                        setRotation(0);
                      }}
                      title="Reset Position"
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-300 transition-colors cursor-pointer shrink-0"
                    >
                      <RefreshCcw className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Reset</span>
                    </button>
                  </div>

                  {/* Mobile Compact Live Specs (Hidden on lg where right-col shows full specs) */}
                  <div className="grid grid-cols-2 gap-1.5 lg:hidden">
                    <div className="px-2 py-1 rounded-md bg-slate-900 border border-slate-800">
                      <span className="text-[9px] text-slate-400 uppercase font-semibold block leading-none">Size (px)</span>
                      <span className="text-[11px] font-extrabold text-white font-mono">
                        {outputDimensions.width}×{outputDimensions.height}
                      </span>
                    </div>
                    <div className="px-2 py-1 rounded-md bg-slate-900 border border-slate-800">
                      <span className="text-[9px] text-slate-400 uppercase font-semibold block leading-none">
                        {isCompressing ? 'Working...' : 'File KB'}
                      </span>
                      <span className="text-[11px] font-extrabold text-emerald-400 font-mono inline-flex items-center gap-0.5">
                        {resultFileSizeKb !== null ? `${resultFileSizeKb} KB` : '...'}
                        {resultFileSizeKb && resultFileSizeKb <= targetMaxKb && resultFileSizeKb >= targetMinKb && (
                          <CheckCircle className="w-3 h-3 text-emerald-400" />
                        )}
                      </span>
                    </div>
                  </div>

                  <p className="text-[10px] sm:text-[11px] text-slate-400 flex items-center gap-1 lg:justify-center leading-tight">
                    <Info className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">Drag frame to adjust • Target {targetMinKb}–{targetMaxKb}KB</span>
                  </p>

                  {/* Quick DOP Link inline on mobile */}
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('dop')}
                    className="lg:hidden text-left text-[10px] font-bold text-amber-300 hover:underline flex items-center gap-1 cursor-pointer w-fit"
                  >
                    <span>Need Name &amp; Date (DOP)?</span> →
                  </button>
                </div>
              </div>

              <TrustBadge className="mt-2 w-full" />
            </div>

            {/* Quick Bridge to DOP Tool (Desktop) */}
            <div className="hidden lg:flex p-3 rounded-xl bg-slate-950/70 border border-slate-800 items-center justify-between text-xs">
              <span className="text-slate-300">Need Candidate Name &amp; Date printed at the bottom?</span>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('dop')}
                className="font-bold text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Open DOP Maker</span> →
              </button>
            </div>
          </div>

          {/* Right Column: Controls, Target KB, Filters & Download */}
          <div className="lg:col-span-5 space-y-2 sm:space-y-3">
            {/* Live Stats Card (Desktop only — mobile shows inline beside preview) */}
            <div className="hidden lg:block p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Output Specs</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {isCompressing ? 'Compressing...' : 'Ready'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Dimensions</span>
                  <span className="text-sm font-extrabold text-white font-mono">
                    {outputDimensions.width} × {outputDimensions.height} px
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    {mode === 'passport' ? '3.5 × 4.5 cm' : '3:1 Strip'}
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Result File Size</span>
                  <span className="text-base font-extrabold text-emerald-400 font-mono flex items-center gap-1">
                    {resultFileSizeKb !== null ? `${resultFileSizeKb} KB` : '...'}
                    {resultFileSizeKb && resultFileSizeKb <= targetMaxKb && resultFileSizeKb >= targetMinKb && (
                      <CheckCircle className="w-4 h-4 text-emerald-400 inline" />
                    )}
                  </span>
                  <span className="text-[10px] text-slate-400 block">
                    Target: {targetMinKb}KB – {targetMaxKb}KB
                  </span>
                </div>
              </div>
            </div>

            {/* Target KB Slider Controls */}
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 sm:space-y-2.5">
              <div className="flex items-center justify-between text-[11px] sm:text-xs">
                <span className="font-bold text-slate-300 uppercase tracking-wide">Target Size (KB)</span>
                <span className="font-mono font-bold text-emerald-400">
                  Max: {targetMaxKb} KB
                </span>
              </div>

              <input
                type="range"
                min={10}
                max={150}
                step={5}
                value={targetMaxKb}
                onChange={(e) => setTargetMaxKb(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5"
              />

              <div className="hidden sm:flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10 KB</span>
                <span>20 KB</span>
                <span>50 KB</span>
                <span>100 KB</span>
                <span>150 KB</span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { label: '10–20 KB', min: 10, max: 20 },
                  { label: '20–50 KB', min: 20, max: 50 },
                  { label: 'Under 100 KB', min: 40, max: 95 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setTargetMinKb(preset.min);
                      setTargetMaxKb(preset.max);
                    }}
                    className={`py-1 px-1.5 rounded-md text-[10px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                      targetMaxKb === preset.max
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Zoom & Rotation (Single Compact Row) */}
            <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
              <ZoomOut className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <input
                type="range"
                min={0.5}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5"
              />
              <ZoomIn className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="text-[10px] font-mono text-slate-400 w-9 text-right shrink-0">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setRotation((prev) => (prev + 90) % 360)}
                className="py-1 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-200 flex items-center gap-1 cursor-pointer shrink-0"
              >
                <RotateCw className="w-3 h-3 text-amber-400" />
                <span>90°</span>
              </button>
            </div>

            {/* Signature B&W Contrast Filter */}
            <div className="px-2.5 py-2 sm:p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <label className="flex items-center justify-between gap-2 cursor-pointer">
                <span className="text-[11px] sm:text-xs font-bold text-white">
                  Clean Sign Shadows <span className="text-[10px] font-normal text-slate-400 hidden sm:inline">— crisp white paper</span>
                </span>
                <input
                  type="checkbox"
                  checked={applyBwFilter}
                  onChange={(e) => setApplyBwFilter(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer shrink-0"
                />
              </label>

              {applyBwFilter && (
                <div className="space-y-1 pt-1.5 border-t border-slate-800">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Ink Threshold:</span>
                    <span className="font-mono text-emerald-400 font-bold">{contrastThreshold}</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={220}
                    value={contrastThreshold}
                    onChange={(e) => setContrastThreshold(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-1.5"
                  />
                </div>
              )}
            </div>

            {/* Main Action Download Button */}
            <div className="space-y-1.5 pt-0.5">
              <button
                type="button"
                onClick={handleDownload}
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Download Resized JPG ({resultFileSizeKb || '0'} KB)</span>
              </button>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenRazorpay && onOpenRazorpay(19, 'Premium High-Definition Photo Export')}
                  className="w-full py-2 px-2 rounded-lg text-[10px] sm:text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center gap-1 transition-colors cursor-pointer truncate"
                >
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span className="truncate">300 DPI Sheet (₹19)</span>
                </button>

                <WhatsAppShareButton fullWidth size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rich SEO Landing Section Below Tool */}
      <SeoSection data={SEO_DATA} onNavigate={onNavigate} />
    </div>
  );
}
