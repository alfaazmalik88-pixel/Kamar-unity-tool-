import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Upload,
  BookOpen,
  Download,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCw,
  FileImage,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import SeoSection from '../components/common/SeoSection';
import WhatsAppShareButton from '../components/common/WhatsAppShareButton';
import TrustBadge from '../components/common/TrustBadge';
import { PHOTO_PDF_SEO_DATA } from '../data/toolSeoData';

interface PhotoPdfMakerProps {
  onBack: () => void;
}

interface PhotoPageItem {
  id: string;
  name: string;
  dataUrl: string;
  caption: string;
  rotation: number; // 0, 90, 180, 270
  width: number;
  height: number;
}

export default function PhotoPdfMaker({ onBack }: PhotoPdfMakerProps) {
  const [pages, setPages] = useState<PhotoPageItem[]>([]);
  const [bookTitle, setBookTitle] = useState<string>('My Photo Book');
  const [bookAuthor, setBookAuthor] = useState<string>('');
  const [includeCoverPage, setIncludeCoverPage] = useState<boolean>(false);
  const [showPageNumbers, setShowPageNumbers] = useState<boolean>(true);
  const [orientation, setOrientation] = useState<'p' | 'l'>('p');
  const [marginMode, setMarginMode] = useState<'none' | 'small' | 'book'>('small');
  const [colorMode, setColorMode] = useState<'color' | 'bw'>('color');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activePreviewPage, setActivePreviewPage] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const readImageFile = (file: File): Promise<PhotoPageItem> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        const img = new Image();
        img.onload = () => {
          resolve({
            id: `page-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            dataUrl,
            caption: '',
            rotation: 0,
            width: img.naturalWidth || 800,
            height: img.naturalHeight || 600,
          });
        };
        img.onerror = reject;
        img.src = dataUrl;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const filesArray: File[] = Array.from(fileList);
    const loadedItems: PhotoPageItem[] = [];
    for (const file of filesArray) {
      if (file.type.startsWith('image/')) {
        try {
          const item = await readImageFile(file);
          loadedItems.push(item);
        } catch {
          // ignore broken image
        }
      }
    }

    if (loadedItems.length > 0) {
      setPages((prev) => [...prev, ...loadedItems]);
    }
    e.target.value = '';
  };

  const movePage = (index: number, direction: -1 | 1) => {
    setPages((prev) => {
      const next = [...prev];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= next.length) return prev;
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      return next;
    });
    setActivePreviewPage((prev) => {
      const nextIdx = index + direction;
      return nextIdx >= 0 && nextIdx < pages.length ? nextIdx : prev;
    });
  };

  const rotatePage = (id: string) => {
    setPages((prev) =>
      prev.map((p) => (p.id === id ? { ...p, rotation: (p.rotation + 90) % 360 } : p))
    );
  };

  const updateCaption = (id: string, caption: string) => {
    setPages((prev) => prev.map((p) => (p.id === id ? { ...p, caption } : p)));
  };

  const removePage = (id: string) => {
    setPages((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      if (activePreviewPage >= filtered.length) {
        setActivePreviewPage(Math.max(0, filtered.length - 1));
      }
      return filtered;
    });
  };

  const loadImageElement = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  };

  const drawWrappedCanvasText = (
    ctx: CanvasRenderingContext2D,
    text: string,
    centerX: number,
    startY: number,
    maxWidth: number,
    lineHeight: number
  ) => {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    lines.forEach((line, idx) => {
      ctx.fillText(line, centerX, startY + idx * lineHeight);
    });
  };

  const handleGeneratePdf = async () => {
    if (pages.length === 0) return;
    setIsGenerating(true);

    try {
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // ignore
        }
      }

      const doc = new jsPDF({
        orientation,
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const pageWidthMm = doc.internal.pageSize.getWidth();
      const pageHeightMm = doc.internal.pageSize.getHeight();

      // 300 DPI A4 canvas dimensions (2480 x 3508 px in Portrait)
      const canvasW = orientation === 'p' ? 2480 : 3508;
      const canvasH = orientation === 'p' ? 3508 : 2480;
      const pxPerMm = canvasW / pageWidthMm;
      const marginMm = marginMode === 'none' ? 0 : marginMode === 'small' ? 10 : 18;
      const marginPx = Math.round(marginMm * pxPerMm);

      let currentPdfPage = 0;

      // Optional Book Cover Page rendered at 300 DPI with full Hindi/English Unicode support
      if (includeCoverPage) {
        currentPdfPage += 1;
        const coverCanvas = document.createElement('canvas');
        coverCanvas.width = canvasW;
        coverCanvas.height = canvasH;
        const cCtx = coverCanvas.getContext('2d')!;

        cCtx.fillStyle = '#0f172a';
        cCtx.fillRect(0, 0, canvasW, canvasH);

        const borderInset = Math.round(12 * pxPerMm);
        cCtx.strokeStyle = '#3b82f6';
        cCtx.lineWidth = Math.round(1.2 * pxPerMm);
        cCtx.strokeRect(
          borderInset,
          borderInset,
          canvasW - borderInset * 2,
          canvasH - borderInset * 2
        );

        cCtx.fillStyle = '#ffffff';
        cCtx.textAlign = 'center';
        cCtx.textBaseline = 'middle';
        cCtx.font = `800 ${Math.round(11 * pxPerMm)}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
        drawWrappedCanvasText(
          cCtx,
          bookTitle || 'Photo Book',
          canvasW / 2,
          canvasH * 0.4,
          canvasW - Math.round(44 * pxPerMm),
          Math.round(14 * pxPerMm)
        );

        if (bookAuthor.trim()) {
          cCtx.fillStyle = '#94a3b8';
          cCtx.font = `600 ${Math.round(5.5 * pxPerMm)}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
          cCtx.fillText(`By ${bookAuthor.trim()}`, canvasW / 2, canvasH * 0.5);
        }

        cCtx.fillStyle = '#64748b';
        cCtx.font = `700 ${Math.round(4.2 * pxPerMm)}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
        cCtx.fillText(
          `Total Pages: ${pages.length}`,
          canvasW / 2,
          canvasH - Math.round(24 * pxPerMm)
        );

        const coverDataUrl = coverCanvas.toDataURL('image/png');
        doc.addImage(coverDataUrl, 'PNG', 0, 0, pageWidthMm, pageHeightMm, undefined, 'FAST');
        coverCanvas.width = 0;
        coverCanvas.height = 0;
      }

      // Render Each Photo Page at 300 DPI Ultra-HD Resolution
      for (let i = 0; i < pages.length; i++) {
        if (currentPdfPage > 0) {
          doc.addPage('a4', orientation);
        }
        currentPdfPage += 1;

        const pageItem = pages[i];
        const img = await loadImageElement(pageItem.dataUrl);

        // Rotate image at full native resolution first
        const isSwap = pageItem.rotation === 90 || pageItem.rotation === 270;
        const rotCanvas = document.createElement('canvas');
        rotCanvas.width = isSwap ? img.naturalHeight || img.height : img.naturalWidth || img.width;
        rotCanvas.height = isSwap ? img.naturalWidth || img.width : img.naturalHeight || img.height;
        const rCtx = rotCanvas.getContext('2d')!;
        rCtx.imageSmoothingEnabled = true;
        rCtx.imageSmoothingQuality = 'high';
        rCtx.translate(rotCanvas.width / 2, rotCanvas.height / 2);
        rCtx.rotate((pageItem.rotation * Math.PI) / 180);
        rCtx.drawImage(
          img,
          -(img.naturalWidth || img.width) / 2,
          -(img.naturalHeight || img.height) / 2
        );

        if (colorMode === 'bw') {
          const imgData = rCtx.getImageData(0, 0, rotCanvas.width, rotCanvas.height);
          const d = imgData.data;
          for (let p = 0; p < d.length; p += 4) {
            const gray = 0.299 * d[p] + 0.587 * d[p + 1] + 0.114 * d[p + 2];
            d[p] = gray;
            d[p + 1] = gray;
            d[p + 2] = gray;
          }
          rCtx.putImageData(imgData, 0, 0);
        }

        // Compose full 300 DPI A4 page canvas so captions & page numbers support Hindi/Hinglish/English cleanly
        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = canvasW;
        pageCanvas.height = canvasH;
        const pCtx = pageCanvas.getContext('2d')!;
        pCtx.fillStyle = '#ffffff';
        pCtx.fillRect(0, 0, canvasW, canvasH);
        pCtx.imageSmoothingEnabled = true;
        pCtx.imageSmoothingQuality = 'high';

        const footerReservePx =
          showPageNumbers || pageItem.caption.trim() ? Math.round(18 * pxPerMm) : 0;
        const availW = canvasW - marginPx * 2;
        const availH = canvasH - marginPx * 2 - footerReservePx;

        const ratio = Math.min(availW / rotCanvas.width, availH / rotCanvas.height);
        const drawW = Math.round(rotCanvas.width * ratio);
        const drawH = Math.round(rotCanvas.height * ratio);
        const drawX = marginPx + Math.round((availW - drawW) / 2);
        const drawY = marginPx + Math.round((availH - drawH) / 2);

        pCtx.drawImage(rotCanvas, drawX, drawY, drawW, drawH);

        if (pageItem.caption.trim()) {
          pCtx.fillStyle = '#1e293b';
          pCtx.textAlign = 'center';
          pCtx.textBaseline = 'middle';
          pCtx.font = `600 ${Math.round(4.1 * pxPerMm)}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
          pCtx.fillText(
            pageItem.caption.trim(),
            canvasW / 2,
            canvasH - Math.round((showPageNumbers ? 13.5 : 8.5) * pxPerMm),
            canvasW - Math.round(24 * pxPerMm)
          );
        }

        if (showPageNumbers) {
          pCtx.fillStyle = '#64748b';
          pCtx.textAlign = 'center';
          pCtx.textBaseline = 'middle';
          pCtx.font = `700 ${Math.round(3.5 * pxPerMm)}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
          pCtx.fillText(
            `Page ${i + 1} of ${pages.length}`,
            canvasW / 2,
            canvasH - Math.round(6 * pxPerMm)
          );
        }

        const pageDataUrl = pageCanvas.toDataURL('image/jpeg', 0.99);
        doc.addImage(pageDataUrl, 'JPEG', 0, 0, pageWidthMm, pageHeightMm, undefined, 'FAST');
        pageCanvas.width = 0;
        pageCanvas.height = 0;
        rotCanvas.width = 0;
        rotCanvas.height = 0;
      }

      const safeFilename =
        (bookTitle || 'photo-book')
          .toLowerCase()
          .replace(/[^a-z0-9-_]+/g, '-')
          .replace(/^-|-$/g, '') || 'photo-book';

      doc.save(`${safeFilename}.pdf`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 mb-3 sm:mb-5 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </button>
          <div>
            <h1 className="text-base sm:text-xl font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              <BookOpen className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Photo to PDF &amp; Book Maker</span>
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1 sm:line-clamp-none">
              Upload multiple photos, choose Color or B&amp;W, arrange order &amp; download free PDF.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-bold text-slate-800 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-600" />
            Add Photos
          </button>

          <button
            type="button"
            disabled={pages.length === 0 || isGenerating}
            onClick={handleGeneratePdf}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 text-xs font-bold text-white rounded-xl disabled:opacity-50 transition-colors cursor-pointer shadow-xs bg-amber-600 hover:bg-amber-700"
          >
            <Download className="w-4 h-4" />
            {isGenerating
              ? 'Creating PDF...'
              : `Free PDF (${pages.length})`}
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFilesSelected}
        className="hidden"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Column: Upload Dropzone First (Single-Screen Above the Fold) + Settings */}
        <div className="lg:col-span-5 space-y-2 sm:space-y-4">
          {/* Upload Dropzone */}
          <div className="space-y-1.5">
            <TrustBadge />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="bg-white border-2 border-dashed border-amber-300 hover:border-amber-500 rounded-xl p-2.5 sm:p-4 flex items-center sm:flex-col justify-center gap-2.5 sm:gap-1.5 text-left sm:text-center cursor-pointer transition-colors"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Upload className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                  Tap to Select Photos (Page 1, 2...)
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500">
                  JPG, PNG, WEBP — Multi-select supported
                </p>
              </div>
            </div>
          </div>

          {/* Book Configuration Card */}
          <div className="bg-white border border-slate-200 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs sm:text-sm font-bold text-slate-900">Book &amp; PDF Settings</h2>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                100% Free
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] sm:text-xs font-semibold text-slate-600 mb-0.5">
                  PDF File Name
                </label>
                <input
                  type="text"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="My Book PDF"
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-600 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-semibold text-slate-600 mb-0.5">
                  Author (Optional)
                </label>
                <input
                  type="text"
                  value={bookAuthor}
                  onChange={(e) => setBookAuthor(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-600 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] sm:text-xs font-semibold text-slate-600 mb-0.5">
                  Orientation
                </label>
                <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setOrientation('p')}
                    className={`py-1 text-[11px] font-semibold rounded-md cursor-pointer ${
                      orientation === 'p' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Portrait
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrientation('l')}
                    className={`py-1 text-[11px] font-semibold rounded-md cursor-pointer ${
                      orientation === 'l' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Landscape
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] sm:text-xs font-semibold text-slate-600 mb-0.5">
                  Margin
                </label>
                <div className="grid grid-cols-3 gap-0.5 p-0.5 bg-slate-100 rounded-lg">
                  {(['none', 'small', 'book'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMarginMode(m)}
                      className={`py-1 text-[11px] font-semibold capitalize rounded-md cursor-pointer ${
                        marginMode === m ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Color vs Black & White Mode Selector */}
            <div className="pt-1.5 border-t border-slate-100 space-y-1">
              <label className="block text-[10px] sm:text-xs font-semibold text-slate-700">
                Format Style (Color / B&amp;W)
              </label>
              <div className="grid grid-cols-2 gap-1.5 p-0.5 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setColorMode('color')}
                  className={`py-1.5 px-2 text-[11px] font-bold rounded-md flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    colorMode === 'color'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>🎨 Full Color</span>
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('bw')}
                  className={`py-1.5 px-2 text-[11px] font-bold rounded-md flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    colorMode === 'bw'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>🖤 B&amp;W (Free)</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100">
              <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeCoverPage}
                  onChange={(e) => setIncludeCoverPage(e.target.checked)}
                  className="rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                />
                Cover Page
              </label>

              <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPageNumbers}
                  onChange={(e) => setShowPageNumbers(e.target.checked)}
                  className="rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                />
                Page Numbers (1, 2...)
              </label>
            </div>
          </div>

          {/* Page List (Page 1, Page 2...) */}
          {pages.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 max-h-[420px] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Book Pages Order ({pages.length} Pages)
                </h3>
                <button
                  type="button"
                  onClick={() => setPages([])}
                  className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  Clear All
                </button>
              </div>

              {pages.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setActivePreviewPage(idx)}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors cursor-pointer ${
                    activePreviewPage === idx
                      ? 'border-amber-500 bg-amber-50/40'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-14 h-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
                    <img
                      src={item.dataUrl}
                      alt={`Page ${idx + 1}`}
                      style={{ transform: `rotate(${item.rotation}deg)` }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-amber-700 font-mono">
                        Page {idx + 1}
                      </span>
                      <span className="text-xs text-slate-400 truncate">{item.name}</span>
                    </div>
                    <input
                      type="text"
                      value={item.caption}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => updateCaption(item.id, e.target.value)}
                      placeholder={`Optional caption for Page ${idx + 1}...`}
                      className="mt-1.5 w-full px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => movePage(idx, -1)}
                      disabled={idx === 0}
                      title="Move Page Up"
                      className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePage(idx, 1)}
                      disabled={idx === pages.length - 1}
                      title="Move Page Down"
                      className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => rotatePage(item.id)}
                      title="Rotate 90°"
                      className="p-1.5 text-slate-500 hover:text-amber-600 cursor-pointer"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePage(item.id)}
                      title="Delete Page"
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Live Book Page Preview Grid */}
        <div className="lg:col-span-7">
          {pages.length === 0 ? (
            <div className="hidden lg:block bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <FileImage className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No Photo Pages Added Yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-5">
                Select photos from your phone or computer. Each photo will become Page 1, Page 2, Page 3 of your PDF book.
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-amber-600 rounded-xl hover:bg-amber-700 transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Select Photos Now
              </button>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 sm:pb-3">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs sm:text-sm font-bold text-slate-900">
                    Live Preview — {pages.length} {pages.length === 1 ? 'Page' : 'Pages'}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-mono">
                  {includeCoverPage ? `Cover + ${pages.length}` : `1 to ${pages.length}`}
                </span>
              </div>

              {/* Book Pages Grid Preview */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                {includeCoverPage && (
                  <div className="aspect-[1/1.414] rounded-xl bg-slate-900 text-white p-3 sm:p-5 flex flex-col items-center justify-between border-2 border-blue-500/40 shadow-sm">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
                      Book Cover
                    </span>
                    <div className="text-center my-auto">
                      <h4 className="text-sm sm:text-lg font-bold tracking-tight line-clamp-2">{bookTitle || 'Photo Book'}</h4>
                      {bookAuthor && <p className="text-[10px] sm:text-xs text-slate-400 mt-1 truncate">By {bookAuthor}</p>}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {pages.length} Pages
                    </span>
                  </div>
                )}

                {pages.map((p, idx) => (
                  <div
                    key={p.id}
                    onClick={() => setActivePreviewPage(idx)}
                    className={`relative aspect-[1/1.414] rounded-xl bg-white border-2 p-2 sm:p-3.5 flex flex-col justify-between transition-all cursor-pointer shadow-xs overflow-hidden ${
                      activePreviewPage === idx ? 'border-amber-500' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] sm:text-xs text-slate-500 mb-1">
                      <span className="font-bold font-mono text-slate-800">
                        P{idx + 1} {colorMode === 'bw' && <span className="text-[9px] text-slate-500">(B&amp;W)</span>}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          rotatePage(p.id);
                        }}
                        className="px-1.5 py-0.5 text-[10px] bg-slate-100 hover:bg-slate-200 rounded font-medium text-slate-700 cursor-pointer z-30"
                      >
                        Rotate
                      </button>
                    </div>

                    <div className="flex-1 flex items-center justify-center overflow-hidden bg-slate-50 rounded-lg p-1.5">
                      <img
                        src={p.dataUrl}
                        alt={`Page ${idx + 1}`}
                        style={{
                          transform: `rotate(${p.rotation}deg)`,
                          filter: colorMode === 'bw' ? 'grayscale(100%) contrast(108%)' : 'none',
                        }}
                        className="max-h-full max-w-full object-contain rounded transition-all"
                      />
                    </div>

                    <div className="mt-1 pt-1 border-t border-slate-100 text-center">
                      {p.caption && (
                        <p className="text-[10px] italic text-slate-600 truncate">{p.caption}</p>
                      )}
                      {showPageNumbers && (
                        <span className="text-[9px] sm:text-[10px] font-mono text-slate-400">
                          {idx + 1} / {pages.length}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
                <button
                  type="button"
                  disabled={pages.length === 0 || isGenerating}
                  onClick={handleGeneratePdf}
                  className="w-full py-2.5 sm:py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-amber-600 hover:bg-amber-700 disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>
                    {isGenerating
                      ? 'Creating PDF...'
                      : `Download Free PDF (${pages.length} Pages)`}
                  </span>
                </button>

                <WhatsAppShareButton fullWidth size="sm" />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Dedicated 50 Blogs, FAQs & AdSense for Photo Book PDF */}
      <div className="max-w-6xl mx-auto px-4 pb-12 w-full">
        <SeoSection data={PHOTO_PDF_SEO_DATA} />
      </div>
    </div>
  );
}
