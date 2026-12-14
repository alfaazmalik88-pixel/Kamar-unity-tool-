import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export interface HighResPdfOptions {
  element: HTMLElement;
  fileName: string;
  backgroundColor?: string;
  targetWidthPx?: number;
  isThermal80mm?: boolean;
  fitSinglePageA4?: boolean;
}

/**
 * Parses a hex color (#rgb or #rrggbb) into RGB tuple for jsPDF fill.
 */
function hexToRgb(hex: string): [number, number, number] {
  const clean = (hex || '#ffffff').replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  return [255, 255, 255];
}

/**
 * Converts direct text nodes to uppercase when computed style has text-transform: uppercase,
 * then sets textTransform = 'none' so html2canvas measures exact uppercase glyph widths
 * without clipping or overlapping characters.
 */
function normalizeClonedDomForCrispText(root: HTMLElement) {
  const allElements = [root, ...Array.from(root.querySelectorAll<HTMLElement>('*'))];

  for (const el of allElements) {
    // Remove watermark overlays inside cloned sheet
    if (el.getAttribute('data-watermark') === 'true') {
      el.style.display = 'none';
      continue;
    }

    const computed = window.getComputedStyle(el);

    // Fix html2canvas letter-spacing & ligature overlap bugs
    el.style.letterSpacing = '0px';
    el.style.wordSpacing = '0px';
    el.style.fontVariantLigatures = 'none';
    el.style.fontFeatureSettings = '"liga" 0, "clig" 0, "kern" 1';
    el.style.textRendering = 'geometricPrecision';
    (el.style as unknown as Record<string, string>)['webkitFontSmoothing'] = 'antialiased';

    // Fix html2canvas text-transform: uppercase width measurement bug
    if (computed.textTransform === 'uppercase') {
      for (const child of Array.from(el.childNodes)) {
        if (child.nodeType === Node.TEXT_NODE && child.nodeValue) {
          child.nodeValue = child.nodeValue.toUpperCase();
        }
      }
      el.style.textTransform = 'none';
    }

    // Prevent vertical glyph clipping on single-line headings/labels
    if (computed.overflow === 'hidden' && el.tagName !== 'IMG' && el.children.length === 0) {
      el.style.overflow = 'visible';
    }
  }

  // Lock explicit pixel dimensions on inline SVGs so they render sharp at high scale
  const svgs = Array.from(root.querySelectorAll<SVGSVGElement>('svg'));
  for (const svg of svgs) {
    const rect = svg.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      svg.setAttribute('width', `${rect.width}`);
      svg.setAttribute('height', `${rect.height}`);
    }
  }
}

/**
 * Renders an HTML sheet into a crisp Lossless PNG and embeds it onto EXACTLY ONE A4 page
 * (or continuous 80mm thermal slip) with zero 2nd-page spillover on mobile and desktop.
 */
export async function exportHighResolutionPdf({
  element,
  fileName,
  backgroundColor = '#ffffff',
  targetWidthPx = 794,
  isThermal80mm = false,
  fitSinglePageA4 = true,
}: HighResPdfOptions): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // continue if font API not supported
    }
  }

  // Create an isolated offscreen wrapper at exact 1:1 desktop A4 width so mobile scaling never affects layout
  const offscreenHost = document.createElement('div');
  offscreenHost.style.position = 'fixed';
  offscreenHost.style.left = '-10000px';
  offscreenHost.style.top = '0';
  offscreenHost.style.width = `${targetWidthPx}px`;
  offscreenHost.style.zIndex = '-9999';
  offscreenHost.style.pointerEvents = 'none';
  offscreenHost.style.backgroundColor = backgroundColor;

  const clonedSheet = element.cloneNode(true) as HTMLElement;
  clonedSheet.style.transform = 'none';
  clonedSheet.style.width = `${targetWidthPx}px`;
  clonedSheet.style.minWidth = `${targetWidthPx}px`;
  clonedSheet.style.maxWidth = `${targetWidthPx}px`;
  clonedSheet.style.height = 'auto';
  clonedSheet.style.margin = '0';
  clonedSheet.style.boxShadow = 'none';
  clonedSheet.style.borderRadius = '0';

  offscreenHost.appendChild(clonedSheet);
  document.body.appendChild(offscreenHost);

  try {
    // Normalize typography & SVG dimensions once mounted in DOM
    normalizeClonedDomForCrispText(clonedSheet);

    // Allow browser 2 frames to settle exact glyph & layout metrics
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(undefined))));

    const measuredHeight = Math.ceil(
      Math.max(
        clonedSheet.scrollHeight,
        clonedSheet.offsetHeight,
        isThermal80mm ? 300 : 1123
      )
    );

    // Use mobile-safe high resolution to prevent mobile Safari/Chrome canvas OOM failures
    // (Mobile: 2.25x = ~1786px wide, crisp print quality; Desktop: 3x = ~2382px wide, ~290 DPI)
    const isMobileDevice =
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    const renderScale = isThermal80mm ? (isMobileDevice ? 2.5 : 3) : isMobileDevice ? 2.25 : 3;

    const canvas = await html2canvas(clonedSheet, {
      scale: renderScale,
      useCORS: true,
      allowTaint: true,
      backgroundColor,
      width: targetWidthPx,
      height: measuredHeight,
      windowWidth: targetWidthPx,
      windowHeight: measuredHeight,
      scrollX: 0,
      scrollY: 0,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const safeFileName = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;

    if (isThermal80mm) {
      const pdfW = 80;
      const pdfH = Math.max(120, (canvas.height * pdfW) / canvas.width);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [pdfW, pdfH],
        compress: true,
      });
      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, (canvas.height * pdfW) / canvas.width, undefined, 'FAST');
      pdf.save(safeFileName);
      return;
    }

    // Strict Single-Page A4 PDF (210mm x 297mm) — Zero Page 2 Spillover Guaranteed
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageW = 210;
    const pageH = 297;

    // Paint full A4 canvas with sheet background color so aspect-fit scaling has zero white gaps
    const [r, g, b] = hexToRgb(backgroundColor);
    pdf.setFillColor(r, g, b);
    pdf.rect(0, 0, pageW, pageH, 'F');

    const rawPdfH = (canvas.height * pageW) / canvas.width;

    if (fitSinglePageA4) {
      if (rawPdfH <= pageH) {
        // Fits naturally within 297mm height
        pdf.addImage(imgData, 'PNG', 0, 0, pageW, rawPdfH, undefined, 'FAST');
      } else {
        // Proportionally shrink to fit 100% on Page 1 with zero overflow to Page 2
        const fitRatio = pageH / rawPdfH;
        const drawW = pageW * fitRatio;
        const drawH = pageH;
        const xOffset = (pageW - drawW) / 2;
        pdf.addImage(imgData, 'PNG', xOffset, 0, drawW, drawH, undefined, 'FAST');
      }
    } else {
      pdf.addImage(imgData, 'PNG', 0, 0, pageW, Math.min(rawPdfH, pageH), undefined, 'FAST');
    }

    pdf.save(safeFileName);
  } finally {
    if (offscreenHost.parentNode) {
      offscreenHost.parentNode.removeChild(offscreenHost);
    }
  }
}
