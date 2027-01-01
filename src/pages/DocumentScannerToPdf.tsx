import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Camera,
  Upload,
  Crop,
  RotateCcw,
  RotateCw,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  Contrast,
  Sun,
  SlidersHorizontal,
  Plus,
  Check,
  HelpCircle,
  ChevronDown,
  BookOpen,
  ArrowRight,
  ScanLine,
  Layers,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { PageRoute } from '../App';
import { ALL_TOOL_BLOGS } from '../data/toolBlogs';
import { applyPageSeoMeta, navigateToBlogPage, PRIMARY_ORIGIN } from '../utils/seoManager';
import WhatsAppShareButton from '../components/common/WhatsAppShareButton';
import TrustBadge from '../components/common/TrustBadge';
import AdSlot from '../components/common/AdSlot';

export type ScanFilterType = 'original' | 'magic' | 'bw';

export type AlternativeFocusId =
  | 'camscanner'
  | 'adobe-scan'
  | 'microsoft-lens'
  | 'kaagaz'
  | 'tapscanner';

export interface CropPoint {
  x: number; // 0..1 normalized in rotated image space
  y: number; // 0..1 normalized in rotated image space
}

export interface CropQuad {
  tl: CropPoint;
  tr: CropPoint;
  br: CropPoint;
  bl: CropPoint;
}

type CropHandleId = 'tl' | 'tr' | 'br' | 'bl' | 'top' | 'right' | 'bottom' | 'left' | 'move';

export interface ScannedPage {
  id: string;
  name: string;
  originalDataUrl: string;
  naturalWidth: number;
  naturalHeight: number;
  rotation: number; // 0, 90, 180, 270
  crop: CropQuad;
  filter: ScanFilterType;
  brightness: number; // -50 to 50
  contrast: number; // -50 to 50
  processedDataUrl: string;
  rotatedPreviewUrl: string;
}

const FULL_CROP_QUAD: CropQuad = {
  tl: { x: 0, y: 0 },
  tr: { x: 1, y: 0 },
  br: { x: 1, y: 1 },
  bl: { x: 0, y: 1 },
};

function cloneQuad(q: CropQuad): CropQuad {
  return {
    tl: { x: q.tl.x, y: q.tl.y },
    tr: { x: q.tr.x, y: q.tr.y },
    br: { x: q.br.x, y: q.br.y },
    bl: { x: q.bl.x, y: q.bl.y },
  };
}

function rectToQuad(x: number, y: number, w: number, h: number): CropQuad {
  return {
    tl: { x, y },
    tr: { x: x + w, y },
    br: { x: x + w, y: y + h },
    bl: { x, y: y + h },
  };
}

function isFullQuad(q: CropQuad): boolean {
  const eps = 0.002;
  return (
    Math.abs(q.tl.x) < eps &&
    Math.abs(q.tl.y) < eps &&
    Math.abs(q.tr.x - 1) < eps &&
    Math.abs(q.tr.y) < eps &&
    Math.abs(q.br.x - 1) < eps &&
    Math.abs(q.br.y - 1) < eps &&
    Math.abs(q.bl.x) < eps &&
    Math.abs(q.bl.y - 1) < eps
  );
}

function isAxisAlignedQuad(q: CropQuad): boolean {
  const eps = 0.002;
  return (
    Math.abs(q.tl.y - q.tr.y) < eps &&
    Math.abs(q.bl.y - q.br.y) < eps &&
    Math.abs(q.tl.x - q.bl.x) < eps &&
    Math.abs(q.tr.x - q.br.x) < eps
  );
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function cross2D(o: CropPoint, a: CropPoint, b: CropPoint): number {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

function isStrictlyConvexQuad(q: CropQuad): boolean {
  const pts = [q.tl, q.tr, q.br, q.bl];
  const minArea = 0.008;
  // Positive cross products indicate clockwise orientation in screen coords (y down)
  for (let i = 0; i < 4; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % 4];
    const c = pts[(i + 2) % 4];
    if (cross2D(a, b, c) <= 0.0005) return false;
  }
  const area =
    0.5 *
    Math.abs(
      pts[0].x * pts[1].y -
        pts[1].x * pts[0].y +
        pts[1].x * pts[2].y -
        pts[2].x * pts[1].y +
        pts[2].x * pts[3].y -
        pts[3].x * pts[2].y +
        pts[3].x * pts[0].y -
        pts[0].x * pts[3].y
    );
  return area >= minArea;
}

function orderQuadPoints(pts: CropPoint[]): CropQuad {
  const sortedBySum = [...pts].sort((a, b) => a.x + a.y - (b.x + b.y));
  const tl = sortedBySum[0];
  const br = sortedBySum[3];
  const remaining = [sortedBySum[1], sortedBySum[2]];
  // In screen coords (y down), TR has smaller (y - x) than BL
  const sortedByDiff = remaining.sort((a, b) => a.y - a.x - (b.y - b.x));
  const tr = sortedByDiff[0];
  const bl = sortedByDiff[1];
  return {
    tl: { x: clamp01(tl.x), y: clamp01(tl.y) },
    tr: { x: clamp01(tr.x), y: clamp01(tr.y) },
    br: { x: clamp01(br.x), y: clamp01(br.y) },
    bl: { x: clamp01(bl.x), y: clamp01(bl.y) },
  };
}

/**
 * Solves an 8x8 linear system (Gaussian elimination with partial pivoting)
 * to compute the exact projective Homography mapping dest rectangle -> source quad.
 */
function computeHomography(src: CropPoint[], dst: CropPoint[]): number[] | null {
  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const { x: dx, y: dy } = dst[i];
    const { x: sx, y: sy } = src[i];
    A.push([dx, dy, 1, 0, 0, 0, -dx * sx, -dy * sx]);
    b.push(sx);
    A.push([0, 0, 0, dx, dy, 1, -dx * sy, -dy * sy]);
    b.push(sy);
  }

  const n = 8;
  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxAbs = Math.abs(A[col][col]);
    for (let row = col + 1; row < n; row++) {
      const val = Math.abs(A[row][col]);
      if (val > maxAbs) {
        maxAbs = val;
        pivotRow = row;
      }
    }
    if (maxAbs < 1e-10) return null;

    if (pivotRow !== col) {
      [A[col], A[pivotRow]] = [A[pivotRow], A[col]];
      [b[col], b[pivotRow]] = [b[pivotRow], b[col]];
    }

    const pivot = A[col][col];
    for (let row = col + 1; row < n; row++) {
      const factor = A[row][col] / pivot;
      for (let k = col; k < n; k++) {
        A[row][k] -= factor * A[col][k];
      }
      b[row] -= factor * b[col];
    }
  }

  const h = new Array<number>(8).fill(0);
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row];
    for (let k = row + 1; k < n; k++) {
      sum -= A[row][k] * h[k];
    }
    h[row] = sum / A[row][row];
  }
  return h;
}

/**
 * Pure HTML5 Canvas perspective warp (inverse Homography with bilinear interpolation).
 */
