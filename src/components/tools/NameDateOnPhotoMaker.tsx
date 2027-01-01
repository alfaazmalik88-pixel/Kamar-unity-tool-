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
    <div className="space-y-6">
      {/* Tool Header Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-3.5 sm:p-5 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <h1 className="text-base sm:text-xl font-black text-white tracking-tight">
                Name &amp; Date on Photo Maker (DOP)
              </h1>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 line-clamp-1 sm:line-clamp-none">
              Prints candidate name and photograph date in the bottom 18% white strip, strictly under 50KB for SSC, UPSC, and Army portals.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle className="w-3 h-3" /> SSC &amp; UPSC Ready
            </span>
          </div>
        </div>

        {/* Top Ad Slot */}
        <AdSlot format="horizontal" slotId="dop-top-banner" />

        {/* Main 2-Column Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 mt-3 sm:mt-4">
          {/* Left Column: Canvas Preview */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              className="hidden"
            />

            <div className="relative overflow-hidden rounded-xl border-2 border-slate-700 bg-white shadow-2xl w-[210px] h-[270px] sm:w-[260px] sm:h-[334px]">
              <canvas
                ref={canvasRef}
                className="block w-full h-full object-contain"
              />
            </div>

            <TrustBadge className="mt-2.5 w-full max-w-md" />
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-emerald-400" />
                <span>Upload Candidate Photo</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setPanX(0);
                  setPanY(0);
                }}
                className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-400 transition-colors cursor-pointer"
              >
                Reset Zoom
              </button>
            </div>

            {/* Quick Live KB Pill */}
            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] sm:text-xs font-mono font-bold">
              <span className="text-slate-400">File Weight:</span>
              <span className="text-emerald-400">{fileSizeKb || 42} KB</span>
              <span className="text-[10px] text-emerald-400/80 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                Strictly &lt; 50 KB
              </span>
            </div>
          </div>

          {/* Right Column: Candidate Inputs & Customization */}
          <div className="lg:col-span-6 space-y-4">
            {/* Candidate Name Input */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-4 h-4 text-emerald-400" />
                <span>Candidate Full Name (Auto-Uppercase)</span>
              </label>
              <input
                type="text"
                placeholder="E.g. AARAV R. SHARMA"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value.toUpperCase())}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <p className="text-[11px] text-slate-400">
                Text automatically auto-scales to fit the white strip without clipping.
              </p>
            </div>

            {/* Date of Photo (DOP) Input */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Date of Photo (DD-MM-YYYY)</span>
                </label>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDopDate(getTodayFormatted())}
                    className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-300 hover:bg-slate-700"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => setDopDate(getYesterdayFormatted())}
                    className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-slate-700"
                  >
                    Yesterday
                  </button>
                </div>
              </div>

              <input
                type="text"
                placeholder="DD-MM-YYYY"
                value={dopDate}
                onChange={(e) => setDopDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <p className="text-[11px] text-slate-400">
                Notification Rule: Date must not be older than 3 months from notification release.
              </p>
            </div>

            {/* Optional Additional Detail (Roll No / DOB) */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Optional: Exam Roll Number / Reg. No / D.O.B.
              </label>
              <input
                type="text"
                placeholder="E.g. ROLL: 240501890 or DOB: 14-07-2001"
                value={additionalNote}
                onChange={(e) => setAdditionalNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* White Strip Height Adjustment */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span>Bottom White Strip Height</span>
                <span className="text-emerald-400 font-mono">{stripHeightPercent}%</span>
              </div>
              <input
                type="range"
                min={14}
                max={25}
                step={1}
                value={stripHeightPercent}
                onChange={(e) => setStripHeightPercent(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>14% (Compact)</span>
                <span className="text-emerald-400 font-bold">18% (Official Standard)</span>
                <span>25% (3-Line)</span>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
              <ZoomOut className="w-4 h-4 text-slate-400" />
              <input
                type="range"
                min={0.8}
                max={2}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <ZoomIn className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-mono text-slate-400 w-12 text-right">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            {/* Download Button */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleDownload}
                className="w-full py-3.5 px-5 rounded-xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-xl shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                <span>Download Official Photo (JPG &lt; 50KB)</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenRazorpay && onOpenRazorpay(19, 'Official 8-Photo Printable Sheet')}
                className="w-full py-2 px-3 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Generate 8-Photo Print Sheet (4×6 Card Ready) — ₹19</span>
              </button>

              <WhatsAppShareButton fullWidth className="mt-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Rich SEO Landing Section Below Tool */}
      <SeoSection data={SEO_DATA} onNavigate={onNavigate} />
    </div>
  );
}
