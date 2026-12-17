import React, { useState, useRef, useEffect, useCallback } from 'react';
import QRCode from 'qrcode';
import {
  QrCode as QrIcon,
  IndianRupee,
  Globe,
  FileText,
  Download,
  Copy,
  Check,
  Sparkles,
  Sliders,
  Palette,
  ExternalLink,
  Smartphone,
} from 'lucide-react';
import SeoSection, { SeoSectionData } from '../common/SeoSection';
import AdSlot from '../common/AdSlot';
import WhatsAppShareButton from '../common/WhatsAppShareButton';
import { PageRoute } from '../../App';

const SEO_DATA: SeoSectionData = {
  toolId: 'qr',
  title: 'Free UPI Payment QR Code Generator (PhonePe, GPay, Paytm)',
  subtitle:
    'Dukan aur business ke lye NPCI standard UPI payment QR code, website link aur text QR banayein custom colors, vector SVG aur PNG download ke sath.',
  howToSteps: [
    {
      step: 1,
      title: 'QR Code Ka Mode Chunein',
      desc: 'UPI Payment QR (dukan ke lye), Website Link URL ya Plain Text message me se choose karein.',
    },
    {
      step: 2,
      title: 'UPI ID & Payee Name Enter Karein',
      desc: 'Apna bank linked UPI ID (jaise yourname@okhdfcbank), dukan ka naam aur optional fixed amount dalein.',
    },
    {
      step: 3,
      title: 'Color & Size Custom Karein',
      desc: 'Foreground aur background colors chunein, aur size slider se 200px se 800px tak adjust karein.',
    },
    {
      step: 4,
      title: 'PNG Ya SVG Vector Download Karein',
      desc: 'Standee print karne ke lye Download SVG ya photo flyer ke lye Download PNG par click karein.',
    },
  ],
  keyBenefits: [
    {
      title: 'Sabhi UPI Apps Par 100% Scan',
      desc: 'PhonePe, Google Pay, Paytm, BHIM, CRED aur Amazon Pay sabhi par super fast scan hota hai.',
    },
    {
      title: 'Zero Commission & Direct Bank Transfer',
      desc: 'Bina kisi middleman ya monthly machine rent ke paisa seedhe aapke bank khate me aata hai.',
    },
    {
      title: 'High Resolution Vector SVG Export',
      desc: 'Flex banner, acrylic standee ya counter sticker print karne ke lye infinite zoom vector file.',
    },
    {
      title: '1-Click Direct Clipboard Copy',
      desc: 'Bina file save kiye direct copy karke WhatsApp Web, Word ya Photoshop me paste karein.',
    },
  ],
  specifications: [
    { label: 'UPI Protocol Standard', value: 'NPCI UPI 2.0 (upi://pay URI)' },
    { label: 'Error Correction Level', value: 'Level H (High 30% recovery)' },
    { label: 'Output Resolutions', value: '200px se 800px High-Density' },
    { label: 'Supported Vector Formats', value: 'Scalable Vector Graphics (.svg)' },
    { label: 'Compatible Payment Apps', value: 'GPay, PhonePe, Paytm, BHIM, Cred' },
    { label: 'Data Security', value: '100% Offline Client-Side Engine' },
  ],
  faqs: [
    {
      question: 'Customer is UPI QR code se payment kaise karenge?',
      answer:
        'Customer apne phone me PhonePe, Google Pay, Paytm ya koi bhi scanner kholega, scan karte hi aapka UPI ID aur dukan ka naam screen par aa jayega aur wo PIN daal kar turant payment kar sakega.',
    },
    {
      question: 'Kya main QR code me fixed bill amount set kar sakta hoon?',
      answer:
        'Haan. Agar aap amount box me ₹350 likhenge to customer ko amount type karne ki zaroorat nahi hogi, unke phone me exact ₹350 lock ho kar aayega.',
    },
    {
      question: 'Kya is QR code se payment aane par koi charge ya cut lagta hai?',
      answer:
        'Nahi, bilkul zero percent fee. Ye standard direct bank-to-bank UPI payment hai, pura 100% paisa aapke account me credit hota hai.',
    },
    {
      question: 'Kya custom color wala QR code aasani se scan hota hai?',
      answer:
        'Haan, bas dark dots aur light background (jaise dark green aur white) me contrast hona chahiye. Hamara tool Level H error correction use karta hai jisse scanning lightning fast rehti hai.',
    },
  ],
};

