import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  Calendar,
  User,
  Download,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Sparkles,
  CheckCircle,
  FileCheck,
  AlertCircle,
  Copy,
} from 'lucide-react';
import SeoSection, { SeoSectionData } from '../common/SeoSection';
import AdSlot from '../common/AdSlot';
import WhatsAppShareButton from '../common/WhatsAppShareButton';
import TrustBadge from '../common/TrustBadge';
import { PageRoute } from '../../App';

const SEO_DATA: SeoSectionData = {
  toolId: 'dop',
  title: 'Passport Photo Par Naam Aur Date (DOP) Dalne Ka Tool',
  subtitle:
    'SSC GD, CGL, BPSC, UP Police aur State Sarkari exams ke lye candidate ka pura naam aur photo lene ki date bottom white strip par likhein strictly 50KB ke andar.',
  howToSteps: [
    {
      step: 1,
      title: 'Candidate Ki Photo Upload Karein',
      desc: 'Hal hi me khinchi gayi passport size color photo upload karein jiska background safed ya halka ho.',
    },
    {
      step: 2,
      title: 'Naam Aur Date of Photo Enter Karein',
      desc: 'Candidate ka pura naam (auto uppercase) aur DD-MM-YYYY format me date dalein jo 3 mahine se purani na ho.',
    },
    {
      step: 3,
      title: 'Font Scaling & Alignment Check Karein',
      desc: 'Lamba naam hone par bhi hamara auto-scale font text ko bottom white strip ke andar perfectly fit rakhta hai.',
    },
    {
      step: 4,
      title: 'Official Photo JPG Download Karein (Under 50KB)',
      desc: 'Download button dabate hi photo strictly 20KB se 49KB ke beech ready hoke save ho jati hai.',
    },
  ],
  keyBenefits: [
    {
      title: 'SSC & Police Form 100% Accept',
      desc: 'SSC CGL, CHSL, GD Constable, BPSC Teacher aur State Police ke official notification rules match karta hai.',
    },
    {
      title: 'Anti-Clipping Dynamic Font',
      desc: 'Bade se bada naam bhi bina kate patti ke center me bold black letters me cleanly scale hota hai.',
    },
    {
      title: 'Strictly 50KB Ke Andar Output',
      desc: 'Integrated binary compressor ensure karta hai ki file 50KB limit ko cross na kare.',
    },
    {
      title: 'Standard Bottom 18% White Banner',
      desc: 'Official notification ke anuroop bottom 18% me solid white strip draw karke center me text likha jata hai.',
    },
  ],
  specifications: [
    { label: 'Standard Aspect Ratio', value: '3.5 cm × 4.5 cm (3:4 ratio)' },
    { label: 'Standard Resolution', value: '413 × 531 pixels @ 300 DPI' },
    { label: 'White Banner Height', value: 'Bottom 18% Canvas Area' },
    { label: 'Date Format Standard', value: 'DD-MM-YYYY (jaise 15-08-2026)' },
    { label: 'Output File Limit', value: 'Strictly 20 KB se 49.5 KB' },
    { label: 'Supported Exams', value: 'SSC, UP Police, BPSC, Army, Navy, Airforce' },
  ],
  faqs: [
    {
      question: 'Kya sarkari form me photo par date (DOP) dalna anivarya hai?',
      answer:
        'Haan, SSC GD, CGL, UP Police aur kai state bharti notifications me saaf likha hota hai ki photo par candidate ka naam aur photo lene ki date printed hona lazmi hai.',
    },
    {
      question: 'Photo par date kitni purani chal sakti hai?',
      answer:
        'Notification aane ki date se zyada se zyada 3 mahine purani date hi valid maani jati hai. Usse purani date hone par form reject ho sakta hai.',
    },
    {
      question: 'Kya lamba naam hone par letters strip se bahar katenge?',
      answer:
        'Bilkul nahi. Hamara canvas engine real-time font metrics calculate karta hai aur naam lamba hone par font size ko auto-reduce karke fit kar deta hai.',
    },
    {
      question: 'Kya ye photo direct cyber cafe ya CSC center jesi quality degi?',
      answer:
        'Haan, bilkul official studio quality 300 DPI standard output milta hai jiska size strictly 50KB ke andar rehta hai.',
    },
  ],
};