function warpPerspectiveToCanvas(
  srcCanvas: HTMLCanvasElement,
  quad: CropQuad,
  maxDim: number
): HTMLCanvasElement {
  const srcW = srcCanvas.width;
  const srcH = srcCanvas.height;

  const tl = { x: quad.tl.x * srcW, y: quad.tl.y * srcH };
  const tr = { x: quad.tr.x * srcW, y: quad.tr.y * srcH };
  const br = { x: quad.br.x * srcW, y: quad.br.y * srcH };
  const bl = { x: quad.bl.x * srcW, y: quad.bl.y * srcH };

  // Output dimensions from maximum opposite edge lengths so document never stretches or clips
  const topW = Math.hypot(tr.x - tl.x, tr.y - tl.y);
  const botW = Math.hypot(br.x - bl.x, br.y - bl.y);
  const leftH = Math.hypot(bl.x - tl.x, bl.y - tl.y);
  const rightH = Math.hypot(br.x - tr.x, br.y - tr.y);

  let outW = Math.max(40, Math.round(Math.max(topW, botW)));
  let outH = Math.max(40, Math.round(Math.max(leftH, rightH)));

  if (Math.max(outW, outH) > maxDim) {
    const s = maxDim / Math.max(outW, outH);
    outW = Math.max(40, Math.round(outW * s));
    outH = Math.max(40, Math.round(outH * s));
  }

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const oCtx = outCanvas.getContext('2d');
  const sCtx = srcCanvas.getContext('2d');
  if (!oCtx || !sCtx) return outCanvas;

  const dstPts: CropPoint[] = [
    { x: 0, y: 0 },
    { x: outW - 1, y: 0 },
    { x: outW - 1, y: outH - 1 },
    { x: 0, y: outH - 1 },
  ];
  const h = computeHomography([tl, tr, br, bl], dstPts);
  if (!h) {
    oCtx.drawImage(srcCanvas, 0, 0, outW, outH);
    return outCanvas;
  }

  const srcImg = sCtx.getImageData(0, 0, srcW, srcH);
  const sData = srcImg.data;
  const outImg = oCtx.createImageData(outW, outH);
  const dData = outImg.data;

  const h0 = h[0], h1 = h[1], h2 = h[2];
  const h3 = h[3], h4 = h[4], h5 = h[5];
  const h6 = h[6], h7 = h[7];
  const maxX = srcW - 1;
  const maxY = srcH - 1;

  for (let y = 0; y < outH; y++) {
    const rowBaseX = h1 * y + h2;
    const rowBaseY = h4 * y + h5;
    const rowBaseW = h7 * y + 1;
    let dstIdx = y * outW * 4;

    for (let x = 0; x < outW; x++) {
      const denom = h6 * x + rowBaseW;
      let sx = (h0 * x + rowBaseX) / denom;
      let sy = (h3 * x + rowBaseY) / denom;

      if (sx < 0) sx = 0;
      else if (sx > maxX) sx = maxX;
      if (sy < 0) sy = 0;
      else if (sy > maxY) sy = maxY;

      const x0 = sx | 0;
      const y0 = sy | 0;
      const x1 = x0 < maxX ? x0 + 1 : maxX;
      const y1 = y0 < maxY ? y0 + 1 : maxY;
      const fx = sx - x0;
      const fy = sy - y0;
      const ifx = 1 - fx;
      const ify = 1 - fy;

      const w00 = ifx * ify;
      const w10 = fx * ify;
      const w01 = ifx * fy;
      const w11 = fx * fy;

      const i00 = (y0 * srcW + x0) * 4;
      const i10 = (y0 * srcW + x1) * 4;
      const i01 = (y1 * srcW + x0) * 4;
      const i11 = (y1 * srcW + x1) * 4;

      dData[dstIdx] =
        sData[i00] * w00 + sData[i10] * w10 + sData[i01] * w01 + sData[i11] * w11;
      dData[dstIdx + 1] =
        sData[i00 + 1] * w00 +
        sData[i10 + 1] * w10 +
        sData[i01 + 1] * w01 +
        sData[i11 + 1] * w11;
      dData[dstIdx + 2] =
        sData[i00 + 2] * w00 +
        sData[i10 + 2] * w10 +
        sData[i01 + 2] * w01 +
        sData[i11 + 2] * w11;
      dData[dstIdx + 3] = 255;
      dstIdx += 4;
    }
  }

  oCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}

/**
 * Andrew's Monotone Chain convex hull on pixel coordinates.
 */
function convexHull(points: CropPoint[]): CropPoint[] {
  if (points.length <= 3) return points;
  const pts = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const lower: CropPoint[] = [];
  for (let i = 0; i < pts.length; i++) {
    while (lower.length >= 2 && cross2D(lower[lower.length - 2], lower[lower.length - 1], pts[i]) <= 0) {
      lower.pop();
    }
    lower.push(pts[i]);
  }
  const upper: CropPoint[] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    while (upper.length >= 2 && cross2D(upper[upper.length - 2], upper[upper.length - 1], pts[i]) <= 0) {
      upper.pop();
    }
    upper.push(pts[i]);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

/**
 * Reduces a convex hull polygon to its 4 best corner points by iteratively removing
 * the vertex whose triangle area with its neighbors is smallest.
 */
function reduceHullToQuad(hull: CropPoint[]): CropPoint[] | null {
  if (hull.length < 4) return null;
  const poly = [...hull];
  while (poly.length > 4) {
    let minIdx = 0;
    let minArea = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const prev = poly[(i - 1 + poly.length) % poly.length];
      const curr = poly[i];
      const next = poly[(i + 1) % poly.length];
      const area = Math.abs(cross2D(prev, curr, next));
      if (area < minArea) {
        minArea = area;
        minIdx = i;
      }
    }
    poly.splice(minIdx, 1);
  }
  return poly;
}

function quadArea(q: CropQuad): number {
  const pts = [q.tl, q.tr, q.br, q.bl];
  return (
    0.5 *
    Math.abs(
      pts[0].x * pts[1].y -
        pts[1].x * pts[0].y +
        pts[1].x * pts[2].y -
        pts[2].x * pts[1].y +
        pts[2].x * pts[3].y -
        pts[3].x * pts[2].y +
        pts[3].x * pts[0].y -
        pts[0].x * pts[3].y
    )
  );
}

function extractLargestBlobQuad(
  mask: Uint8Array,
  w: number,
  h: number
): CropQuad | null {
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let bestCount = 0;
  let bestPoints: CropPoint[] = [];

  for (let i = 0; i < w * h; i++) {
    if (!mask[i] || visited[i]) continue;
    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    visited[i] = 1;
    let count = 0;
    const boundary: CropPoint[] = [];

    while (head < tail) {
      const idx = queue[head++];
      count++;
      const x = idx % w;
      const y = (idx / w) | 0;

      let isBoundary = x === 0 || y === 0 || x === w - 1 || y === h - 1;
      const neighbors = [idx - 1, idx + 1, idx - w, idx + w];
      const valid = [x > 0, x < w - 1, y > 0, y < h - 1];

      for (let k = 0; k < 4; k++) {
        if (!valid[k]) continue;
        const ni = neighbors[k];
        if (!mask[ni]) {
          isBoundary = true;
        } else if (!visited[ni]) {
          visited[ni] = 1;
          queue[tail++] = ni;
        }
      }

      if (isBoundary) {
        boundary.push({ x: x / (w - 1), y: y / (h - 1) });
      }
    }

    if (count > bestCount && boundary.length >= 8) {
      bestCount = count;
      bestPoints = boundary;
    }
  }

  const ratio = bestCount / (w * h);
  if (ratio < 0.12 || ratio > 0.985 || bestPoints.length < 8) return null;

  const hull = convexHull(bestPoints);
  const quadPts = reduceHullToQuad(hull);
  if (!quadPts) return null;

  const quad = orderQuadPoints(quadPts);
  const area = quadArea(quad);
  if (area < 0.14 || area > 0.97 || !isStrictlyConvexQuad(quad)) return null;
  return quad;
}

/**
 * Lightweight pure HTML5 Canvas Auto-Detect document corners.
 * Runs in ~10-25ms on mobile using border color contrast + flood-fill + Sobel edge barrier
 * with brightness threshold fallback, followed by convex-hull 4-corner simplification.
 */
