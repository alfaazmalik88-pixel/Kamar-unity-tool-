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
 * Renders an HTML sheet into an Ultra-HD (350+ DPI) Lossless PNG and embeds it into an A4 (or 80mm) PDF.
 * Eliminates letter-spacing distortion, uppercase clipping, mobile scale blurriness, and JPEG text artifacts.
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
  clonedSheet.style.margin = '0';
  clonedSheet.style.boxShadow = 'none';

  offscreenHost.appendChild(clonedSheet);
  document.body.appendChild(offscreenHost);

  try {
    // Normalize typography & SVG dimensions once mounted in DOM
    normalizeClonedDomForCrispText(clonedSheet);

    // Allow browser 1 frame to settle exact glyph metrics
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

    // 3.5x scale on 794px = 2779px width (~335 DPI print quality)
    const renderScale = isThermal80mm ? 3.5 : 3.5;

    const canvas = await html2canvas(clonedSheet, {
      scale: renderScale,
      useCORS: true,
      allowTaint: true,
      backgroundColor,
      width: targetWidthPx,
      windowWidth: targetWidthPx,
      scrollX: 0,
      scrollY: 0,
      logging: false,
    });

    // Use Lossless PNG so text, thin table lines, and royal borders have zero JPEG blur/artifacts
    const imgData = canvas.toDataURL('image/png');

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
      pdf.save(fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`);
      return;
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfW = 210;
    const pdfH = (canvas.height * pdfW) / canvas.width;

    if (fitSinglePageA4) {
      if (pdfH <= 297) {
        pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH, undefined, 'FAST');
      } else {
        const fitRatio = 296 / pdfH;
        const scaledW = pdfW * fitRatio;
        const xOffset = (pdfW - scaledW) / 2;
        pdf.addImage(imgData, 'PNG', xOffset, 0.5, scaledW, 296, undefined, 'FAST');
      }
    } else {
      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH, undefined, 'FAST');
    }

    pdf.save(fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`);
  } finally {
    if (offscreenHost.parentNode) {
      offscreenHost.parentNode.removeChild(offscreenHost);
    }
  }
}