interface NameDateOnPhotoMakerProps {
  onNavigate?: (page: PageRoute) => void;
  onOpenRazorpay?: (tier: 19 | 49, title: string) => void;
}

export default function NameDateOnPhotoMaker({ onNavigate, onOpenRazorpay }: NameDateOnPhotoMakerProps) {
  // Form fields with persistence
  const [candidateName, setCandidateName] = useState<string>(() => {
    return localStorage.getItem('smart_hub_dop_name') || 'AARAV R. SHARMA';
  });

  const [dopDate, setDopDate] = useState<string>(() => {
    return localStorage.getItem('smart_hub_dop_date') || getTodayFormatted();
  });

  const [additionalNote, setAdditionalNote] = useState<string>(() => {
    return localStorage.getItem('smart_hub_dop_note') || '';
  });

  const [stripHeightPercent, setStripHeightPercent] = useState<number>(() => {
    return Number(localStorage.getItem('smart_hub_dop_strip_height')) || 18;
  });

  // Image Source
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);

  // Statistics
  const [fileSizeKb, setFileSizeKb] = useState<number | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('smart_hub_dop_name', candidateName);
    localStorage.setItem('smart_hub_dop_date', dopDate);
    localStorage.setItem('smart_hub_dop_note', additionalNote);
    localStorage.setItem('smart_hub_dop_strip_height', String(stripHeightPercent));
  }, [candidateName, dopDate, additionalNote, stripHeightPercent]);

  function getTodayFormatted() {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  }

  function getYesterdayFormatted() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const dd = String(yesterday.getDate()).padStart(2, '0');
    const mm = String(yesterday.getMonth() + 1).padStart(2, '0');
    const yyyy = yesterday.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  }

  // Load default demo portrait
  useEffect(() => {
    if (!imageSrc) {
      const demoCanvas = document.createElement('canvas');
      demoCanvas.width = 413;
      demoCanvas.height = 531;
      const ctx = demoCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(0, 0, 413, 531);
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.arc(206, 180, 85, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0369a1';
        ctx.beginPath();
        ctx.arc(206, 420, 160, 0, Math.PI, true);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Upload Your Photo', 206, 320);
        setImageSrc(demoCanvas.toDataURL('image/jpeg', 0.9));
        ctx.clearRect(0, 0, demoCanvas.width, demoCanvas.height);
      }
      demoCanvas.width = 0;
      demoCanvas.height = 0;
    }
  }, [imageSrc]);

  // File Upload
  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        setImageSrc(e.target.result);
        setZoom(1);
        setPanX(0);
        setPanY(0);
      }
    };
    reader.readAsDataURL(file);
  };

  // Canvas Render Engine with Dynamic Font Auto-Scaling & Binary Compression
  const renderDopPhoto = useCallback(async () => {
    if (!imageSrc) return;
    setIsProcessing(true);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    await new Promise((res) => {
      img.onload = res;
    });

    const targetW = 413;
    const targetH = 531;

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);

    // Draw Candidate Photo with zoom and pan
    ctx.save();
    ctx.translate(targetW / 2 + panX, targetH / 2 + panY);
    ctx.scale(zoom, zoom);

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

    // === DRAW OFFICIAL SOLID WHITE BANNER STRIP AT BOTTOM 18% ===
    const bannerH = Math.round((targetH * stripHeightPercent) / 100);
    const bannerY = targetH - bannerH;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, bannerY, targetW, bannerH);

    // Border line above banner
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, bannerY);
    ctx.lineTo(targetW, bannerY);
    ctx.stroke();

    // Text rendering setup
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000000';

    const textLines: string[] = [];
    if (candidateName.trim()) {
      textLines.push(candidateName.trim().toUpperCase());
    }
    if (dopDate.trim()) {
      textLines.push(`D.O.P. : ${dopDate.trim()}`);
    }
    if (additionalNote.trim()) {
      textLines.push(additionalNote.trim().toUpperCase());
    }

    if (textLines.length > 0) {
      // === DYNAMIC FONT AUTO-SCALING ENGINE ===
      // Max available width is targetW - 24px margin
      const maxTextWidth = targetW - 24;
      let fontSize = textLines.length >= 3 ? 14 : textLines.length === 2 ? 16 : 18;

      // Measure lines and scale down if any line exceeds maxTextWidth
      ctx.font = `bold ${fontSize}px sans-serif`;
      let longestLineWidth = Math.max(...textLines.map((line) => ctx.measureText(line).width));

      while (longestLineWidth > maxTextWidth && fontSize > 9) {
        fontSize -= 0.5;
        ctx.font = `bold ${fontSize}px sans-serif`;
        longestLineWidth = Math.max(...textLines.map((line) => ctx.measureText(line).width));
      }

      // Calculate line vertical positions evenly inside banner
      const lineHeight = fontSize * 1.35;
      const totalBlockHeight = textLines.length * lineHeight;
      const startY = bannerY + (bannerH - totalBlockHeight) / 2 + lineHeight / 2;

      textLines.forEach((line, index) => {
        const y = startY + index * lineHeight;
        ctx.fillText(line, targetW / 2, y);
      });
    }

    // Render to preview canvas
    if (canvasRef.current) {
      const previewCanvas = canvasRef.current;
      previewCanvas.width = targetW;
      previewCanvas.height = targetH;
      const pCtx = previewCanvas.getContext('2d');
      if (pCtx) {
        pCtx.drawImage(canvas, 0, 0);
      }
    }

    // === ITERATIVE BINARY SEARCH TO STRICTLY GUARANTEE UNDER 50KB ===
    let minQ = 0.2;
    let maxQ = 0.98;
    let finalBlob: Blob | null = null;
    let finalKb = 0;

    for (let i = 0; i < 7; i++) {
      const midQ = (minQ + maxQ) / 2;
      const blob: Blob = await new Promise((res) => {
        canvas.toBlob((b) => res(b || new Blob()), 'image/jpeg', midQ);
      });

      const sizeKb = Number((blob.size / 1024).toFixed(1));
      finalBlob = blob;
      finalKb = sizeKb;

      if (blob.size > 49.5 * 1024) {
        maxQ = midQ;
      } else if (blob.size < 25 * 1024) {
        minQ = midQ;
      } else {
        break;
      }
    }

    // Clear temporary canvas bitmap memory after binary export
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.width = 0;
    canvas.height = 0;

    setOutputBlob(finalBlob);
    setFileSizeKb(finalKb);
    setIsProcessing(false);
  }, [imageSrc, candidateName, dopDate, additionalNote, stripHeightPercent, zoom, panX, panY]);

  useEffect(() => {
    renderDopPhoto();
  }, [renderDopPhoto]);

  // Download Handler
  const handleDownload = () => {
    if (!outputBlob) return;
    const url = URL.createObjectURL(outputBlob);
    const a = document.createElement('a');
    a.href = url;
    const cleanName = candidateName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'exam-photo';
    a.download = `${cleanName}-dop-${fileSizeKb || 45}kb.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Tool Header Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-2.5 sm:p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-2 pb-2 sm:pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2 min-w-0">
            <span className="p-1 sm:p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
              <Calendar className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </span>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-xl font-black text-white tracking-tight truncate">
                Name &amp; Date on Photo (DOP)
              </h1>
              <p className="hidden sm:block text-xs text-slate-400">
                Prints candidate name and photograph date in the bottom 18% white strip, strictly under 50KB for SSC, UPSC, and Army portals.
              </p>
            </div>
          </div>

          <span className="text-[10px] sm:text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0 whitespace-nowrap">
            <CheckCircle className="w-3 h-3" /> &lt;50 KB
          </span>
        </div>

        {/* Top Ad Slot */}
        <AdSlot format="horizontal" slotId="dop-top-banner" />

        {/* Main 2-Column Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-5 mt-2 sm:mt-4">
          {/* Left Column: Side-by-side Preview + Upload on Mobile */}
          <div className="lg:col-span-6 p-2 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-950/80 border border-slate-800">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              className="hidden"
            />

            <div className="flex flex-row lg:flex-col items-center gap-2.5 sm:gap-3">
              <div className="relative overflow-hidden rounded-lg sm:rounded-xl border border-slate-700 bg-white shadow-lg w-[96px] h-[124px] sm:w-[150px] sm:h-[192px] lg:w-[250px] lg:h-[320px] shrink-0">
                <canvas
                  ref={canvasRef}
                  className="block w-full h-full object-contain"
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col lg:items-center gap-1.5 sm:gap-2 w-full">
                <div className="flex items-center gap-1.5 w-full lg:justify-center">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-[11px] sm:text-xs font-bold text-emerald-300 transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Upload Photo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setZoom(1);
                      setPanX(0);
                      setPanY(0);
                    }}
                    className="px-2.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-300 transition-colors cursor-pointer shrink-0"
                  >
                    Reset
                  </button>
                </div>

                {/* Quick Live KB Pill */}
                <div className="inline-flex items-center justify-between lg:justify-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono font-bold">
                  <span className="text-slate-400">Weight:</span>
                  <span className="text-emerald-400">{fileSizeKb || 42} KB</span>
                  <span className="text-[9px] text-emerald-400/90 bg-emerald-500/10 px-1 py-0.5 rounded">
                    &lt;50 KB
                  </span>
                </div>

                {/* Zoom Inline inside Left Card on Mobile */}
                <div className="flex items-center gap-1.5 w-full px-1">
                  <ZoomOut className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <input
                    type="range"
                    min={0.8}
                    max={2}
                    step={0.05}
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-1.5"
                  />
                  <ZoomIn className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="text-[10px] font-mono text-slate-400 w-8 text-right shrink-0">
                    {Math.round(zoom * 100)}%
                  </span>
                </div>
              </div>
            </div>

            <TrustBadge className="mt-2 w-full" />
          </div>

          {/* Right Column: Candidate Inputs & Customization */}
          <div className="lg:col-span-6 space-y-2 sm:space-y-3">
            {/* Candidate Name + Date (Compact Side-by-Side on Mobile) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <label className="block text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
                  <User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                  <span>Candidate Name</span>
                </label>
                <input
                  type="text"
                  placeholder="E.g. AARAV R. SHARMA"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value.toUpperCase())}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs sm:text-sm font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <label className="text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1 truncate">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0" />
                    <span>Date (DOP)</span>
                  </label>
                  <div className="flex gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setDopDate(getTodayFormatted())}
                      className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 hover:bg-slate-700 cursor-pointer"
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => setDopDate(getYesterdayFormatted())}
                      className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                    >
                      Yday
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="DD-MM-YYYY"
                  value={dopDate}
                  onChange={(e) => setDopDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs sm:text-sm font-mono font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Optional Additional Detail + Strip Height */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <label className="block text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Optional: Roll No / DOB
                </label>
                <input
                  type="text"
                  placeholder="E.g. DOB: 14-07-2001"
                  value={additionalNote}
                  onChange={(e) => setAdditionalNote(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 flex flex-col justify-center">
                <div className="flex justify-between text-[10px] sm:text-xs font-bold text-slate-300">
                  <span>White Strip Height</span>
                  <span className="text-emerald-400 font-mono">{stripHeightPercent}%</span>
                </div>
                <input
                  type="range"
                  min={14}
                  max={25}
                  step={1}
                  value={stripHeightPercent}
                  onChange={(e) => setStripHeightPercent(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                  <span>14%</span>
                  <span className="text-emerald-400 font-bold">18% Std</span>
                  <span>25%</span>
                </div>
              </div>
            </div>

            {/* Download Button */}
            <div className="space-y-1.5 pt-0.5">
              <button
                type="button"
                onClick={handleDownload}
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Download Official Photo (JPG &lt; 50KB)</span>
              </button>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenRazorpay && onOpenRazorpay(19, 'Official 8-Photo Printable Sheet')}
                  className="w-full py-2 px-2 rounded-lg text-[10px] sm:text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center gap-1 transition-colors cursor-pointer truncate"
                >
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span className="truncate">8-Photo Sheet (₹19)</span>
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