async function detectDocumentCorners(previewUrl: string): Promise<CropQuad> {
  const fallback = rectToQuad(0.05, 0.05, 0.9, 0.9);
  try {
    const img = await loadImage(previewUrl);
    const MAX_DETECT = 220;
    const scale = Math.min(1, MAX_DETECT / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const w = Math.max(32, Math.round((img.naturalWidth || 200) * scale));
    const h = Math.max(32, Math.round((img.naturalHeight || 200) * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return fallback;

    ctx.drawImage(img, 0, 0, w, h);
    const raw = ctx.getImageData(0, 0, w, h).data;
    const n = w * h;

    // Grayscale luminance
    const gray = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const p = i * 4;
      gray[i] = 0.299 * raw[p] + 0.587 * raw[p + 1] + 0.114 * raw[p + 2];
    }

    // 3x3 box blur for noise suppression
    const smooth = new Float32Array(n);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0;
        let cnt = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const ny = y + dy;
          if (ny < 0 || ny >= h) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx;
            if (nx < 0 || nx >= w) continue;
            sum += gray[ny * w + nx];
            cnt++;
          }
        }
        smooth[y * w + x] = sum / cnt;
      }
    }

    // Sobel edge gradient magnitude
    const grad = new Float32Array(n);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const tl = smooth[(y - 1) * w + (x - 1)];
        const tc = smooth[(y - 1) * w + x];
        const tr = smooth[(y - 1) * w + (x + 1)];
        const ml = smooth[y * w + (x - 1)];
        const mr = smooth[y * w + (x + 1)];
        const bl = smooth[(y + 1) * w + (x - 1)];
        const bc = smooth[(y + 1) * w + x];
        const br = smooth[(y + 1) * w + (x + 1)];
        const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        grad[y * w + x] = Math.hypot(gx, gy);
      }
    }

    // Estimate background color from outer border strip (median per channel)
    const rs: number[] = [];
    const gs: number[] = [];
    const bs: number[] = [];
    const bThick = Math.max(2, Math.round(Math.min(w, h) * 0.025));
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (x < bThick || x >= w - bThick || y < bThick || y >= h - bThick) {
          const p = (y * w + x) * 4;
          rs.push(raw[p]);
          gs.push(raw[p + 1]);
          bs.push(raw[p + 2]);
        }
      }
    }
    rs.sort((a, b) => a - b);
    gs.sort((a, b) => a - b);
    bs.sort((a, b) => a - b);
    const mid = (rs.length / 2) | 0;
    const bgR = rs[mid] ?? 0;
    const bgG = gs[mid] ?? 0;
    const bgB = bs[mid] ?? 0;

    // Color distance from border background
    const dist = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const p = i * 4;
      dist[i] = Math.hypot(raw[p] - bgR, raw[p + 1] - bgG, raw[p + 2] - bgB);
    }

    // Strategy 1: Flood-fill background inward from borders (stopped by document color change or strong edge)
    const bgVisited = new Uint8Array(n);
    const queue = new Int32Array(n);
    let head = 0;
    let tail = 0;

    const trySeed = (idx: number) => {
      if (!bgVisited[idx] && dist[idx] < 48 && grad[idx] < 65) {
        bgVisited[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < w; x++) {
      trySeed(x);
      trySeed((h - 1) * w + x);
    }
    for (let y = 0; y < h; y++) {
      trySeed(y * w);
      trySeed(y * w + (w - 1));
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx / w) | 0;
      const currP = idx * 4;

      const tryNeighbor = (ni: number) => {
        if (bgVisited[ni]) return;
        const np = ni * 4;
        const stepDiff = Math.hypot(
          raw[np] - raw[currP],
          raw[np + 1] - raw[currP + 1],
          raw[np + 2] - raw[currP + 2]
        );
        if (grad[ni] < 58 && (dist[ni] < 52 || (dist[ni] < 78 && stepDiff < 16))) {
          bgVisited[ni] = 1;
          queue[tail++] = ni;
        }
      };

      if (x > 0) tryNeighbor(idx - 1);
      if (x < w - 1) tryNeighbor(idx + 1);
      if (y > 0) tryNeighbor(idx - w);
      if (y < h - 1) tryNeighbor(idx + w);
    }

    const fgMask = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      fgMask[i] = bgVisited[i] ? 0 : 1;
    }

    const quadFromFlood = extractLargestBlobQuad(fgMask, w, h);
    if (quadFromFlood) return quadFromFlood;

    // Strategy 2: Adaptive brightness + border color distance threshold (fallback for textured desks/low edges)
    const lumSorted = Array.from(smooth).sort((a, b) => a - b);
    const bgLum = 0.299 * bgR + 0.587 * bgG + 0.114 * bgB;
    const p65 = lumSorted[(n * 0.65) | 0];
    const brightMask = new Uint8Array(n);

    if (p65 - bgLum > 18) {
      const lumThresh = bgLum + (p65 - bgLum) * 0.48;
      for (let i = 0; i < n; i++) {
        brightMask[i] = smooth[i] >= lumThresh || dist[i] >= 60 ? 1 : 0;
      }
      const quadFromBright = extractLargestBlobQuad(brightMask, w, h);
      if (quadFromBright) return quadFromBright;
    }

    // Strategy 3: Strong edge bounding cluster fallback
    let minX = w, minY = h, maxX = 0, maxY = 0, edgeCount = 0;
    const gradSorted = Array.from(grad).sort((a, b) => a - b);
    const gThresh = Math.max(45, gradSorted[(n * 0.92) | 0]);
    const pad = Math.max(2, Math.round(Math.min(w, h) * 0.02));
    for (let y = pad; y < h - pad; y++) {
      for (let x = pad; x < w - pad; x++) {
        if (grad[y * w + x] >= gThresh) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          edgeCount++;
        }
      }
    }
    if (edgeCount > 20 && maxX - minX > w * 0.25 && maxY - minY > h * 0.25) {
      return orderQuadPoints([
        { x: minX / (w - 1), y: minY / (h - 1) },
        { x: maxX / (w - 1), y: minY / (h - 1) },
        { x: maxX / (w - 1), y: maxY / (h - 1) },
        { x: minX / (w - 1), y: maxY / (h - 1) },
      ]);
    }

    return fallback;
  } catch {
    return fallback;
  }
}

interface AlternativeSpec {
  id: AlternativeFocusId;
  route: PageRoute;
  path: string;
  appName: string;
  headline: string;
  subheadline: string;
  limitations: string;
  fastUtilityAdvantage: string;
}

export const SCANNER_ALTERNATIVES: AlternativeSpec[] = [
  {
    id: 'camscanner',
    route: 'altCamScanner',
    path: '/camscanner-alternative',
    appName: 'CamScanner',
    headline: 'Free CamScanner Alternative Online (No Watermark & No App)',
    subheadline:
      'Get CamScanner-style B&W Scan & Magic Color filters directly in your browser with zero watermarks and 100% Indian data privacy.',
    limitations: 'Adds "Scanned with CamScanner" watermark on free PDFs, requires account & app install.',
    fastUtilityAdvantage: 'Zero watermark, 100% browser-side processing, instant B&W & Magic Color PDF.',
  },
  {
    id: 'adobe-scan',
    route: 'altAdobeScan',
    path: '/adobe-scan-alternative',
    appName: 'Adobe Scan',
    headline: 'Free Adobe Scan Alternative (No Sign-In & No Cloud Upload)',
    subheadline:
      'Scan Aadhar, PAN, and Marksheets to crisp A4 PDF without creating an Adobe account or uploading sensitive IDs to cloud servers.',
    limitations: 'Forces Adobe login and uploads scanned documents to Adobe Document Cloud.',
    fastUtilityAdvantage: 'No login required; your documents never leave your mobile or PC memory.',
  },
  {
    id: 'microsoft-lens',
    route: 'altMsLens',
    path: '/microsoft-lens-alternative',
    appName: 'Microsoft Lens',
    headline: 'Fast Microsoft Lens Alternative in Browser (Zero Storage Needed)',
    subheadline:
      'Lightweight HTML5 Canvas scanner that works smoothly on any Android, iPhone, or desktop browser without a 100MB+ app download.',
    limitations: 'Requires mobile app installation and OneDrive integration for multi-page workflows.',
    fastUtilityAdvantage: 'Opens in 1 second in Chrome/Safari with multi-page PDF & JPG export.',
  },
  {
    id: 'kaagaz',
    route: 'altKaagaz',
    path: '/kaagaz-scanner-alternative',
    appName: 'Kaagaz Scanner',
    headline: 'Free Kaagaz Scanner Alternative (Unlimited Pages & No Ads Paywall)',
    subheadline:
      'Combine unlimited notes, bills, and government certificates into A4 PDFs with custom margins, brightness, and contrast controls.',
    limitations: 'Free version pushes frequent upgrade prompts and app storage overhead.',
    fastUtilityAdvantage: 'Unlimited free multi-page A4 PDF scans on mobile & desktop browsers.',
  },
  {
    id: 'tapscanner',
    route: 'altTapScanner',
    path: '/tapscanner-alternative',
    appName: 'TapScanner',
    headline: 'TapScanner Alternative Online (No Daily Limit & Clean A4 Export)',
    subheadline:
      'Crop, rotate, apply crisp B&W filters, and export print-ready A4 PDFs or individual JPG/PNG pages with zero daily scan caps.',
    limitations: 'Restricts high-quality PDF export and batch features behind weekly subscriptions.',
    fastUtilityAdvantage: '100% free high-resolution PDF, JPG & PNG downloads with zero daily limits.',
  },
];