interface QrCodeGeneratorProps {
  onNavigate?: (page: PageRoute) => void;
  onOpenRazorpay?: (tier: 19 | 49, title: string) => void;
}

export default function QrCodeGenerator({ onNavigate, onOpenRazorpay }: QrCodeGeneratorProps) {
  // Mode: 'upi' | 'url' | 'text'
  const [mode, setMode] = useState<'upi' | 'url' | 'text'>(() => {
    return (localStorage.getItem('smart_hub_qr_mode') as 'upi' | 'url' | 'text') || 'upi';
  });

  // UPI Fields
  const [upiId, setUpiId] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_upi_id') || 'merchant@okhdfcbank';
  });
  const [payeeName, setPayeeName] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_payee_name') || 'Sharma General Store';
  });
  const [amount, setAmount] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_amount') || '';
  });
  const [remarks, setRemarks] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_remarks') || 'Counter Payment';
  });

  // URL Field
  const [websiteUrl, setWebsiteUrl] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_url') || 'https://smartdochub.in';
  });

  // Plain Text Field
  const [plainText, setPlainText] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_text') || 'Welcome to Sharma General Store, Noida Sector 62!';
  });

  // Styling Customization
  const [fgColor, setFgColor] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_fg') || '#0f172a';
  });
  const [bgColor, setBgColor] = useState<string>(() => {
    return localStorage.getItem('smart_hub_qr_bg') || '#ffffff';
  });
  const [qrSize, setQrSize] = useState<number>(() => {
    return Number(localStorage.getItem('smart_hub_qr_size')) || 380;
  });

  // Center Badge Toggle
  const [includeCenterLogo, setIncludeCenterLogo] = useState<boolean>(true);

  // Output state
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [svgString, setSvgString] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('smart_hub_qr_mode', mode);
    localStorage.setItem('smart_hub_qr_upi_id', upiId);
    localStorage.setItem('smart_hub_qr_payee_name', payeeName);
    localStorage.setItem('smart_hub_qr_amount', amount);
    localStorage.setItem('smart_hub_qr_remarks', remarks);
    localStorage.setItem('smart_hub_qr_url', websiteUrl);
    localStorage.setItem('smart_hub_qr_text', plainText);
    localStorage.setItem('smart_hub_qr_fg', fgColor);
    localStorage.setItem('smart_hub_qr_bg', bgColor);
    localStorage.setItem('smart_hub_qr_size', String(qrSize));
  }, [mode, upiId, payeeName, amount, remarks, websiteUrl, plainText, fgColor, bgColor, qrSize]);

  // Compute Raw QR Payload
  const getPayload = useCallback((): string => {
    if (mode === 'upi') {
      const cleanId = upiId.trim();
      const cleanName = encodeURIComponent(payeeName.trim());
      const cleanRemarks = encodeURIComponent(remarks.trim());
      let uri = `upi://pay?pa=${cleanId}&pn=${cleanName}&cu=INR`;
      if (amount.trim() && !isNaN(Number(amount))) {
        uri += `&am=${Number(amount).toFixed(2)}`;
      }
      if (cleanRemarks) {
        uri += `&tn=${cleanRemarks}`;
      }
      return uri;
    }
    if (mode === 'url') {
      let url = websiteUrl.trim();
      if (!/^https?:\/\//i.test(url) && url) {
        url = `https://${url}`;
      }
      return url || 'https://smartdochub.in';
    }
    return plainText || 'Smart Document Hub';
  }, [mode, upiId, payeeName, amount, remarks, websiteUrl, plainText]);

  // Generate QR Code onto Canvas & SVG
  const generateQr = useCallback(async () => {
    const payload = getPayload();
    if (!payload) return;

    try {
      // 1. Generate base raster QR onto canvas
      const canvas = canvasRef.current || document.createElement('canvas');
      canvas.width = qrSize;
      canvas.height = qrSize;

      await QRCode.toCanvas(canvas, payload, {
        width: qrSize,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
        errorCorrectionLevel: 'H',
      });

      // If Center Logo enabled: draw clean center badge
      if (includeCenterLogo) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const badgeSize = Math.round(qrSize * 0.22);
          const badgeX = (qrSize - badgeSize) / 2;
          const badgeY = (qrSize - badgeSize) / 2;

          // White rounded backdrop
          ctx.fillStyle = bgColor;
          ctx.beginPath();
          ctx.arc(qrSize / 2, qrSize / 2, badgeSize / 1.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = fgColor;
          ctx.stroke();

          // Symbol
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = fgColor;

          if (mode === 'upi') {
            ctx.font = `bold ${Math.round(badgeSize * 0.55)}px sans-serif`;
            ctx.fillText('₹', qrSize / 2, qrSize / 2);
          } else if (mode === 'url') {
            ctx.font = `bold ${Math.round(badgeSize * 0.45)}px sans-serif`;
            ctx.fillText('🔗', qrSize / 2, qrSize / 2);
          } else {
            ctx.font = `bold ${Math.round(badgeSize * 0.45)}px sans-serif`;
            ctx.fillText('QR', qrSize / 2, qrSize / 2);
          }
        }
      }

      setQrDataUrl(canvas.toDataURL('image/png'));

      // 2. Generate clean scalable SVG string
      const svg = await QRCode.toString(payload, {
        type: 'svg',
        width: qrSize,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
        errorCorrectionLevel: 'H',
      });
      setSvgString(svg);
    } catch {
      // Graceful fallback
    }
  }, [getPayload, qrSize, fgColor, bgColor, includeCenterLogo, mode]);

  useEffect(() => {
    generateQr();
  }, [generateQr]);

  // Download PNG
  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    const namePrefix = mode === 'upi' ? `upi-${payeeName || 'payment'}` : 'qrcode';
    a.download = `${namePrefix.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${qrSize}px.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Download SVG
  const handleDownloadSvg = () => {
    if (!svgString) return;
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smart-qr-${mode}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Copy to Clipboard
  const handleCopyToClipboard = async () => {
    if (!canvasRef.current) return;
    try {
      canvasRef.current.toBlob(async (blob) => {
        if (blob && navigator.clipboard?.write) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } else {
          await navigator.clipboard.writeText(getPayload());
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      }, 'image/png');
    } catch {
      await navigator.clipboard.writeText(getPayload());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-8">
      {/* Tool Header Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <QrIcon className="w-5 h-5" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Universal QR Code Generator (UPI + URL + Text)
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Creates zero-fee NPCI UPI payment QR codes scannable by Google Pay, PhonePe, Paytm, plus high-res PNG &amp; vector SVG.
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setMode('upi')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mode === 'upi'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <IndianRupee className="w-3.5 h-3.5" />
              <span>UPI Payment QR</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('url')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mode === 'url'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Website URL</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('text')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mode === 'text'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Plain Text</span>
            </button>
          </div>
        </div>

        {/* Top Ad Slot */}
        <AdSlot format="horizontal" slotId="qr-top-banner" />

        {/* Main 2-Column Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          {/* Left Column: Form Inputs & Customization */}
          <div className="lg:col-span-7 space-y-4">
            {/* Mode 1: UPI Payment Details */}
            {mode === 'upi' && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <IndianRupee className="w-4 h-4" /> UPI Payment Configuration
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">NPCI upi://pay URI</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      UPI ID (VPA) *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. sharma@okhdfcbank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      Payee / Shop Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Sharma General Store"
                      value={payeeName}
                      onChange={(e) => setPayeeName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      Fixed Amount (Optional)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                      <input
                        type="number"
                        placeholder="Leave blank for any amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full pl-7 pr-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      Payment Remarks / Note
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Bill #402"
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Supported by:</span>
                  <div className="flex items-center gap-2 text-slate-200 font-bold">
                    <span>Google Pay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM</span>
                  </div>
                </div>
              </div>
            )}

            {/* Mode 2: Website URL */}
            {mode === 'url' && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-emerald-400" /> Destination Website URL
                </label>
                <input
                  type="url"
                  placeholder="https://yourwebsite.com"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <p className="text-[11px] text-slate-400">
                  Scanners will immediately open your target webpage or Google Review link.
                </p>
              </div>
            )}

            {/* Mode 3: Plain Text */}
            {mode === 'text' && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-400" /> Text Content / WiFi Key / Contact
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter message, instructions, WiFi password, or address..."
                  value={plainText}
                  onChange={(e) => setPlainText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}

            {/* Styling & Color Customization Card */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-amber-400" /> Color Scheme &amp; Branding
              </span>

              <div className="grid grid-cols-2 gap-3">
                {/* Foreground Dots */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Dots Color (Foreground)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <input
                      type="text"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                    />
                  </div>
                </div>

                {/* Background */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Background Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Color Presets */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { name: 'Classic Black', fg: '#0f172a', bg: '#ffffff' },
                  { name: 'Emerald Pay', fg: '#064e3b', bg: '#ecfdf5' },
                  { name: 'Royal Indigo', fg: '#1e1b4b', bg: '#eef2ff' },
                  { name: 'Amber Gold', fg: '#78350f', bg: '#fffbeb' },
                ].map((palette) => (
                  <button
                    key={palette.name}
                    type="button"
                    onClick={() => {
                      setFgColor(palette.fg);
                      setBgColor(palette.bg);
                    }}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:border-slate-500 cursor-pointer"
                  >
                    {palette.name}
                  </button>
                ))}
              </div>

              {/* Center Logo Toggle & Size Slider */}
              <div className="pt-2 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-semibold">Include Center Emblem Badge</span>
                  <input
                    type="checkbox"
                    checked={includeCenterLogo}
                    onChange={(e) => setIncludeCenterLogo(e.target.checked)}
                    className="w-4 h-4 accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Output Resolution:</span>
                    <span className="font-mono text-emerald-400 font-bold">{qrSize} × {qrSize} px</span>
                  </div>
                  <input
                    type="range"
                    min={200}
                    max={800}
                    step={20}
                    value={qrSize}
                    onChange={(e) => setQrSize(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live QR Preview & Actions */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-5">
            {/* Live QR Render View */}
            <div
              className="p-4 rounded-2xl shadow-2xl flex flex-col items-center justify-center transition-all"
              style={{ backgroundColor: bgColor }}
            >
              {mode === 'upi' && (
                <div className="text-center pb-2 border-b border-slate-200/50 mb-2 w-full">
                  <span
                    className="text-xs font-black uppercase tracking-wider block"
                    style={{ color: fgColor }}
                  >
                    {payeeName || 'Scan & Pay'}
                  </span>
                  <span className="text-[10px] font-mono block opacity-80" style={{ color: fgColor }}>
                    {upiId}
                  </span>
                  {amount && (
                    <span
                      className="text-sm font-black font-mono block mt-1"
                      style={{ color: fgColor }}
                    >
                      ₹{Number(amount).toFixed(2)}
                    </span>
                  )}
                </div>
              )}

              <canvas
                ref={canvasRef}
                style={{ width: '220px', height: '220px' }}
                className="block rounded-lg"
              />

              {mode === 'upi' && (
                <div className="pt-2 text-center text-[10px] font-bold tracking-wider opacity-75" style={{ color: fgColor }}>
                  BHIM • UPI • GPay • PhonePe • Paytm
                </div>
              )}
            </div>

            {/* Action Buttons: Download PNG, SVG, Copy */}
            <div className="w-full space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PNG</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>Download SVG</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyToClipboard}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy to Clipboard'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenRazorpay && onOpenRazorpay(19, 'Custom Acrylic Table-Top Standee Template')}
                className="w-full py-2 px-3 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get Print-Ready Acrylic Standee PDF Template (₹19)</span>
              </button>

              <WhatsAppShareButton fullWidth />
            </div>
          </div>
        </div>
      </div>

      {/* Rich SEO Landing Section Below Tool */}
      <SeoSection data={SEO_DATA} onNavigate={onNavigate} />
    </div>
  );
}
