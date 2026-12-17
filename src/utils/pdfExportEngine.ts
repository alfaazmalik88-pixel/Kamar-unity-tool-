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

const UNSUPPORTED_COLOR_FN_RE = /(oklch|oklab|lab|lch|color-mix|color\()/i;

let colorResolverCtx: CanvasRenderingContext2D | null = null;
function getColorResolverContext(): CanvasRenderingContext2D | null {
  if (colorResolverCtx) return colorResolverCtx;
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 1;
  c.height = 1;
  colorResolverCtx = c.getContext('2d', { willReadFrequently: true });
  return colorResolverCtx;
}

/**
 * Uses a 1x1 HTML5 canvas pixel readback to convert any modern CSS color
 * (e.g. Tailwind v4 oklch(), oklab(), color-mix()) into standard rgba(r,g,b,a)
 * supported by html2canvas 1.4.x.
 */
function resolveCssColorToRgba(cssColor: string): string {
  if (!cssColor || !UNSUPPORTED_COLOR_FN_RE.test(cssColor)) {
    return cssColor;
  }
  const ctx = getColorResolverContext();
  if (!ctx) return '#0f172a';
  try {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = 'rgba(0, 0, 0, 0)';
    ctx.fillStyle = cssColor;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    if (a === 0) return 'rgba(0, 0, 0, 0)';
    if (a === 255) return `rgb(${r}, ${g}, ${b})`;
    return `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`;
  } catch {
    return '#0f172a';
  }
}

function replaceModernColorFunctionsInCssText(cssText: string): string {
  if (!UNSUPPORTED_COLOR_FN_RE.test(cssText)) return cssText;
  return cssText.replace(
    /(?:oklch|oklab|lab|lch|color-mix|color)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,
    (match) => resolveCssColorToRgba(match)
  );
}

/**
 * Converts direct text nodes to uppercase when computed style has text-transform: uppercase,
 * resolves any Tailwind v4 oklch()/oklab() colors into standard rgb()/rgba(),
 * and prevents html2canvas font overlap / clipping bugs.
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

    // Resolve Tailwind v4 oklch/oklab colors to standard rgb/rgba inline styles
    const colorProps: Array<
      [
        keyof CSSStyleDeclaration,
        keyof CSSStyleDeclaration,
      ]
    > = [
      ['color', 'color'],
      ['backgroundColor', 'backgroundColor'],
      ['borderTopColor', 'borderTopColor'],
      ['borderRightColor', 'borderRightColor'],
      ['borderBottomColor', 'borderBottomColor'],
      ['borderLeftColor', 'borderLeftColor'],
      ['outlineColor', 'outlineColor'],
      ['textDecorationColor', 'textDecorationColor'],
    ];

    for (const [computedKey, styleKey] of colorProps) {
      const val = computed[computedKey];
      if (typeof val === 'string' && UNSUPPORTED_COLOR_FN_RE.test(val)) {
        (el.style as unknown as Record<string, string>)[styleKey as string] =
          resolveCssColorToRgba(val);
      }
    }

    if (computed.boxShadow && UNSUPPORTED_COLOR_FN_RE.test(computed.boxShadow)) {
      el.style.boxShadow = 'none';
    }
    if (computed.backgroundImage && UNSUPPORTED_COLOR_FN_RE.test(computed.backgroundImage)) {
      el.style.backgroundImage = replaceModernColorFunctionsInCssText(computed.backgroundImage);
    }

    // Disable transitions/animations so cloned elements never capture mid-transition widths
    el.style.transition = 'none';
    el.style.animation = 'none';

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

  // Lock explicit pixel dimensions & colors on inline SVGs so they render sharp at high scale
  const svgs = Array.from(root.querySelectorAll<SVGSVGElement>('svg'));
  for (const svg of svgs) {
    const computedSvg = window.getComputedStyle(svg);
    if (computedSvg.color && UNSUPPORTED_COLOR_FN_RE.test(computedSvg.color)) {
      svg.style.color = resolveCssColorToRgba(computedSvg.color);
    }
    if (computedSvg.fill && UNSUPPORTED_COLOR_FN_RE.test(computedSvg.fill)) {
      svg.style.fill = resolveCssColorToRgba(computedSvg.fill);
    }
    if (computedSvg.stroke && UNSUPPORTED_COLOR_FN_RE.test(computedSvg.stroke)) {
      svg.style.stroke = resolveCssColorToRgba(computedSvg.stroke);
    }
    const rect = svg.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      svg.setAttribute('width', `${rect.width}`);
      svg.setAttribute('height', `${rect.height}`);
    }
  }
}

/**
 * Sanitizes cloned document stylesheets inside html2canvas's onclone callback
 * so Tailwind v4 CSS rules containing oklch()/oklab() never throw parser errors.
 */
function sanitizeClonedDocumentStyles(clonedDoc: Document) {
  const styles = Array.from(clonedDoc.querySelectorAll('style'));
  for (const styleEl of styles) {
    if (styleEl.textContent && UNSUPPORTED_COLOR_FN_RE.test(styleEl.textContent)) {
      styleEl.textContent = replaceModernColorFunctionsInCssText(styleEl.textContent);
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
  clonedSheet.setAttribute('data-pdf-export-target', 'true');
  clonedSheet.style.transition = 'none';
  clonedSheet.style.animation = 'none';
  clonedSheet.style.transform = 'none';
  clonedSheet.style.boxSizing = 'border-box';
  clonedSheet.style.width = `${targetWidthPx}px`;
  clonedSheet.style.minWidth = `${targetWidthPx}px`;
  clonedSheet.style.maxWidth = `${targetWidthPx}px`;
  clonedSheet.style.height = 'auto';
  clonedSheet.style.margin = '0';
  clonedSheet.style.boxShadow = 'none';
  clonedSheet.style.borderRadius = '0';
  clonedSheet.style.backgroundColor = backgroundColor;

  offscreenHost.appendChild(clonedSheet);
  document.body.appendChild(offscreenHost);

  let canvas: HTMLCanvasElement | null = null;

  try {
    // Normalize typography, resolve oklch->rgba, & lock SVG dimensions once mounted in DOM
    normalizeClonedDomForCrispText(clonedSheet);

    // Allow browser 2 frames to settle exact glyph & layout metrics
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve(undefined)))
    );

    const measuredHeight = Math.ceil(
      Math.max(
        clonedSheet.scrollHeight,
        clonedSheet.offsetHeight,
        isThermal80mm ? 300 : 1123
      )
    );

    // Full HD 300 DPI print scale (794px * 3 = 2382px wide, ~300 DPI on standard A4)
    // Mobile preview in all tools remains lightweight and instantaneous using pure CSS transform scaling.
    // Full HD canvas rendering is ONLY executed on download button click.
    // On mobile browsers (notably iOS Safari), cap scale on extra-tall multi-item sheets so canvas never exceeds 4096px.
    const isMobileDevice =
      typeof navigator !== 'undefined' &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const maxDim = Math.max(targetWidthPx, measuredHeight);
    const renderScale =
      isMobileDevice && maxDim * 3 > 4096
        ? Math.max(1.5, Math.floor((4096 / maxDim) * 100) / 100)
        : 3;

    canvas = await html2canvas(clonedSheet, {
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
      x: 0,
      y: 0,
      logging: false,
      onclone: (clonedDoc) => {
        sanitizeClonedDocumentStyles(clonedDoc);

        // Eliminate mobile viewport / max-width: 100% / offscreen -10000px clipping in cloned iframe
        clonedDoc.documentElement.style.cssText =
          `margin:0 !important;padding:0 !important;width:${targetWidthPx}px !important;min-width:${targetWidthPx}px !important;max-width:none !important;overflow:visible !important;background:${backgroundColor} !important;`;
        clonedDoc.body.style.cssText =
          `margin:0 !important;padding:0 !important;width:${targetWidthPx}px !important;min-width:${targetWidthPx}px !important;max-width:none !important;overflow:visible !important;background:${backgroundColor} !important;`;

        const targetInClone = clonedDoc.querySelector<HTMLElement>('[data-pdf-export-target="true"]');
        if (targetInClone) {
          targetInClone.style.position = 'static';
          targetInClone.style.left = '0';
          targetInClone.style.top = '0';
          targetInClone.style.margin = '0';
          targetInClone.style.width = `${targetWidthPx}px`;
          targetInClone.style.minWidth = `${targetWidthPx}px`;
          targetInClone.style.maxWidth = `${targetWidthPx}px`;
          clonedDoc.body.replaceChildren(targetInClone);
        }
      },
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
    // Explicitly clear canvas bitmap and release GPU memory immediately after PDF download
    if (canvas) {
      try {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      } catch {
        // ignore
      }
      canvas.width = 0;
      canvas.height = 0;
      canvas = null;
    }
    if (offscreenHost.parentNode) {
      offscreenHost.parentNode.removeChild(offscreenHost);
    }
  }
}