const SCANNER_FAQS = [
  {
    q: 'Can I scan Aadhar Card, PAN Card, and 10th/12th Marksheets safely here?',
    a: 'Yes, 100% safe. This Document Scanner runs purely inside your browser using HTML5 Canvas and jsPDF. Your Aadhar, PAN, or marksheet photos are never uploaded to any server and never leave your device.',
  },
  {
    q: 'Which filter is best for Aadhar Card, Bank KYC, or Marksheet printing?',
    a: 'Use the "B&W Scan" filter for crisp black-and-white text documents, handwritten notes, and laser printouts. Use "Magic Color" for colored certificates, marksheets, or stamps so colors stay sharp and shadows vanish.',
  },
  {
    q: 'Can I scan multiple pages directly from my mobile camera into one PDF?',
    a: 'Yes. Tap "Open Mobile Camera" to capture page 1, then tap "Add Page" to keep capturing pages 2, 3, and beyond. Reorder or delete any page before exporting your combined A4 PDF.',
  },
  {
    q: 'How is the PDF page size formatted and can I control the margins?',
    a: 'Every page is automatically fitted cleanly onto standard A4 sheets (210×297 mm) in your choice of Portrait or Landscape orientation, with Borderless (0mm), Small (5mm), or Standard (10mm) margins.',
  },
];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function renderPageCanvases(
  originalDataUrl: string,
  rotation: number,
  crop: CropQuad,
  filter: ScanFilterType,
  brightness: number,
  contrast: number
): Promise<{ processedDataUrl: string; rotatedPreviewUrl: string }> {
  const img = await loadImage(originalDataUrl);
  const srcW = img.naturalWidth || 1200;
  const srcH = img.naturalHeight || 1600;

  // Cap intermediate rotated canvas for snappy mobile performance while keeping crisp A4 quality
  const MAX_DIM = 1650;
  const scale = Math.min(1, MAX_DIM / Math.max(srcW, srcH));
  const scaledW = Math.max(1, Math.round(srcW * scale));
  const scaledH = Math.max(1, Math.round(srcH * scale));

  const isRotated90 = rotation % 180 !== 0;
  const rotW = isRotated90 ? scaledH : scaledW;
  const rotH = isRotated90 ? scaledW : scaledH;

  const rotCanvas = document.createElement('canvas');
  rotCanvas.width = rotW;
  rotCanvas.height = rotH;
  const rCtx = rotCanvas.getContext('2d');
  if (!rCtx) {
    return { processedDataUrl: originalDataUrl, rotatedPreviewUrl: originalDataUrl };
  }

  rCtx.save();
  rCtx.translate(rotW / 2, rotH / 2);
  rCtx.rotate((rotation * Math.PI) / 180);
  rCtx.drawImage(img, -scaledW / 2, -scaledH / 2, scaledW, scaledH);
  rCtx.restore();

  const rotatedPreviewUrl = rotCanvas.toDataURL('image/jpeg', 0.85);

  // Extract & auto-straighten quadrilateral via lightweight Homography perspective transform
  let outCanvas: HTMLCanvasElement;
  if (isAxisAlignedQuad(crop)) {
    const sx = Math.max(0, Math.round(Math.min(crop.tl.x, crop.bl.x) * rotW));
    const sy = Math.max(0, Math.round(Math.min(crop.tl.y, crop.tr.y) * rotH));
    const ex = Math.min(rotW, Math.round(Math.max(crop.tr.x, crop.br.x) * rotW));
    const ey = Math.min(rotH, Math.round(Math.max(crop.bl.y, crop.br.y) * rotH));
    const sw = Math.max(20, ex - sx);
    const sh = Math.max(20, ey - sy);

    outCanvas = document.createElement('canvas');
    outCanvas.width = sw;
    outCanvas.height = sh;
    const oCtxInit = outCanvas.getContext('2d');
    if (!oCtxInit) {
      return { processedDataUrl: rotatedPreviewUrl, rotatedPreviewUrl };
    }
    oCtxInit.drawImage(rotCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
  } else {
    outCanvas = warpPerspectiveToCanvas(rotCanvas, crop, MAX_DIM);
  }

  const sw = outCanvas.width;
  const sh = outCanvas.height;
  const oCtx = outCanvas.getContext('2d');
  if (!oCtx) {
    return { processedDataUrl: rotatedPreviewUrl, rotatedPreviewUrl };
  }

  // Apply pixel-level lightweight HTML5 Canvas filters + brightness/contrast
  const needsPixelProcessing = filter !== 'original' || brightness !== 0 || contrast !== 0;
  if (needsPixelProcessing) {
    const imgData = oCtx.getImageData(0, 0, sw, sh);
    const data = imgData.data;

    // Sample average luminance for smart CamScanner-style B&W threshold
    let lumSum = 0;
    let sampleCount = 0;
    if (filter === 'bw' || filter === 'magic') {
      const step = Math.max(4, Math.floor(data.length / (4 * 4000)) * 4);
      for (let i = 0; i < data.length; i += step) {
        lumSum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        sampleCount++;
      }
    }
    const avgLum = sampleCount > 0 ? lumSum / sampleCount : 140;

    // User adjustments
    const bOffset = brightness * 2.2;
    const cFactor = Math.pow((contrast + 100) / 100, 2);

    for (let i = 0; i < data.length; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];

      if (filter === 'magic') {
        // Stretch highlights to crisp paper white & boost ink saturation
        const whiteFloor = Math.min(235, Math.max(175, avgLum + 48));
        const blackCeil = Math.max(12, Math.min(55, avgLum * 0.28));
        const span = Math.max(40, whiteFloor - blackCeil);

        r = ((r - blackCeil) / span) * 255;
        g = ((g - blackCeil) / span) * 255;
        b = ((b - blackCeil) / span) * 255;

        // Subtle saturation boost for stamps/seals/color documents
        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
        r = gray + (r - gray) * 1.22;
        g = gray + (g - gray) * 1.22;
        b = gray + (b - gray) * 1.22;
      } else if (filter === 'bw') {
        // High-contrast CamScanner-style crisp B&W scan
        let lum = 0.299 * r + 0.587 * g + 0.114 * b;
        // Apply user contrast & brightness before soft threshold
        lum = (lum - 128) * cFactor + 128 + bOffset;

        const threshold = Math.min(185, Math.max(95, avgLum * 0.88));
        const softBand = 38;
        if (lum >= threshold + softBand) {
          lum = 255;
        } else if (lum <= threshold - softBand) {
          lum = Math.max(10, lum * 0.35);
        } else {
          // Smooth S-curve transition preserves anti-aliased thin text
          const t = (lum - (threshold - softBand)) / (softBand * 2);
          const smooth = t * t * (3 - 2 * t);
          lum = 18 + smooth * 237;
        }
        r = g = b = lum;
      }

      if (filter !== 'bw') {
        r = (r - 128) * cFactor + 128 + bOffset;
        g = (g - 128) * cFactor + 128 + bOffset;
        b = (b - 128) * cFactor + 128 + bOffset;
      }

      data[i] = r < 0 ? 0 : r > 255 ? 255 : r;
      data[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
      data[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
    }

    oCtx.putImageData(imgData, 0, 0);
  }

  const processedDataUrl = outCanvas.toDataURL('image/jpeg', 0.9);
  return { processedDataUrl, rotatedPreviewUrl };
}

interface DocumentScannerToPdfProps {
  onBack: () => void;
  onNavigate?: (page: PageRoute) => void;
  alternativeFocus?: AlternativeFocusId | null;
}

export default function DocumentScannerToPdf({
  onBack,
  onNavigate,
  alternativeFocus = null,
}: DocumentScannerToPdfProps) {
  const [pages, setPages] = useState<ScannedPage[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isCropMode, setIsCropMode] = useState<boolean>(false);
  const [draftCrop, setDraftCrop] = useState<CropQuad>(() =>
    rectToQuad(0.04, 0.04, 0.92, 0.92)
  );
  const [isAutoDetecting, setIsAutoDetecting] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);

  // Export settings
  const [fileName, setFileName] = useState<string>('viralclipai-scan.pdf');
  const [orientation, setOrientation] = useState<'p' | 'l'>('p');
  const [marginMm, setMarginMm] = useState<0 | 5 | 10>(5);

  // FAQ accordion
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cropContainerRef = useRef<HTMLDivElement>(null);
  const draggingHandleRef = useRef<CropHandleId | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    crop: CropQuad;
  } | null>(null);

  const activeAlt = alternativeFocus
    ? SCANNER_ALTERNATIVES.find((a) => a.id === alternativeFocus) || null
    : null;

  const activePage = pages[activeIndex] || null;
  const scannerBlogs = ALL_TOOL_BLOGS.docScanner || [];

  useEffect(() => {
    const routeKey: PageRoute = activeAlt ? activeAlt.route : 'docScanner';
    applyPageSeoMeta(
      routeKey,
      null,
      SCANNER_FAQS.map((f) => ({ question: f.q, answer: f.a }))
    );
  }, [activeAlt]);

  const readAndProcessFile = async (file: File): Promise<ScannedPage> => {
    const originalDataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => resolve(ev.target?.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const img = await loadImage(originalDataUrl);
    const defaultCrop: CropQuad = cloneQuad(FULL_CROP_QUAD);
    const defaultFilter: ScanFilterType = 'magic';
    const { processedDataUrl, rotatedPreviewUrl } = await renderPageCanvases(
      originalDataUrl,
      0,
      defaultCrop,
      defaultFilter,
      0,
      0
    );

    return {
      id: `scan-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name || `scan-${Date.now()}.jpg`,
      originalDataUrl,
      naturalWidth: img.naturalWidth || 1200,
      naturalHeight: img.naturalHeight || 1600,
      rotation: 0,
      crop: defaultCrop,
      filter: defaultFilter,
      brightness: 0,
      contrast: 0,
      processedDataUrl,
      rotatedPreviewUrl,
    };
  };

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsProcessing(true);
    try {
      const newPages: ScannedPage[] = [];
      for (const file of Array.from(files)) {
        if (file.type.startsWith('image/')) {
          try {
            const page = await readAndProcessFile(file);
            newPages.push(page);
          } catch {
            // Skip invalid image
          }
        }
      }
      if (newPages.length > 0) {
        setPages((prev) => {
          const next = [...prev, ...newPages];
          setActiveIndex(prev.length);
          return next;
        });
        setIsCropMode(false);
      }
    } finally {
      setIsProcessing(false);
      e.target.value = '';
    }
  };

  const updateActivePage = useCallback(
    async (
      updater: (p: ScannedPage) => {
        rotation: number;
        crop: CropQuad;
        filter: ScanFilterType;
        brightness: number;
        contrast: number;
      }
    ) => {
      const target = pages[activeIndex];
      if (!target) return;
      const nextParams = updater(target);
      setIsProcessing(true);
      try {
        const { processedDataUrl, rotatedPreviewUrl } = await renderPageCanvases(
          target.originalDataUrl,
          nextParams.rotation,
          nextParams.crop,
          nextParams.filter,
          nextParams.brightness,
          nextParams.contrast
        );
        setPages((prev) =>
          prev.map((item, idx) =>
            idx === activeIndex
              ? {
                  ...item,
                  ...nextParams,
                  processedDataUrl,
                  rotatedPreviewUrl,
                }
              : item
          )
        );
      } finally {
        setIsProcessing(false);
      }
    },
    [pages, activeIndex]
  );

  const handleRotate = (delta: number) => {
    if (!activePage) return;
    updateActivePage((p) => ({
      rotation: (p.rotation + delta + 360) % 360,
      crop: cloneQuad(FULL_CROP_QUAD),
      filter: p.filter,
      brightness: p.brightness,
      contrast: p.contrast,
    }));
    setDraftCrop(cloneQuad(FULL_CROP_QUAD));
  };

  const handleFilterChange = (filter: ScanFilterType) => {
    if (!activePage) return;
    updateActivePage((p) => ({
      rotation: p.rotation,
      crop: p.crop,
      filter,
      brightness: p.brightness,
      contrast: p.contrast,
    }));
  };

  const handleApplyFilterToAll = async () => {
    if (!activePage || pages.length < 2) return;
    setIsProcessing(true);
    try {
      const updated = await Promise.all(
        pages.map(async (p) => {
          const { processedDataUrl, rotatedPreviewUrl } = await renderPageCanvases(
            p.originalDataUrl,
            p.rotation,
            p.crop,
            activePage.filter,
            activePage.brightness,
            activePage.contrast
          );
          return {
            ...p,
            filter: activePage.filter,
            brightness: activePage.brightness,
            contrast: activePage.contrast,
            processedDataUrl,
            rotatedPreviewUrl,
          };
        })
      );
      setPages(updated);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAdjustSlider = (field: 'brightness' | 'contrast', val: number) => {
    if (!activePage) return;
    updateActivePage((p) => ({
      rotation: p.rotation,
      crop: p.crop,
      filter: p.filter,
      brightness: field === 'brightness' ? val : p.brightness,
      contrast: field === 'contrast' ? val : p.contrast,
    }));
  };

  const enterCropMode = () => {
    if (!activePage) return;
    setDraftCrop(
      isFullQuad(activePage.crop)
        ? rectToQuad(0.05, 0.05, 0.9, 0.9)
        : cloneQuad(activePage.crop)
    );
    setIsCropMode(true);
  };

  const applyDraftCrop = () => {
    if (!activePage) return;
    updateActivePage((p) => ({
      rotation: p.rotation,
      crop: cloneQuad(draftCrop),
      filter: p.filter,
      brightness: p.brightness,
      contrast: p.contrast,
    }));
    setIsCropMode(false);
  };

  const resetCropToFull = () => {
    const full = cloneQuad(FULL_CROP_QUAD);
    setDraftCrop(full);
    updateActivePage((p) => ({
      rotation: p.rotation,
      crop: full,
      filter: p.filter,
      brightness: p.brightness,
      contrast: p.contrast,
    }));
    setIsCropMode(false);
  };

  const applyCropPreset = (preset: 'full' | 'a4' | 'id') => {
    if (preset === 'full') {
      setDraftCrop(cloneQuad(FULL_CROP_QUAD));
      return;
    }
    if (preset === 'a4') {
      setDraftCrop(rectToQuad(0.08, 0.05, 0.84, 0.9));
      return;
    }
    setDraftCrop(rectToQuad(0.1, 0.22, 0.8, 0.56));
  };

  const handleAutoDetectEdges = async () => {
    if (!activePage || isAutoDetecting) return;
    setIsAutoDetecting(true);
    try {
      const detected = await detectDocumentCorners(activePage.rotatedPreviewUrl);
      setDraftCrop(detected);
    } finally {
      setIsAutoDetecting(false);
    }
  };

  // Interactive Pointer Drag for 8-Point Quadrilateral Handles (Mobile & Desktop)
  const onCropPointerDown = (e: React.PointerEvent, handle: CropHandleId) => {
    e.stopPropagation();
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    draggingHandleRef.current = handle;
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      crop: cloneQuad(draftCrop),
    };
  };

  const onCropPointerMove = (e: React.PointerEvent) => {
    const handle = draggingHandleRef.current;
    const start = dragStartRef.current;
    const box = cropContainerRef.current;
    if (!handle || !start || !box) return;
    e.preventDefault();

    const rect = box.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dx = (e.clientX - start.clientX) / rect.width;
    const dy = (e.clientY - start.clientY) / rect.height;
    const sc = start.crop;
    const next = cloneQuad(sc);

    if (handle === 'move') {
      const minX = Math.min(sc.tl.x, sc.tr.x, sc.br.x, sc.bl.x);
      const maxX = Math.max(sc.tl.x, sc.tr.x, sc.br.x, sc.bl.x);
      const minY = Math.min(sc.tl.y, sc.tr.y, sc.br.y, sc.bl.y);
      const maxY = Math.max(sc.tl.y, sc.tr.y, sc.br.y, sc.bl.y);
      const sdx = Math.max(-minX, Math.min(1 - maxX, dx));
      const sdy = Math.max(-minY, Math.min(1 - maxY, dy));
      next.tl = { x: sc.tl.x + sdx, y: sc.tl.y + sdy };
      next.tr = { x: sc.tr.x + sdx, y: sc.tr.y + sdy };
      next.br = { x: sc.br.x + sdx, y: sc.br.y + sdy };
      next.bl = { x: sc.bl.x + sdx, y: sc.bl.y + sdy };
      setDraftCrop(next);
      return;
    }

    if (handle === 'tl' || handle === 'tr' || handle === 'br' || handle === 'bl') {
      next[handle] = {
        x: clamp01(sc[handle].x + dx),
        y: clamp01(sc[handle].y + dy),
      };
      if (isStrictlyConvexQuad(next)) {
        setDraftCrop(next);
      }
      return;
    }

    // 4 Edge Midpoint Handles: shift both corners of that edge together inward/outward
    if (handle === 'top') {
      const minSdy = Math.max(-sc.tl.y, -sc.tr.y);
      const maxSdy = Math.min(sc.bl.y - sc.tl.y - 0.08, sc.br.y - sc.tr.y - 0.08);
      if (minSdy <= maxSdy) {
        const sdy = Math.max(minSdy, Math.min(maxSdy, dy));
        next.tl.y = sc.tl.y + sdy;
        next.tr.y = sc.tr.y + sdy;
        if (isStrictlyConvexQuad(next)) setDraftCrop(next);
      }
    } else if (handle === 'bottom') {
      const minSdy = Math.max(sc.tl.y - sc.bl.y + 0.08, sc.tr.y - sc.br.y + 0.08);
      const maxSdy = Math.min(1 - sc.bl.y, 1 - sc.br.y);
      if (minSdy <= maxSdy) {
        const sdy = Math.max(minSdy, Math.min(maxSdy, dy));
        next.bl.y = sc.bl.y + sdy;
        next.br.y = sc.br.y + sdy;
        if (isStrictlyConvexQuad(next)) setDraftCrop(next);
      }
    } else if (handle === 'left') {
      const minSdx = Math.max(-sc.tl.x, -sc.bl.x);
      const maxSdx = Math.min(sc.tr.x - sc.tl.x - 0.08, sc.br.x - sc.bl.x - 0.08);
      if (minSdx <= maxSdx) {
        const sdx = Math.max(minSdx, Math.min(maxSdx, dx));
        next.tl.x = sc.tl.x + sdx;
        next.bl.x = sc.bl.x + sdx;
        if (isStrictlyConvexQuad(next)) setDraftCrop(next);
      }
    } else if (handle === 'right') {
      const minSdx = Math.max(sc.tl.x - sc.tr.x + 0.08, sc.bl.x - sc.br.x + 0.08);
      const maxSdx = Math.min(1 - sc.tr.x, 1 - sc.br.x);
      if (minSdx <= maxSdx) {
        const sdx = Math.max(minSdx, Math.min(maxSdx, dx));
        next.tr.x = sc.tr.x + sdx;
        next.br.x = sc.br.x + sdx;
        if (isStrictlyConvexQuad(next)) setDraftCrop(next);
      }
    }
  };

  const onCropPointerUp = () => {
    draggingHandleRef.current = null;
    dragStartRef.current = null;
  };

  const movePageOrder = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= pages.length) return;
    setPages((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return copy;
    });
    if (activeIndex === index) setActiveIndex(target);
    else if (activeIndex === target) setActiveIndex(index);
  };

  const deletePage = (index: number) => {
    setPages((prev) => {
      const next = prev.filter((_, idx) => idx !== index);
      if (next.length === 0) {
        setActiveIndex(0);
        setIsCropMode(false);
      } else if (activeIndex >= next.length) {
        setActiveIndex(next.length - 1);
      }
      return next;
    });
  };

  const downloadSingleImage = async (format: 'jpeg' | 'png') => {
    if (!activePage) return;
    const baseName = fileName.replace(/\.pdf$/i, '').trim() || 'viralclipai-scan';
    const outName = `${baseName}-page-${activeIndex + 1}.${format === 'png' ? 'png' : 'jpg'}`;

    if (format === 'jpeg') {
      const a = document.createElement('a');
      a.href = activePage.processedDataUrl;
      a.download = outName;
      a.click();
      return;
    }

    // Convert processedDataUrl to PNG on canvas
    const img = await loadImage(activePage.processedDataUrl);
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0);
    const pngUrl = c.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = outName;
    a.click();
  };

  const handleDownloadPdf = async () => {
    if (pages.length === 0) return;
    setIsExportingPdf(true);
    try {
      const pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const usableW = pageW - marginMm * 2;
      const usableH = pageH - marginMm * 2;

      for (let i = 0; i < pages.length; i++) {
        if (i > 0) pdf.addPage();
        const page = pages[i];
        const img = await loadImage(page.processedDataUrl);
        const imgW = img.naturalWidth || 1200;
        const imgH = img.naturalHeight || 1600;
        const imgRatio = imgW / imgH;
        const boxRatio = usableW / usableH;

        let drawW = usableW;
        let drawH = usableH;
        if (imgRatio > boxRatio) {
          drawW = usableW;
          drawH = usableW / imgRatio;
        } else {
          drawH = usableH;
          drawW = usableH * imgRatio;
        }

        const x = marginMm + (usableW - drawW) / 2;
        const y = marginMm + (usableH - drawH) / 2;

        pdf.addImage(page.processedDataUrl, 'JPEG', x, y, drawW, drawH, undefined, 'FAST');
      }

      const cleanName = (fileName.trim() || 'viralclipai-scan').replace(/\.pdf$/i, '') + '.pdf';
      pdf.save(cleanName);
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900 pb-16">
      {/* Hidden File Inputs */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFilesSelected}
        className="hidden"
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFilesSelected}
        className="hidden"
      />

      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2.5 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:text-sky-900 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Tools</span>
            </button>
            <span className="text-slate-300">/</span>
            <span className="font-mono text-[11px] text-slate-500">
              viralclipai.in{activeAlt ? activeAlt.path : '/document-scanner-to-pdf'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Client-Side</span>
            </span>
            <WhatsAppShareButton size="sm" />
          </div>
        </div>
      </div>

      {/* Executive Navy Hero Masthead */}
      <header className="bg-gradient-to-b from-[#0B192C] via-[#102542] to-[#16325B] text-white border-b border-slate-800 py-3.5 sm:py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-1.5 sm:space-y-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <span className="px-2 py-0.5 rounded-md bg-orange-500/20 text-orange-300 border border-orange-500/30">
              100% Free · Zero Watermark
            </span>
            <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30">
              No Login · Browser Canvas
            </span>
          </div>
          <h1
            className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-snug"
            style={{ textWrap: 'balance' }}
          >
            {activeAlt
              ? activeAlt.headline
              : 'Document Scanner to PDF (Free Mobile & Desktop Browser Tool)'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-snug line-clamp-2 sm:line-clamp-none">
            {activeAlt
              ? activeAlt.subheadline
              : 'Mobile camera se Aadhar, PAN, Marksheets ya Notes scan karein, crop/rotate aur B&W ya Magic Color filter lagayein, aur bina kisi watermark ke crisp A4 PDF download karein.'}
          </p>
        </div>
      </header>

      {/* Main Tool Workspace */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 space-y-4 sm:space-y-6">
        {/* Privacy Notice Banner */}
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-emerald-900 min-w-0">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="truncate sm:whitespace-normal">
              100% Safe: Your documents never leave your device. Sabhi scans browser me process hote hain.
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-md border border-emerald-200 shrink-0">
            0 Uploads
          </span>
        </div>

        {/* Capture / Upload Bar (Fits Single Screen Above the Fold) */}
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-3 sm:p-5">
          <TrustBadge className="mb-2.5" />
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="w-full min-h-[46px] sm:min-h-[52px] py-2.5 px-3 sm:px-5 rounded-xl bg-orange-600 hover:bg-orange-500 active:scale-[0.99] text-white font-extrabold text-xs sm:text-base flex items-center justify-center gap-1.5 sm:gap-2.5 shadow-sm transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">Camera Scan</span>
            </button>

            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="w-full min-h-[46px] sm:min-h-[52px] py-2.5 px-3 sm:px-5 rounded-xl bg-[#0B192C] hover:bg-[#16325B] active:scale-[0.99] text-white font-extrabold text-xs sm:text-base flex items-center justify-center gap-1.5 sm:gap-2.5 shadow-sm transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-sky-400" />
              <span className="truncate">Upload Gallery</span>
            </button>
          </div>

          {/* Empty State Onboarding */}
          {pages.length === 0 && (
            <div className="mt-3 sm:mt-4 rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] p-4 sm:p-6 text-center space-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-xl bg-sky-100 text-sky-700 border border-sky-200 flex items-center justify-center">
                <ScanLine className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Abhi Koi Page Scan Nahi Hua Hai
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-600 max-w-md mx-auto leading-snug">
                Upar <strong className="text-orange-600">Camera Scan</strong> ya{' '}
                <strong className="text-slate-900">Upload Gallery</strong> par tap karke Aadhar, PAN, Marksheet, Bill ya Notes ki photo chunen (multi-image supported).
              </p>
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-[10px] sm:text-[11px] font-semibold text-slate-500">
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200">✓ Crop &amp; Rotate</span>
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200">✓ B&amp;W Filter</span>
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200">✓ Magic Color</span>
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200">✓ A4 PDF</span>
              </div>
            </div>
          )}

          {/* Active Editor Workspace when pages exist */}
          {activePage && (
            <div className="mt-3 sm:mt-5 space-y-3 sm:space-y-5">
              {/* Multi-Page Thumbnail Strip */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-2.5 sm:p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                    <Layers className="w-3.5 h-3.5 text-sky-600" />
                    <span>Pages ({pages.length})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-orange-50 text-orange-700 border border-orange-200 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Camera className="w-3 h-3" />
                      <span>+ Cam</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => galleryInputRef.current?.click()}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-50 text-sky-700 border border-sky-200 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>+ Add</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-stretch gap-2 overflow-x-auto pb-1">
                  {pages.map((p, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <div
                        key={p.id}
                        className={`shrink-0 w-20 sm:w-28 rounded-lg sm:rounded-xl border-2 p-1 sm:p-1.5 bg-white transition-all flex flex-col gap-1 ${
                          isSelected
                            ? 'border-sky-600 shadow-sm ring-2 ring-sky-500/20'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActiveIndex(idx);
                            setIsCropMode(false);
                          }}
                          className="relative w-full h-16 sm:h-28 rounded-md sm:rounded-lg overflow-hidden bg-slate-100 cursor-pointer"
                        >
                          <img
                            src={p.processedDataUrl}
                            alt={`Scanned Page ${idx + 1}`}
                            className="w-full h-full object-contain"
                          />
                          <span className="absolute top-0.5 left-0.5 px-1 py-0.5 rounded bg-[#0B192C]/85 text-white font-mono text-[9px] font-bold">
                            #{idx + 1}
                          </span>
                        </button>

                        {/* Page Reorder & Delete Controls */}
                        <div className="grid grid-cols-3 gap-0.5 sm:gap-1">
                          <button
                            type="button"
                            onClick={() => movePageOrder(idx, -1)}
                            disabled={idx === 0}
                            title="Move Left"
                            className="min-h-[26px] sm:min-h-[32px] rounded bg-slate-100 hover:bg-sky-100 disabled:opacity-35 text-slate-700 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => movePageOrder(idx, 1)}
                            disabled={idx === pages.length - 1}
                            title="Move Right"
                            className="min-h-[26px] sm:min-h-[32px] rounded bg-slate-100 hover:bg-sky-100 disabled:opacity-35 text-slate-700 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deletePage(idx)}
                            title="Delete Page"
                            className="min-h-[26px] sm:min-h-[32px] rounded bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Editor Grid: Live Canvas Preview + Editing/Export Controls */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-start">
                {/* LEFT: Live Document Preview / Interactive Crop Area */}
                <div className="lg:col-span-7 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Page {activeIndex + 1}/{pages.length} ·{' '}
                      {isCropMode ? 'Drag Corners to Crop' : 'Live Preview'}
                    </span>
                    {isProcessing && (
                      <span className="text-[11px] font-bold text-sky-700 animate-pulse">
                        Processing...
                      </span>
                    )}
                  </div>

                  <div className="rounded-xl bg-slate-900 border border-slate-700 p-2 sm:p-4 flex items-center justify-center min-h-[210px] sm:min-h-[380px]">
                    {isCropMode ? (
                      <div className="space-y-3 w-full flex flex-col items-center">
                        <div
                          ref={cropContainerRef}
                          className="relative inline-block max-w-full select-none"
                          style={{ touchAction: 'none' }}
                          onPointerMove={onCropPointerMove}
                          onPointerUp={onCropPointerUp}
                          onPointerCancel={onCropPointerUp}
                        >
                          <img
                            src={activePage.rotatedPreviewUrl}
                            alt="Crop preview"
                            draggable={false}
                            className="max-h-[420px] w-auto block rounded-sm pointer-events-none select-none"
                          />

                          {/* Real-Time Quadrilateral SVG Overlay, Dimmed Backdrop & Perspective Grid */}
                          {(() => {
                            const { tl, tr, br, bl } = draftCrop;
                            const lerp = (a: CropPoint, b: CropPoint, t: number) => ({
                              x: (a.x + (b.x - a.x) * t) * 100,
                              y: (a.y + (b.y - a.y) * t) * 100,
                            });
                            const p = (pt: CropPoint) => `${pt.x * 100},${pt.y * 100}`;
                            const maskPath = `M0,0 H100 V100 H0 Z M${p(tl)} L${p(tr)} L${p(br)} L${p(bl)} Z`;
                            const v1Top = lerp(tl, tr, 1 / 3);
                            const v1Bot = lerp(bl, br, 1 / 3);
                            const v2Top = lerp(tl, tr, 2 / 3);
                            const v2Bot = lerp(bl, br, 2 / 3);
                            const h1L = lerp(tl, bl, 1 / 3);
                            const h1R = lerp(tr, br, 1 / 3);
                            const h2L = lerp(tl, bl, 2 / 3);
                            const h2R = lerp(tr, br, 2 / 3);

                            return (
                              <svg
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                                className="absolute inset-0 w-full h-full pointer-events-none"
                              >
                                <path
                                  d={maskPath}
                                  fill="rgba(11, 25, 44, 0.62)"
                                  fillRule="evenodd"
                                />
                                {/* Perspective Rule-of-Thirds Grid */}
                                <line x1={v1Top.x} y1={v1Top.y} x2={v1Bot.x} y2={v1Bot.y} stroke="rgba(255,255,255,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                <line x1={v2Top.x} y1={v2Top.y} x2={v2Bot.x} y2={v2Bot.y} stroke="rgba(255,255,255,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                <line x1={h1L.x} y1={h1L.y} x2={h1R.x} y2={h1R.y} stroke="rgba(255,255,255,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                <line x1={h2L.x} y1={h2L.y} x2={h2R.x} y2={h2R.y} stroke="rgba(255,255,255,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                {/* Interactive Quadrilateral Interior & Crisp Border */}
                                <polygon
                                  points={`${p(tl)} ${p(tr)} ${p(br)} ${p(bl)}`}
                                  fill="rgba(56, 189, 248, 0.04)"
                                  stroke="#38bdf8"
                                  strokeWidth="2.2"
                                  vectorEffect="non-scaling-stroke"
                                  onPointerDown={(e) => onCropPointerDown(e, 'move')}
                                  style={{ pointerEvents: 'auto', cursor: 'move', touchAction: 'none' }}
                                />
                              </svg>
                            );
                          })()}

                          {/* 4 Independent Corner Handles (Thumb-Friendly 44px Hit Area) */}
                          {(
                            [
                              { id: 'tl' as const, label: 'Top Left Crop Handle', pt: draftCrop.tl, cursor: 'cursor-nwse-resize' },
                              { id: 'tr' as const, label: 'Top Right Crop Handle', pt: draftCrop.tr, cursor: 'cursor-nesw-resize' },
                              { id: 'br' as const, label: 'Bottom Right Crop Handle', pt: draftCrop.br, cursor: 'cursor-nwse-resize' },
                              { id: 'bl' as const, label: 'Bottom Left Crop Handle', pt: draftCrop.bl, cursor: 'cursor-nesw-resize' },
                            ] as const
                          ).map((h) => (
                            <button
                              key={h.id}
                              type="button"
                              aria-label={h.label}
                              onPointerDown={(e) => onCropPointerDown(e, h.id)}
                              style={{
                                left: `${h.pt.x * 100}%`,
                                top: `${h.pt.y * 100}%`,
                                touchAction: 'none',
                              }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-transparent border-0 p-0 z-20 ${h.cursor}`}
                            >
                              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-orange-500 border-2 border-white shadow-lg block pointer-events-none" />
                            </button>
                          ))}

                          {/* 4 Edge Midpoint Handles (Move Entire Edge Together, Thumb-Friendly 44px Hit Area) */}
                          {(
                            [
                              {
                                id: 'top' as const,
                                label: 'Top Edge Crop Handle',
                                x: (draftCrop.tl.x + draftCrop.tr.x) / 2,
                                y: (draftCrop.tl.y + draftCrop.tr.y) / 2,
                                barClass: 'w-8 h-2.5',
                                cursor: 'cursor-ns-resize',
                              },
                              {
                                id: 'bottom' as const,
                                label: 'Bottom Edge Crop Handle',
                                x: (draftCrop.bl.x + draftCrop.br.x) / 2,
                                y: (draftCrop.bl.y + draftCrop.br.y) / 2,
                                barClass: 'w-8 h-2.5',
                                cursor: 'cursor-ns-resize',
                              },
                              {
                                id: 'left' as const,
                                label: 'Left Edge Crop Handle',
                                x: (draftCrop.tl.x + draftCrop.bl.x) / 2,
                                y: (draftCrop.tl.y + draftCrop.bl.y) / 2,
                                barClass: 'w-2.5 h-8',
                                cursor: 'cursor-ew-resize',
                              },
                              {
                                id: 'right' as const,
                                label: 'Right Edge Crop Handle',
                                x: (draftCrop.tr.x + draftCrop.br.x) / 2,
                                y: (draftCrop.tr.y + draftCrop.br.y) / 2,
                                barClass: 'w-2.5 h-8',
                                cursor: 'cursor-ew-resize',
                              },
                            ] as const
                          ).map((edge) => (
                            <button
                              key={edge.id}
                              type="button"
                              aria-label={edge.label}
                              onPointerDown={(e) => onCropPointerDown(e, edge.id)}
                              style={{
                                left: `${edge.x * 100}%`,
                                top: `${edge.y * 100}%`,
                                touchAction: 'none',
                              }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-transparent border-0 p-0 z-10 ${edge.cursor}`}
                            >
                              <span
                                className={`${edge.barClass} rounded-full bg-sky-400 border-2 border-white shadow-md block pointer-events-none`}
                              />
                            </button>
                          ))}
                        </div>

                        {/* Crop Presets, Auto Detect & Apply */}
                        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={handleAutoDetectEdges}
                            disabled={isAutoDetecting}
                            className="px-3 py-2 rounded-lg bg-sky-700 hover:bg-sky-600 disabled:opacity-60 text-white text-xs font-bold border border-sky-500 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <ScanLine className="w-3.5 h-3.5" />
                            <span>{isAutoDetecting ? 'Detecting...' : 'Auto Detect'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => applyCropPreset('a4')}
                            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 cursor-pointer"
                          >
                            A4 Preset
                          </button>
                          <button
                            type="button"
                            onClick={() => applyCropPreset('id')}
                            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 cursor-pointer"
                          >
                            ID Card (Aadhar/PAN)
                          </button>
                          <button
                            type="button"
                            onClick={resetCropToFull}
                            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 cursor-pointer"
                          >
                            Reset Full
                          </button>
                          <button
                            type="button"
                            onClick={applyDraftCrop}
                            className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                            <span>Apply Crop</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={activePage.processedDataUrl}
                        alt={`Scanned document page ${activeIndex + 1}`}
                        className="max-h-[460px] w-auto object-contain rounded-sm shadow-lg"
                      />
                    )}
                  </div>

                  {/* Quick Geometry Toolbar (Crop & Rotate 90° L/R) */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      onClick={() => (isCropMode ? setIsCropMode(false) : enterCropMode())}
                      className={`min-h-[48px] py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                        isCropMode
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-white hover:bg-sky-50 text-slate-800 border-slate-300'
                      }`}
                    >
                      <Crop className="w-4 h-4 shrink-0" />
                      <span>{isCropMode ? 'Cancel Crop' : 'Crop Page'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRotate(-90)}
                      className="min-h-[48px] py-2.5 px-3 rounded-xl bg-white hover:bg-sky-50 text-slate-800 font-bold text-xs sm:text-sm border border-slate-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" />
                      <span>Rotate 90° L</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRotate(90)}
                      className="min-h-[48px] py-2.5 px-3 rounded-xl bg-white hover:bg-sky-50 text-slate-800 font-bold text-xs sm:text-sm border border-slate-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RotateCw className="w-4 h-4 shrink-0" />
                      <span>Rotate 90° R</span>
                    </button>
                  </div>
                </div>

                {/* RIGHT: Filters, Sliders & PDF / Image Export Controls */}
                <div className="lg:col-span-5 space-y-5">
                  {/* 1. 3 Document Filters */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-orange-600" />
                        <span>Document Scan Filters</span>
                      </span>
                      {pages.length > 1 && (
                        <button
                          type="button"
                          onClick={handleApplyFilterToAll}
                          className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer"
                        >
                          Apply to All Pages
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'original' as const, label: 'Original', desc: 'Natural' },
                        { id: 'magic' as const, label: 'Magic Color', desc: 'Sharp Color' },
                        { id: 'bw' as const, label: 'B&W Scan', desc: 'Crisp B&W' },
                      ].map((f) => {
                        const active = activePage.filter === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => handleFilterChange(f.id)}
                            className={`min-h-[54px] p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                              active
                                ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-sm'
                                : 'bg-white text-slate-800 border-slate-200 hover:border-sky-400'
                            }`}
                          >
                            <span className="block text-xs font-extrabold">{f.label}</span>
                            <span
                              className={`block text-[10px] mt-0.5 ${
                                active ? 'text-sky-300' : 'text-slate-500'
                              }`}
                            >
                              {f.desc}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Brightness & Contrast Sliders */}
                    <div className="pt-2 space-y-3 border-t border-slate-200">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                          <span className="inline-flex items-center gap-1.5">
                            <Sun className="w-3.5 h-3.5 text-amber-500" />
                            Brightness
                          </span>
                          <span className="font-mono text-sky-700">
                            {activePage.brightness > 0 ? `+${activePage.brightness}` : activePage.brightness}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={-50}
                          max={50}
                          step={5}
                          value={activePage.brightness}
                          onChange={(e) => handleAdjustSlider('brightness', Number(e.target.value))}
                          className="w-full accent-sky-600 cursor-pointer h-2"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                          <span className="inline-flex items-center gap-1.5">
                            <Contrast className="w-3.5 h-3.5 text-slate-700" />
                            Contrast
                          </span>
                          <span className="font-mono text-sky-700">
                            {activePage.contrast > 0 ? `+${activePage.contrast}` : activePage.contrast}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={-50}
                          max={50}
                          step={5}
                          value={activePage.contrast}
                          onChange={(e) => handleAdjustSlider('contrast', Number(e.target.value))}
                          className="w-full accent-sky-600 cursor-pointer h-2"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2. Export PDF & Image Settings */}
                  <div className="rounded-xl bg-white border border-slate-200 shadow-xs p-4 space-y-4">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      <SlidersHorizontal className="w-4 h-4 text-sky-600" />
                      <span>A4 PDF Export Settings</span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">
                        PDF File Name
                      </label>
                      <input
                        type="text"
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                        placeholder="viralclipai-scan.pdf"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 block">
                          Orientation
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => setOrientation('p')}
                            className={`min-h-[40px] rounded-lg text-xs font-bold border cursor-pointer ${
                              orientation === 'p'
                                ? 'bg-sky-600 text-white border-sky-600'
                                : 'bg-slate-50 text-slate-700 border-slate-300'
                            }`}
                          >
                            Portrait
                          </button>
                          <button
                            type="button"
                            onClick={() => setOrientation('l')}
                            className={`min-h-[40px] rounded-lg text-xs font-bold border cursor-pointer ${
                              orientation === 'l'
                                ? 'bg-sky-600 text-white border-sky-600'
                                : 'bg-slate-50 text-slate-700 border-slate-300'
                            }`}
                          >
                            Landscape
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 block">
                          A4 Page Margin
                        </label>
                        <div className="grid grid-cols-3 gap-1">
                          {[
                            { val: 0 as const, label: 'None' },
                            { val: 5 as const, label: '5mm' },
                            { val: 10 as const, label: '10mm' },
                          ].map((m) => (
                            <button
                              key={m.val}
                              type="button"
                              onClick={() => setMarginMm(m.val)}
                              className={`min-h-[40px] rounded-lg text-xs font-bold border cursor-pointer ${
                                marginMm === m.val
                                  ? 'bg-sky-600 text-white border-sky-600'
                                  : 'bg-slate-50 text-slate-700 border-slate-300'
                              }`}
                            >
                              {m.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Primary Thumb-Friendly Download PDF CTA */}
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      disabled={isExportingPdf || pages.length === 0}
                      className="w-full min-h-[54px] py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-md transition-colors cursor-pointer"
                    >
                      <FileText className="w-5 h-5 shrink-0" />
                      <span>
                        {isExportingPdf
                          ? 'Generating A4 PDF...'
                          : `Download PDF (${pages.length} ${pages.length === 1 ? 'Page' : 'Pages'})`}
                      </span>
                    </button>

                    {/* Individual Page JPG / PNG Export */}
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => downloadSingleImage('jpeg')}
                        className="min-h-[44px] py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-300 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Save Page JPG</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSingleImage('png')}
                        className="min-h-[44px] py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-300 cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Save Page PNG</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <AdSlot slotId="doc-scanner-mid" format="horizontal" />

        {/* ==================================================================== */}
        {/* SEO & ADSENSE-SAFE CONTENT AREA (BELOW TOOL)                         */}
        {/* ==================================================================== */}
        <section className="space-y-8">
          {/* 1. Clean 3-Step How to Use Guide */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                Simple 3-Step Guide
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Mobile ya Desktop Se Document Scan Karke PDF Kaise Banayein
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  step: '01',
                  title: 'Capture or Upload Photos',
                  desc: 'Mobile camera se seedha photo khinchein ya gallery se ek sath multiple Aadhar, PAN, Marksheet ya bill images upload karein.',
                },
                {
                  step: '02',
                  title: 'Crop, Rotate & Apply Filter',
                  desc: 'Corners drag karke extra background crop karein, 90° rotate karein aur "B&W Scan" ya "Magic Color" filter se text crystal-clear banayein.',
                },
                {
                  step: '03',
                  title: 'Export Crisp A4 PDF',
                  desc: 'Pages ko reorder karein, file name aur margin chunen aur bina kisi watermark ke high-quality A4 PDF ya JPG/PNG turant download karein.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2"
                >
                  <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded bg-sky-100 text-sky-800 inline-block">
                    Step {s.step}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Top 5 Alternatives Compared (CamScanner, Adobe Scan, MS Lens, Kaagaz, TapScanner) */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
                  5 Best Scanner App Alternatives
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Top 5 Document Scanner App Alternatives (No App &amp; 100% Private)
                </h2>
              </div>
              {activeAlt && (
                <a
                  href="/document-scanner-to-pdf"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('docScanner');
                  }}
                  className="text-xs font-bold text-sky-700 hover:underline"
                >
                  View Main Scanner Tool →
                </a>
              )}
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#0B192C] text-white">
                    <th className="px-4 py-3 font-bold">Alternative For</th>
                    <th className="px-4 py-3 font-bold">App Limitations</th>
                    <th className="px-4 py-3 font-bold">FastUtility Browser Advantage</th>
                    <th className="px-4 py-3 font-bold whitespace-nowrap">Dedicated Page</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {SCANNER_ALTERNATIVES.map((alt) => {
                    const isFocused = activeAlt?.id === alt.id;
                    return (
                      <tr
                        key={alt.id}
                        className={isFocused ? 'bg-sky-50/80' : 'hover:bg-slate-50'}
                      >
                        <td className="px-4 py-3 font-extrabold text-slate-900 whitespace-nowrap">
                          {alt.appName} Alternative
                        </td>
                        <td className="px-4 py-3 text-slate-600">{alt.limitations}</td>
                        <td className="px-4 py-3 text-emerald-800 font-medium">
                          {alt.fastUtilityAdvantage}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <a
                            href={alt.path}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate?.(alt.route);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-bold text-xs ${
                              isFocused
                                ? 'bg-sky-600 text-white'
                                : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200'
                            }`}
                          >
                            <span>Open</span>
                            <ArrowRight className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. 4-Item FAQ Section */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base sm:text-xl">
              <HelpCircle className="w-5 h-5 text-sky-600 shrink-0" />
              <h2>Frequently Asked Questions (Aadhar, PAN, Privacy &amp; PDF Size)</h2>
            </div>

            <div className="space-y-2.5">
              {SCANNER_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-4 text-left font-bold text-xs sm:text-sm text-slate-900 hover:text-sky-700 cursor-pointer"
                    >
                      <span className="pr-4">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-sky-600 shrink-0 transition-transform ${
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
          </div>

          {/* 4. 5 Dedicated Hinglish Blog Pages for Document Scanner */}
          {scannerBlogs.length > 0 && (
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-orange-600 shrink-0" />
                  <h2 className="text-base sm:text-xl font-extrabold text-slate-900">
                    Document Scanner ke Sabhi {scannerBlogs.length} Hinglish Guides
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  {PRIMARY_ORIGIN}/blog
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {scannerBlogs.map((blog, idx) => (
                  <a
                    key={blog.id}
                    href={`/blog/${blog.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToBlogPage(blog.slug);
                    }}
                    className="p-4 rounded-xl bg-[#F8FAFC] hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition-colors flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-orange-600">
                        Guide 0{idx + 1} · {blog.category}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-sky-700 leading-snug">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2">{blog.excerpt}</p>
                    </div>
                    <span className="text-xs font-bold text-sky-700 inline-flex items-center gap-1">
                      <span>Padhein</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
