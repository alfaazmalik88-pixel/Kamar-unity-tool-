import React, { useState, useEffect } from 'react';
import {
  Crop,
  Calendar,
  QrCode,
  Receipt,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  FileUser,
  Heart,
  BookImage,
  Lock,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Search,
  Check,
  Globe,
  Wrench,
  ExternalLink,
  Smartphone,
  Youtube,
  Timer,
  AlignLeft,
  Type,
  ArrowUpRight,
  Compass,
  Calculator,
  FileSpreadsheet,
  ScanLine,
  PenTool,
} from 'lucide-react';

// Core Functional Tools
import PhotoSignatureResizer from './components/tools/PhotoSignatureResizer';
import NameDateOnPhotoMaker from './components/tools/NameDateOnPhotoMaker';
import QrCodeGenerator from './components/tools/QrCodeGenerator';
import CashMemoReceiptMaker from './components/tools/CashMemoReceiptMaker';

// Common Components
import RazorpayModal from './components/common/RazorpayModal';
import BlogDirectory from './components/common/BlogDirectory';
import AdSlot from './components/common/AdSlot';
import HomeFaqSection from './components/common/HomeFaqSection';

// 5 Extended / Legacy Tools + Standalone Blog Post Page
import AgeCalculator from './pages/AgeCalculator';
import GstCalculator from './pages/GstCalculator';
import CvMaker from './pages/CvMaker';
import PhotoPdfMaker from './pages/PhotoPdfMaker';
import ShaadiBiodata from './pages/ShaadiBiodata';
import BlogPostPage from './pages/BlogPostPage';
import LegalPages from './pages/LegalPages';

// 5 Creator & Social Media Tools (100% Client-Side)
import ReelsSafeZoneChecker from './components/tools/creator/ReelsSafeZoneChecker';
import YoutubeThumbnailDownloader from './components/tools/creator/YoutubeThumbnailDownloader';
import ReelsScriptTimer from './components/tools/creator/ReelsScriptTimer';
import InstagramCaptionFormatter from './components/tools/creator/InstagramCaptionFormatter';
import StylishFontGenerator from './components/tools/creator/StylishFontGenerator';
import CorporateInvoiceTracker from './components/tools/CorporateInvoiceTracker';
import DocumentScannerToPdf from './pages/DocumentScannerToPdf';
import SignatureTransparentPng from './pages/SignatureTransparentPng';
import LandApp from './land-app/LandApp';
import {
  applyPageSeoMeta,
  PAGE_META_MAP,
  parseCurrentUrlRoute,
  syncBrowserUrl,
} from './utils/seoManager';
import { ALL_BLOG_LIST, ALL_TOOL_BLOGS, getBlogBySlug } from './data/toolBlogs';

export type PageRoute =
  | 'home'
  | 'resizer'
  | 'dop'
  | 'qr'
  | 'cashmemo'
  | 'age'
  | 'photopdf'
  | 'cv'
  | 'gst'
  | 'gstCalculator'
  | 'gstKhataBook'
  | 'corporateInvoice'
  | 'biodata'
  | 'reelsSafeZone'
  | 'ytThumbnail'
  | 'scriptTimer'
  | 'igCaption'
  | 'stylishFont'
  | 'landConverter'
  | 'khatauni'
  | 'landBlogs'
  | 'docScanner'
  | 'signaturePng'
  | 'altCamScanner'
  | 'altAdobeScan'
  | 'altMsLens'
  | 'altKaagaz'
  | 'altTapScanner'
  | 'blogs'
  | 'blogPost'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refundPolicy';

export type ToolCategoryGroup = 'all' | 'creator' | 'exam' | 'business' | 'personal' | 'land';

export interface ToolCardDef {
  id: Exclude<
    PageRoute,
    | 'home'
    | 'gstCalculator'
    | 'gstKhataBook'
    | 'landBlogs'
    | 'altCamScanner'
    | 'altAdobeScan'
    | 'altMsLens'
    | 'altKaagaz'
    | 'altTapScanner'
    | 'blogs'
    | 'blogPost'
    | 'about'
    | 'contact'
    | 'privacy'
    | 'terms'
    | 'refundPolicy'
  >;
  index: string;
  name: string;
  shortName: string;
  urlSlug: string;
  categoryGroup: Exclude<ToolCategoryGroup, 'all'>;
  categoryLabel: string;
  badge: string;
  priceTag: 'free' | 'freemium' | 'paid_19' | 'paid_49';
  specSummary: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  topBarColor: string;
  iconBoxStyle: string;
  btnStyle: string;
  accentText: string;
  tagline: string;
  features: string[];
}

export const ALL_10_TOOLS: ToolCardDef[] = [
  {
    id: 'resizer',
    index: '01',
    name: 'Photo & Signature Resizer',
    shortName: 'Photo & Sign Resizer',
    urlSlug: 'viralclipai.in/photo-signature-resizer',
    categoryGroup: 'exam',
    categoryLabel: 'Sarkari Exam Utility',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: '20–50KB Photo · 10–20KB Sign',
    icon: Crop,
    topBarColor: 'bg-sky-600',
    iconBoxStyle: 'bg-sky-50 text-sky-600 border-sky-200 group-hover:bg-sky-600 group-hover:text-white',
    btnStyle: 'bg-sky-600 hover:bg-sky-700 text-white',
    accentText: 'text-sky-700',
    tagline: 'Exact KB binary compressor for SSC, UPSC, IBPS, and State PSC exam portals.',
    features: ['3.5×4.5cm Passport Ratio', 'Signature 3:1 Strip Mode', 'B&W Paper Shadow Cleaner', 'Instant JPG Download'],
  },
  {
    id: 'dop',
    index: '02',
    name: 'Name & Date on Photo (DOP)',
    shortName: 'DOP Photo Maker',
    urlSlug: 'viralclipai.in/name-date-on-photo-dop',
    categoryGroup: 'exam',
    categoryLabel: 'Sarkari Exam Utility',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'Bottom 18% Strip · <50KB JPG',
    icon: Calendar,
    topBarColor: 'bg-orange-600',
    iconBoxStyle: 'bg-orange-50 text-orange-600 border-orange-200 group-hover:bg-orange-600 group-hover:text-white',
    btnStyle: 'bg-orange-600 hover:bg-orange-700 text-white',
    accentText: 'text-orange-700',
    tagline: 'Add candidate full name and Date of Photo (DD-MM-YYYY) on official white strip.',
    features: ['Auto-Uppercase Candidate Name', 'Bottom 18% Solid White Strip', 'Dynamic Font Auto-Scaling', 'Strictly Under 50KB Output'],
  },
  {
    id: 'age',
    index: '03',
    name: 'Age Calculator & Cutoffs',
    shortName: 'Age Cutoff Calculator',
    urlSlug: 'viralclipai.in/sarkari-age-calculator',
    categoryGroup: 'exam',
    categoryLabel: 'Sarkari Exam Utility',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'Exact Y-M-D · Cutoff Check',
    icon: Calendar,
    topBarColor: 'bg-teal-600',
    iconBoxStyle: 'bg-teal-50 text-teal-600 border-teal-200 group-hover:bg-teal-600 group-hover:text-white',
    btnStyle: 'bg-teal-600 hover:bg-teal-700 text-white',
    accentText: 'text-teal-700',
    tagline: 'Calculate exact years, months, and days on notification cutoff dates (1 Jan / 1 Aug).',
    features: ['OBC / SC / ST Relaxation Check', 'Crucial Cutoff Date Comparison', 'Next Birthday Countdown', 'Printable Verification Slip'],
  },
  {
    id: 'photopdf',
    index: '04',
    name: 'Photo Book PDF Maker',
    shortName: 'Photo to PDF Maker',
    urlSlug: 'viralclipai.in/photo-book-pdf-maker',
    categoryGroup: 'exam',
    categoryLabel: 'PDF Document Tool',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'Multi-Page A4 · 300 DPI',
    icon: BookImage,
    topBarColor: 'bg-red-600',
    iconBoxStyle: 'bg-red-50 text-red-600 border-red-200 group-hover:bg-red-600 group-hover:text-white',
    btnStyle: 'bg-red-600 hover:bg-red-700 text-white',
    accentText: 'text-red-700',
    tagline: 'Merge marksheets, certificates, and photographs into a single clean A4 PDF booklet.',
    features: ['Multi-Image A4 Compilation', 'Page Sequence Reordering', 'Custom Captions & Margins', 'Zero Watermark Export'],
  },
  {
    id: 'qr',
    index: '05',
    name: 'QR Code Generator (UPI & URL)',
    shortName: 'UPI & QR Generator',
    urlSlug: 'viralclipai.in/upi-qr-code-generator',
    categoryGroup: 'business',
    categoryLabel: 'Merchant & Retail',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'NPCI UPI URI · PNG & SVG',
    icon: QrCode,
    topBarColor: 'bg-emerald-600',
    iconBoxStyle: 'bg-emerald-50 text-emerald-600 border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white',
    btnStyle: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    accentText: 'text-emerald-700',
    tagline: 'Create no-expiry UPI payment QR standees for GPay, PhonePe, Paytm, and Website URLs.',
    features: ['Custom Fixed Amount UPI QR', 'High-Res PNG & Vector SVG', 'Custom Brand Foreground Color', '1-Click Copy to Clipboard'],
  },
  {
    id: 'cashmemo',
    index: '06',
    name: 'Cash Memo & Receipt Maker',
    shortName: 'Cash Memo Maker',
    urlSlug: 'viralclipai.in/cash-memo-receipt-maker',
    categoryGroup: 'business',
    categoryLabel: 'Merchant & Retail',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'A4 Sheet & 80mm Thermal POS',
    icon: Receipt,
    topBarColor: 'bg-amber-600',
    iconBoxStyle: 'bg-amber-50 text-amber-600 border-amber-200 group-hover:bg-amber-600 group-hover:text-white',
    btnStyle: 'bg-amber-600 hover:bg-amber-700 text-white',
    accentText: 'text-amber-700',
    tagline: 'Generate Non-GST retail bills and shop estimates with auto-total and discount math.',
    features: ['Itemized Qty × Rate Table', 'Automatic Rupees in Words', 'A4 & 80mm Thermal Receipt Mode', '1-Click WhatsApp Bill Summary'],
  },
  {
    id: 'gst',
    index: '07',
    name: 'GST Bill Maker & Tax Calculator',
    shortName: 'GST Bill Maker',
    urlSlug: 'viralclipai.in/gst-bill-maker',
    categoryGroup: 'business',
    categoryLabel: 'Tax & Accounting',
    badge: 'Free Calc · ₹19 Bill',
    priceTag: 'paid_19',
    specSummary: 'CGST / SGST / IGST · HSN',
    icon: Receipt,
    topBarColor: 'bg-blue-700',
    iconBoxStyle: 'bg-blue-50 text-blue-700 border-blue-200 group-hover:bg-blue-700 group-hover:text-white',
    btnStyle: 'bg-blue-700 hover:bg-blue-800 text-white',
    accentText: 'text-blue-700',
    tagline: 'Compute inclusive/exclusive GST across 5%–28% slabs and generate B2B/B2C tax bills.',
    features: ['Intra-State & Inter-State Split', 'Verified HSN Code Lookup', 'Digital Udhar Khata Ledger', 'Compliant A4 Tax Invoice PDF'],
  },
  {
    id: 'cv',
    index: '08',
    name: 'Professional CV & Resume Maker',
    shortName: 'ATS CV Maker',
    urlSlug: 'viralclipai.in/professional-cv-maker',
    categoryGroup: 'personal',
    categoryLabel: 'Career & Employment',
    badge: 'Free B&W · ₹19 Color',
    priceTag: 'freemium',
    specSummary: 'ATS Single/Multi-Page A4',
    icon: FileUser,
    topBarColor: 'bg-violet-600',
    iconBoxStyle: 'bg-violet-50 text-violet-600 border-violet-200 group-hover:bg-violet-600 group-hover:text-white',
    btnStyle: 'bg-violet-600 hover:bg-violet-700 text-white',
    accentText: 'text-violet-700',
    tagline: 'Build recruiter-approved resumes with free Black & White laser print and executive color themes.',
    features: ['Free Clean B&W Laser Format', '₹19 Executive Color Themes', 'ATS Parser Compatible Layout', 'Live Side-by-Side A4 Preview'],
  },
  {
    id: 'biodata',
    index: '09',
    name: 'Free Marriage Biodata Maker',
    shortName: 'Marriage Biodata',
    urlSlug: 'viralclipai.in/marriage-biodata-maker',
    categoryGroup: 'personal',
    categoryLabel: 'Matrimonial Profile',
    badge: '100% Free Basic + Royal',
    priceTag: 'freemium',
    specSummary: 'Hindu · Islamic · Modern A4',
    icon: Heart,
    topBarColor: 'bg-rose-600',
    iconBoxStyle: 'bg-rose-50 text-rose-600 border-rose-200 group-hover:bg-rose-600 group-hover:text-white',
    btnStyle: 'bg-rose-600 hover:bg-rose-700 text-white',
    accentText: 'text-rose-700',
    tagline: 'Craft traditional Hindu, Islamic, and modern matrimonial profiles with free basic format and royal ornate A4 borders.',
    features: ['100% Free Basic Format (No Watermark)', 'Shubh Ganesh & Bismillah Headers', 'Kundali, Gotra & Family Sections', 'High-Definition A4 PDF Export'],
  },
  {
    id: 'reelsSafeZone',
    index: '10',
    name: 'Reels & Shorts Safe-Zone Checker',
    shortName: 'Safe-Zone Checker',
    urlSlug: 'viralclipai.in/tools/reels-safe-zone-checker',
    categoryGroup: 'creator',
    categoryLabel: 'Creator & Social Media',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: '9:16 Overlay · Reels / Shorts / TikTok',
    icon: Smartphone,
    topBarColor: 'bg-pink-600',
    iconBoxStyle: 'bg-pink-50 text-pink-600 border-pink-200 group-hover:bg-pink-600 group-hover:text-white',
    btnStyle: 'bg-pink-600 hover:bg-pink-700 text-white',
    accentText: 'text-pink-700',
    tagline: 'Preview Instagram Reels, YouTube Shorts & TikTok red danger zones on HTML5 Canvas.',
    features: ['Image & Video Frame Upload', 'IG Reels / YT Shorts / TikTok', 'Green Safe Area Guide Border', 'Download 1080×1920 PNG'],
  },
  {
    id: 'ytThumbnail',
    index: '11',
    name: 'YouTube HD Thumbnail Downloader',
    shortName: 'YT Thumbnail Saver',
    urlSlug: 'viralclipai.in/tools/youtube-thumbnail-downloader',
    categoryGroup: 'creator',
    categoryLabel: 'Creator & Social Media',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: '1280×720 HD · SD · HQ + Shorts',
    icon: Youtube,
    topBarColor: 'bg-red-600',
    iconBoxStyle: 'bg-red-50 text-red-600 border-red-200 group-hover:bg-red-600 group-hover:text-white',
    btnStyle: 'bg-red-600 hover:bg-red-700 text-white',
    accentText: 'text-red-700',
    tagline: 'Extract and download Max Resolution HD thumbnails from any YouTube video or Shorts URL.',
    features: ['watch?v=, youtu.be & /shorts/', '1280×720 MaxRes HD Preview', 'Auto Fallback if MaxRes Missing', '1-Click JPG Download & Copy'],
  },
  {
    id: 'scriptTimer',
    index: '12',
    name: 'Reels & Shorts Script Timer',
    shortName: 'Script Timer',
    urlSlug: 'viralclipai.in/tools/reels-script-timer',
    categoryGroup: 'creator',
    categoryLabel: 'Creator & Social Media',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: '110/135/160 WPM · 30s/60s/90s',
    icon: Timer,
    topBarColor: 'bg-cyan-600',
    iconBoxStyle: 'bg-cyan-50 text-cyan-600 border-cyan-200 group-hover:bg-cyan-600 group-hover:text-white',
    btnStyle: 'bg-cyan-600 hover:bg-cyan-700 text-white',
    accentText: 'text-cyan-700',
    tagline: 'Calculate exact voiceover speaking duration for Hindi, Hinglish & English video scripts.',
    features: ['Live Word & Character Counter', 'Slow / Normal / Fast WPM Toggle', '30s, 60s & 90s Target Bars', '1-Click Copy Script & Timing'],
  },
  {
    id: 'igCaption',
    index: '13',
    name: 'Instagram Caption & Bio Formatter',
    shortName: 'IG Caption Formatter',
    urlSlug: 'viralclipai.in/tools/instagram-caption-formatter',
    categoryGroup: 'creator',
    categoryLabel: 'Creator & Social Media',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'Invisible Breaks · 2,200 / 150 Chars',
    icon: AlignLeft,
    topBarColor: 'bg-fuchsia-600',
    iconBoxStyle: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200 group-hover:bg-fuchsia-600 group-hover:text-white',
    btnStyle: 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white',
    accentText: 'text-fuchsia-700',
    tagline: 'Convert normal line breaks into Instagram-safe invisible spacers so paragraphs never collapse.',
    features: ['Invisible Line-Break Conversion', '2,200 Caption Character Counter', '150 Bio Character Limit Mode', '1-Click Copy Formatted Caption'],
  },
  {
    id: 'stylishFont',
    index: '14',
    name: 'Instagram & BGMI Stylish Font Generator',
    shortName: 'IG & BGMI Fonts',
    urlSlug: 'viralclipai.in/tools/stylish-font-bgmi-name-generator',
    categoryGroup: 'creator',
    categoryLabel: 'Creator & Social Media',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: '30 Unicode Fonts · IG & BGMI Styles',
    icon: Type,
    topBarColor: 'bg-indigo-600',
    iconBoxStyle: 'bg-indigo-50 text-indigo-600 border-indigo-200 group-hover:bg-indigo-600 group-hover:text-white',
    btnStyle: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    accentText: 'text-indigo-700',
    tagline: 'Generate 30 clean Unicode fonts with 1-tap Instagram Bio styles & BGMI Pro Name Frames.',
    features: ['30 Clean Unicode Fonts', '10 Instagram Bio Styles', '8 BGMI Pro Name Frames', 'Instant 1-Tap Copy on Every Font'],
  },
  {
    id: 'landConverter',
    index: '15',
    name: 'Indian Land & Plot Area Converter',
    shortName: 'Land Area Converter',
    urlSlug: 'viralclipai.in/land-area-converter',
    categoryGroup: 'land',
    categoryLabel: 'Land & Revenue',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'Bigha · Biswa · Katha · Gaj · Acre',
    icon: Compass,
    topBarColor: 'bg-emerald-700',
    iconBoxStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200 group-hover:bg-emerald-700 group-hover:text-white',
    btnStyle: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    accentText: 'text-emerald-700',
    tagline: 'Convert Bigha, Biswa, Katha, Guntha, Kanal, Marla, Cent, Gaj, Sq Ft, Acre & Hectare across 11 Indian states.',
    features: ['11 States Calibrated (UP/BR/RJ)', 'Pucca & Kaccha Bigha Support', 'All-Units Live Comparison', 'Instant WhatsApp Share'],
  },
  {
    id: 'khatauni',
    index: '16',
    name: 'Khatauni Calculator (Hectare & Hissa)',
    shortName: 'Khatauni Calculator',
    urlSlug: 'viralclipai.in/khatauni-calculator',
    categoryGroup: 'land',
    categoryLabel: 'Land & Revenue',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: '4-Decimal Ha · Hissa / Batwara',
    icon: Calculator,
    topBarColor: 'bg-teal-700',
    iconBoxStyle: 'bg-teal-50 text-teal-700 border-teal-200 group-hover:bg-teal-700 group-hover:text-white',
    btnStyle: 'bg-teal-700 hover:bg-teal-800 text-white',
    accentText: 'text-teal-700',
    tagline: 'Convert 4-decimal Khatauni Hectare Raqba into Bigha/Biswa/Gaj and calculate Hissa / Batwara shares.',
    features: ['4-Decimal Hectare Raqba', 'Hissa / Batwara Share Split', '5 Official Bhulekh Portals', '1-Click WhatsApp Summary'],
  },
  {
    id: 'corporateInvoice',
    index: '17',
    name: 'Corporate Invoice Generator & Work Tracker',
    shortName: 'Corporate Invoice',
    urlSlug: 'viralclipai.in/corporate-invoice-generator',
    categoryGroup: 'business',
    categoryLabel: 'Business & Billing',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'A4 Corporate · Work & Payment Tracker',
    icon: FileSpreadsheet,
    topBarColor: 'bg-slate-900',
    iconBoxStyle: 'bg-slate-100 text-slate-900 border-slate-300 group-hover:bg-slate-900 group-hover:text-white',
    btnStyle: 'bg-slate-900 hover:bg-slate-800 text-white',
    accentText: 'text-slate-800',
    tagline: 'Strict A4 corporate invoice for contractors, plumbers & electricians with saved company profile and payment tracker.',
    features: ['Auto-Saved Company Profile', 'Labour & Material Line Items', 'Payment History & Balance Due', 'A4 PDF Print & WhatsApp Summary'],
  },
  {
    id: 'docScanner',
    index: '18',
    name: 'Document Scanner to PDF',
    shortName: 'Document Scanner',
    urlSlug: 'viralclipai.in/document-scanner-to-pdf',
    categoryGroup: 'exam',
    categoryLabel: 'PDF Document Tool',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'Camera Scan · B&W & Magic Color · A4 PDF',
    icon: ScanLine,
    topBarColor: 'bg-sky-600',
    iconBoxStyle: 'bg-sky-50 text-sky-600 border-sky-200 group-hover:bg-sky-600 group-hover:text-white',
    btnStyle: 'bg-sky-600 hover:bg-sky-700 text-white',
    accentText: 'text-sky-700',
    tagline: '100% private CamScanner alternative in browser—scan Aadhar, PAN & notes with crop, B&W filter & A4 PDF export.',
    features: ['Mobile Camera & Multi-Page', 'Interactive Crop & 90° Rotate', 'Magic Color & B&W Scan Filters', 'A4 PDF + Individual JPG/PNG'],
  },
  {
    id: 'signaturePng',
    index: '19',
    name: 'Image to PNG Converter (Plain & Transparent)',
    shortName: 'Image to PNG',
    urlSlug: 'viralclipai.in/signature-transparent-png',
    categoryGroup: 'exam',
    categoryLabel: 'PDF Document Tool',
    badge: '100% Free',
    priceTag: 'free',
    specSummary: 'Plain PNG · Transparent PNG · Offline',
    icon: PenTool,
    topBarColor: 'bg-blue-600',
    iconBoxStyle: 'bg-blue-50 text-blue-600 border-blue-200 group-hover:bg-blue-600 group-hover:text-white',
    btnStyle: 'bg-blue-600 hover:bg-blue-700 text-white',
    accentText: 'text-blue-700',
    tagline: 'Convert JPG, JPEG & WebP images to Plain PNG (full quality) or Transparent PNG (remove white background) offline.',
    features: ['Plain PNG (Original Background)', 'Transparent PNG (White BG Remover)', 'Threshold & Color Options', '100% Offline Browser Canvas'],
  },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => {
    const parsed = parseCurrentUrlRoute();
    return parsed.page;
  });

  const [activeBlogSlug, setActiveBlogSlug] = useState<string>(() => {
    const parsed = parseCurrentUrlRoute();
    if (parsed.blogSlug) return parsed.blogSlug;
    return ALL_BLOG_LIST[0].slug;
  });

  const [selectedBlogToolFilter, setSelectedBlogToolFilter] = useState<any>('all');
  const [searchHomeQuery, setSearchHomeQuery] = useState('');
  const [activeHomeCategory, setActiveHomeCategory] = useState<ToolCategoryGroup>('all');

  // Razorpay Checkout Modal state
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);
  const [razorpayTier, setRazorpayTier] = useState<19 | 49>(19);
  const [razorpayTitle, setRazorpayTitle] = useState('Unlock Clean Watermark-Free Export');
  const [razorpayDesc, setRazorpayDesc] = useState(
    'Instant high-resolution generation with commercial license and priority client-side rendering.'
  );

  // Success payment notification
  const [paymentSuccessMsg, setPaymentSuccessMsg] = useState<string | null>(null);

  // URL Sync & Unique SEO Meta per Page/Tool/Blog
  useEffect(() => {
    if (activePage === 'blogPost') {
      const blogObj = getBlogBySlug(activeBlogSlug);
      if (!blogObj) {
        setActivePage('blogs');
        return;
      }
      applyPageSeoMeta('blogPost', blogObj);
      syncBrowserUrl('blogPost', blogObj.slug);
    } else if (
      activePage === 'gstCalculator' ||
      activePage === 'docScanner' ||
      activePage === 'signaturePng' ||
      activePage === 'altCamScanner' ||
      activePage === 'altAdobeScan' ||
      activePage === 'altMsLens' ||
      activePage === 'altKaagaz' ||
      activePage === 'altTapScanner'
    ) {
      // Child page injects its own richer FAQ/category SEO meta; sync URL cleanly here
      syncBrowserUrl(activePage, null);
    } else {
      applyPageSeoMeta(activePage, null);
      syncBrowserUrl(activePage, null);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage, activeBlogSlug]);

  // Listen for global blog navigation events and browser Back/Forward buttons
  useEffect(() => {
    const handleOpenBlogEvent = (e: Event) => {
      const custom = e as CustomEvent<{ slug: string }>;
      if (custom.detail?.slug) {
        setActiveBlogSlug(custom.detail.slug);
        setActivePage('blogPost');
      }
    };

    const handleNavigatePageEvent = (e: Event) => {
      const custom = e as CustomEvent<{ page: PageRoute }>;
      if (custom.detail?.page) {
        setActivePage(custom.detail.page);
      }
    };

    const handlePopState = () => {
      const parsed = parseCurrentUrlRoute();
      if (parsed.blogSlug) {
        setActiveBlogSlug(parsed.blogSlug);
        setActivePage('blogPost');
      } else {
        setActivePage(parsed.page);
      }
    };

    window.addEventListener('fastutility:open-blog', handleOpenBlogEvent);
    window.addEventListener('fastutility:navigate-page', handleNavigatePageEvent);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('fastutility:open-blog', handleOpenBlogEvent);
      window.removeEventListener('fastutility:navigate-page', handleNavigatePageEvent);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleOpenBlogPage = (slug: string) => {
    setActiveBlogSlug(slug);
    setActivePage('blogPost');
  };

  const handleOpenRazorpay = (tier: 19 | 49 = 19, title?: string, desc?: string) => {
    setRazorpayTier(tier);
    if (title) setRazorpayTitle(title);
    if (desc) setRazorpayDesc(desc);
    setIsRazorpayOpen(true);
  };

  const handlePaymentSuccess = (txnId: string) => {
    setPaymentSuccessMsg(`Payment Verified! Transaction ID: ${txnId}. Premium unlocked.`);
    setTimeout(() => {
      setPaymentSuccessMsg(null);
    }, 6000);
  };

  const handleOpenBlogsForTool = (toolId: any) => {
    setSelectedBlogToolFilter(toolId);
    setActivePage('blogs');
  };

  const resolvedToolId =
    activePage === 'gstCalculator' || activePage === 'gstKhataBook'
      ? 'gst'
      : activePage === 'altCamScanner' ||
        activePage === 'altAdobeScan' ||
        activePage === 'altMsLens' ||
        activePage === 'altKaagaz' ||
        activePage === 'altTapScanner'
      ? 'docScanner'
      : activePage;

  const currentToolDef = ALL_10_TOOLS.find((t) => t.id === resolvedToolId);

  // Filtered tools on home screen
  const filteredHomeTools = ALL_10_TOOLS.filter((tool) => {
    const matchesCat =
      activeHomeCategory === 'all' || tool.categoryGroup === activeHomeCategory;
    if (!matchesCat) return false;
    if (!searchHomeQuery.trim()) return true;
    const q = searchHomeQuery.toLowerCase();
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.tagline.toLowerCase().includes(q) ||
      tool.specSummary.toLowerCase().includes(q) ||
      tool.urlSlug.toLowerCase().includes(q) ||
      tool.categoryLabel.toLowerCase().includes(q) ||
      tool.features.some((f) => f.toLowerCase().includes(q))
    );
  });

  // Curated 9 Featured Standalone Blog Pages for Home Page preview (1 per tool)
  const featuredHomeGuides = [
    ALL_TOOL_BLOGS.resizer[0],
    ALL_TOOL_BLOGS.dop[0],
    ALL_TOOL_BLOGS.qr[0],
    ALL_TOOL_BLOGS.cashmemo[0],
    ALL_TOOL_BLOGS.age[0],
    ALL_TOOL_BLOGS.photopdf[0],
    ALL_TOOL_BLOGS.cv[0],
    ALL_TOOL_BLOGS.gst[0],
    ALL_TOOL_BLOGS.biodata[0],
  ].filter(Boolean);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#EEF2F6] text-slate-900 flex flex-col font-sans selection:bg-sky-600/20 selection:text-sky-900">
      {/* Payment Success Toast */}
      {paymentSuccessMsg && (
        <div className="fixed top-20 right-4 z-50 max-w-md">
          <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-100 shadow-2xl flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-xs">
              <span className="font-bold block text-sm">Payment Successful</span>
              <span>{paymentSuccessMsg}</span>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TOP NAVIGATION BAR (FASTUTILITY BY VIRALCLIPAI.IN)                   */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 h-16 bg-[#0B192C] border-b border-slate-800 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6 no-print shadow-md">
        {/* Zone 1: Brand Logo + Wordmark + Domain Badge */}
        <button
          onClick={() => {
            setActiveHomeCategory('all');
            setActivePage('home');
          }}
          className="text-left inline-flex items-center gap-2 sm:gap-2.5 group whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src="/logo-mark.png"
            alt="FastUtility Logo"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover border border-sky-500/30 shadow-sm shrink-0"
          />
          <span className="inline-flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-base sm:text-xl font-extrabold tracking-tight text-white group-hover:text-sky-300 transition-colors">
              Fast<span className="text-orange-500">Utility</span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-sky-300/90 bg-[#162B48] border border-sky-500/30 px-1.5 sm:px-2 py-0.5 rounded-md">
              by ViralClipAI.in
            </span>
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium text-slate-300">
          <button
            onClick={() => {
              setActiveHomeCategory('all');
              setActivePage('home');
            }}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'home' ? 'text-sky-400 font-bold' : ''
            }`}
          >
            All Tools ({ALL_10_TOOLS.length})
          </button>
          <button
            onClick={() => setActivePage('about')}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'about' ? 'text-sky-400 font-bold' : ''
            }`}
          >
            About
          </button>
          <button
            onClick={() => setActivePage('contact')}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'contact' ? 'text-sky-400 font-bold' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {activePage !== 'home' ? (
            <button
              onClick={() => setActivePage('home')}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-[11px] sm:text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Tools ({ALL_10_TOOLS.length})</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setSelectedBlogToolFilter('all');
                setActivePage('blogs');
              }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-[11px] sm:text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{ALL_BLOG_LIST.length} Guides</span>
            </button>
          )}
        </div>
      </header>

      {/* Mobile Secondary Quick Nav Strip */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden bg-[#0F2138] border-b border-slate-800 px-3 py-2 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-300 overflow-x-auto no-print"
      >
        <div className="flex items-center gap-3.5 whitespace-nowrap">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setActiveHomeCategory('all');
              setActivePage('home');
            }}
            className={activePage === 'home' ? 'text-sky-400 font-bold' : 'hover:text-white'}
          >
            All Tools ({ALL_10_TOOLS.length})
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              setActivePage('about');
            }}
            className={activePage === 'about' ? 'text-sky-400 font-bold' : 'hover:text-white'}
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setActivePage('contact');
            }}
            className={activePage === 'contact' ? 'text-sky-400 font-bold' : 'hover:text-white'}
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Contextual Sub-Bar With Domain Path On Every Active Tool Page */}
      {activePage !== 'home' &&
        activePage !== 'blogs' &&
        activePage !== 'blogPost' &&
        currentToolDef && (
          <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2.5 no-print shadow-2xs">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActivePage('home')}
                  className="font-bold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  <Globe className="w-3.5 h-3.5 text-sky-600" />
                  <span>viralclipai.in</span>
                </button>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span className="text-slate-500 font-medium">{currentToolDef.categoryLabel}</span>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span className="text-slate-900 font-bold">
                  {activePage === 'gstCalculator'
                    ? 'GST Tax Calculator & HSN Codes'
                    : activePage === 'gstKhataBook'
                    ? 'Online Udhar Khata Book'
                    : currentToolDef.name}
                </span>
                <span className="hidden md:inline font-mono text-[11px] text-sky-700 ml-1">
                  ({PAGE_META_MAP[activePage]?.displayPath || PAGE_META_MAP[currentToolDef.id]?.displayPath})
                </span>
              </div>

              {currentToolDef.categoryGroup === 'creator' ? (
                <button
                  onClick={() => {
                    setActiveHomeCategory('creator');
                    setActivePage('home');
                  }}
                  className="text-xs font-bold text-pink-600 hover:text-pink-700 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <span>Browse All 5 Creator Tools</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => handleOpenBlogsForTool(currentToolDef.id)}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>View 5 Standalone Blog Pages for {currentToolDef.shortName}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

      {/* ==================================================================== */}
      {/* MAIN VIEWPORT CONTROLLER                                             */}
      {/* ==================================================================== */}
      <main className="flex-1 relative z-10">
        {/* 1. HOME SCREEN: TRUE MULTI-UTILITY WORKBENCH PORTAL */}
        {activePage === 'home' && (
          <div>
            {/* Deep Navy-Teal Utility Command Banner */}
            <section className="bg-gradient-to-b from-[#0B192C] via-[#102542] to-[#16325B] text-white border-b border-slate-800 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300">
                      <span className="inline-flex items-center gap-1 font-bold text-orange-400">
                        <Wrench className="w-3.5 h-3.5" />
                        FastUtility by ViralClipAI.in
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-slate-200">{ALL_10_TOOLS.length} Standalone Tools</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-emerald-300">Land &amp; Khatauni Tools</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-emerald-400">{ALL_BLOG_LIST.length} Dedicated Blog Pages</span>
                    </div>

                    <h1
                      className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      Free Online Invoice, GST, Biodata &amp; Utility Tools — FastUtility
                    </h1>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                      Instant browser-native tools on <strong className="text-white">FastUtility (viralclipai.in)</strong>—compress exam photos &amp; signatures to exact KB, convert Bigha/Khatauni Hectare Raqba, check Reels/Shorts safe zones, generate UPI QR codes, print cash memos &amp; GST bills, and build ATS resumes.
                    </p>
                  </div>

                  {/* Right 4 Cols: Instant Tool Search Box inside Command Hero */}
                  <div className="lg:col-span-4">
                    <div className="rounded-2xl bg-[#162B48] border border-sky-500/30 p-5 space-y-3 shadow-xl">
                      <label htmlFor="utility-quick-search" className="block text-xs font-bold uppercase tracking-wider text-sky-300">
                        Quick Find Utility Tool
                      </label>
                      <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="utility-quick-search"
                          type="text"
                          value={searchHomeQuery}
                          onChange={(e) => setSearchHomeQuery(e.target.value)}
                          placeholder="Type e.g. Khatauni, Bigha, Reels, 20KB, QR, GST..."
                          className="w-full pl-10 pr-8 py-3 rounded-xl bg-[#0B192C] border border-slate-700 focus:border-sky-400 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none transition-colors"
                        />
                        {searchHomeQuery && (
                          <button
                            onClick={() => setSearchHomeQuery('')}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-sky-400 hover:text-white cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-300">
                        <span className="text-slate-400">Popular:</span>
                        <button onClick={() => setActivePage('khatauni')} className="hover:text-emerald-300 underline cursor-pointer">Khatauni Calc</button>
                        <span>·</span>
                        <button onClick={() => setActivePage('landConverter')} className="hover:text-emerald-300 underline cursor-pointer">Bigha Converter</button>
                        <span>·</span>
                        <button onClick={() => setActivePage('stylishFont')} className="hover:text-sky-300 underline cursor-pointer">IG Fonts</button>
                        <span>·</span>
                        <button onClick={() => setActivePage('resizer')} className="hover:text-sky-300 underline cursor-pointer">20-50KB Photo</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Segmented Utility Category Filter Bar */}
                <div className="pt-4 border-t border-slate-700/70 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
                    <button
                      onClick={() => setActiveHomeCategory('all')}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeHomeCategory === 'all'
                          ? 'bg-orange-600 text-white shadow-sm'
                          : 'bg-[#162B48] text-slate-200 border border-slate-700 hover:border-sky-400 hover:text-white'
                      }`}
                    >
                      All {ALL_10_TOOLS.length} Utilities
                    </button>
                    <button
                      onClick={() => setActiveHomeCategory('land')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeHomeCategory === 'land'
                          ? 'bg-emerald-700 text-white shadow-sm'
                          : 'bg-[#162B48] text-slate-300 border border-slate-700 hover:border-emerald-400 hover:text-white'
                      }`}
                    >
                      Land &amp; Khatauni (2)
                    </button>
                    <button
                      onClick={() => setActiveHomeCategory('creator')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeHomeCategory === 'creator'
                          ? 'bg-pink-600 text-white shadow-sm'
                          : 'bg-[#162B48] text-slate-300 border border-slate-700 hover:border-pink-400 hover:text-white'
                      }`}
                    >
                      Creator &amp; Social Media (5)
                    </button>
                    <button
                      onClick={() => setActiveHomeCategory('exam')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeHomeCategory === 'exam'
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-[#162B48] text-slate-300 border border-slate-700 hover:border-sky-400 hover:text-white'
                      }`}
                    >
                      Sarkari Exam &amp; PDF (6)
                    </button>
                    <button
                      onClick={() => setActiveHomeCategory('business')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeHomeCategory === 'business'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-[#162B48] text-slate-300 border border-slate-700 hover:border-sky-400 hover:text-white'
                      }`}
                    >
                      Business, QR &amp; GST (3)
                    </button>
                    <button
                      onClick={() => setActiveHomeCategory('personal')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeHomeCategory === 'personal'
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'bg-[#162B48] text-slate-300 border border-slate-700 hover:border-sky-400 hover:text-white'
                      }`}
                    >
                      CV &amp; Marriage Biodata (2)
                    </button>
                  </div>

                  <span className="text-xs font-mono tabular-nums text-sky-300">
                    Domain: https://viralclipai.in
                  </span>
                </div>
              </div>
            </section>

            {/* MAIN WORKBENCH BODY ON WARM SLATE-IVORY CANVAS */}
            <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
              {/* THE 10 COLOR-CODED UTILITY CARDS */}
              <section aria-label="Available Utilities" className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="font-extrabold uppercase tracking-wider text-slate-900">
                    Select a Utility Tool to Launch ({filteredHomeTools.length} Available)
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">
                    100% Browser-Native Execution
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredHomeTools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <article
                        key={tool.id}
                        className="group rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 flex flex-col justify-between transition-all shadow-sm hover:shadow-lg overflow-hidden"
                      >
                        {/* Distinct Color-Coded Utility Top Bar */}
                        <div className={`h-1.5 w-full ${tool.topBarColor}`} />

                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div className="space-y-4">
                            {/* Unboxed Metadata Row */}
                            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                              <div className="flex items-center gap-1.5">
                                <span className={`font-mono tabular-nums font-extrabold ${tool.accentText}`}>
                                  #{tool.index}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-slate-600">{tool.categoryLabel}</span>
                              </div>
                              <span
                                className={`font-mono tabular-nums font-bold ${
                                  tool.priceTag === 'free'
                                    ? 'text-emerald-700'
                                    : tool.priceTag === 'freemium'
                                    ? 'text-violet-700'
                                    : 'text-orange-700'
                                }`}
                              >
                                {tool.badge}
                              </span>
                            </div>

                            {/* Color-Coded Icon Tile + Title Header */}
                            <div className="flex items-start gap-3.5">
                              <button
                                onClick={() => setActivePage(tool.id)}
                                className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${tool.iconBoxStyle}`}
                                title={`Open ${tool.name}`}
                              >
                                <Icon className="w-6 h-6" strokeWidth={2} />
                              </button>

                              <div className="space-y-1 min-w-0">
                                <h2
                                  onClick={() => setActivePage(tool.id)}
                                  className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors cursor-pointer leading-snug truncate"
                                >
                                  {tool.name}
                                </h2>
                                <p className="text-[11px] font-mono tabular-nums text-slate-500 font-medium truncate">
                                  {tool.specSummary}
                                </p>
                              </div>
                            </div>

                            {/* Concise Description */}
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {tool.tagline}
                            </p>

                            {/* Structured Feature List */}
                            <ul className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                              {tool.features.map((feat, fIdx) => (
                                <li
                                  key={fIdx}
                                  className="text-xs text-slate-700 flex items-center gap-1.5 truncate font-medium"
                                >
                                  <Check className={`w-3.5 h-3.5 shrink-0 ${tool.accentText}`} />
                                  <span className="truncate">{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Card Action Bar */}
                          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                            <button
                              onClick={() => setActivePage(tool.id)}
                              className={`flex-1 py-2.5 px-4 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs ${tool.btnStyle}`}
                            >
                              <span>Launch Utility</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>

                            {tool.categoryGroup !== 'creator' && (
                              <button
                                onClick={() => handleOpenBlogsForTool(tool.id)}
                                className="py-2.5 px-3.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                                title={`Browse 5 standalone blog pages for ${tool.name}`}
                              >
                                <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                                <span>5 Blog Pages</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {filteredHomeTools.length === 0 && (
                  <div className="text-center py-12 rounded-xl bg-white border border-slate-200 p-6 shadow-xs">
                    <p className="text-sm font-bold text-slate-900">
                      No utilities matched &ldquo;{searchHomeQuery}&rdquo;
                    </p>
                    <button
                      onClick={() => {
                        setSearchHomeQuery('');
                        setActiveHomeCategory('all');
                      }}
                      className="mt-3 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-xs font-bold text-white cursor-pointer"
                    >
                      Show All {ALL_10_TOOLS.length} Utilities
                    </button>
                  </div>
                )}
              </section>

              {/* AdSense Placement */}
              <AdSlot slotId="home-leaderboard-responsive" format="horizontal" />

              {/* STANDALONE BLOG PAGES PREVIEW (45 SEPARATE HINGLISH BLOG PAGES) */}
              <section
                aria-label={`${ALL_BLOG_LIST.length} Standalone Exam, Land, Business and Creator Blog Pages`}
                className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-orange-50 text-orange-700 border border-orange-200/80 font-bold">
                        Hinglish Guides &amp; Tutorials
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums font-bold text-slate-700">
                        {ALL_BLOG_LIST.length} Alag-Alag Hinglish Blog Pages
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      {ALL_BLOG_LIST.length} Sarkari Exam, Photo, PDF &amp; Business Hinglish Blogs
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                      Niche kisi bhi Hinglish blog par click karke official size table, step-by-step tarika aur FAQs padhein.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedBlogToolFilter('all');
                      setActivePage('blogs');
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#162B48] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-orange-400" />
                    <span>Sabhi {ALL_BLOG_LIST.length} Hinglish Blogs Dekhein</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 9 Curated Standalone Blog Page Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {featuredHomeGuides.map((guide) => {
                    const globalPageNo = ALL_BLOG_LIST.findIndex((b) => b.id === guide.id) + 1;
                    return (
                      <article
                        key={guide.id}
                        className="min-w-0 max-w-full overflow-hidden p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-sky-500/60 flex flex-col justify-between transition-all group"
                      >
                        <div className="min-w-0 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-slate-500 max-w-full">
                            <span className="text-sky-700 font-bold break-words max-w-full">
                              Blog #{String(globalPageNo).padStart(2, '0')} · {guide.category}
                            </span>
                            <span className="font-mono tabular-nums text-[11px] text-emerald-700 font-bold break-words max-w-full whitespace-normal">
                              {guide.requiredSpecs.fileSize}
                            </span>
                          </div>

                          <h3
                            onClick={() => handleOpenBlogPage(guide.slug)}
                            className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors cursor-pointer line-clamp-2 leading-snug"
                          >
                            {guide.title}
                          </h3>

                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {guide.excerpt}
                          </p>

                          <span className="block font-mono text-[10px] text-slate-400 truncate max-w-full">
                            viralclipai.in/blog/{guide.slug}
                          </span>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <button
                            onClick={() => handleOpenBlogPage(guide.slug)}
                            className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          >
                            <span>Pura Blog Padhein</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>

                          <button
                            onClick={() => setActivePage(guide.toolId)}
                            className="text-orange-600 hover:text-orange-700 font-bold cursor-pointer whitespace-nowrap"
                          >
                            Tool Chalayein →
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* HOME PAGE HINGLISH FAQ SECTION */}
              <HomeFaqSection />
            </div>
          </div>
        )}

        {/* 2A. DEDICATED BLOG PAGES DIRECTORY VIEW (/blogs) */}
        {activePage === 'blogs' && (
          <BlogDirectory
            initialToolId={selectedBlogToolFilter}
            onOpenBlogPage={(slug) => handleOpenBlogPage(slug)}
            onNavigateToTool={(toolRoute) => setActivePage(toolRoute)}
            onBackToHome={() => setActivePage('home')}
          />
        )}

        {/* 2B. DEDICATED STANDALONE BLOG PAGE VIEW (/blog/<slug>) */}
        {activePage === 'blogPost' && (
          <BlogPostPage
            slug={activeBlogSlug}
            onSelectBlog={(slug) => handleOpenBlogPage(slug)}
            onNavigateToTool={(toolRoute) => setActivePage(toolRoute)}
            onBackToBlogsDirectory={(toolFilter) => {
              if (toolFilter) setSelectedBlogToolFilter(toolFilter);
              setActivePage('blogs');
            }}
            onBackToHome={() => setActivePage('home')}
          />
        )}

        {/* 3. CORE CLIENT-SIDE TOOLS */}
        {(activePage === 'resizer' ||
          activePage === 'dop' ||
          activePage === 'qr' ||
          activePage === 'cashmemo') && (
          <div className="bg-[#090D16] text-slate-100 pb-12">
            {activePage === 'resizer' && (
              <PhotoSignatureResizer
                onNavigate={(page) => setActivePage(page)}
                onOpenRazorpay={(tier, title) => handleOpenRazorpay(tier, title)}
              />
            )}

            {activePage === 'dop' && (
              <NameDateOnPhotoMaker
                onNavigate={(page) => setActivePage(page)}
                onOpenRazorpay={(tier, title) => handleOpenRazorpay(tier, title)}
              />
            )}

            {activePage === 'qr' && (
              <QrCodeGenerator
                onNavigate={(page) => setActivePage(page)}
                onOpenRazorpay={(tier, title) => handleOpenRazorpay(tier, title)}
              />
            )}

            {activePage === 'cashmemo' && (
              <CashMemoReceiptMaker
                onNavigate={(page) => setActivePage(page)}
                onOpenRazorpay={(tier, title) => handleOpenRazorpay(tier, title)}
              />
            )}
          </div>
        )}

        {/* 4. EXTENDED 5 TOOLS */}
        {activePage === 'age' && <AgeCalculator onBack={() => setActivePage('home')} />}
        {activePage === 'photopdf' && <PhotoPdfMaker onBack={() => setActivePage('home')} />}
        {activePage === 'cv' && <CvMaker onBack={() => setActivePage('home')} />}
        {(activePage === 'gst' ||
          activePage === 'gstCalculator' ||
          activePage === 'gstKhataBook') && (
          <GstCalculator
            onBack={() => setActivePage('home')}
            activeRoute={activePage}
            onChangeRoute={(nextRoute) => setActivePage(nextRoute)}
          />
        )}
        {activePage === 'corporateInvoice' && (
          <CorporateInvoiceTracker onNavigate={(page) => setActivePage(page)} />
        )}
        {(activePage === 'docScanner' ||
          activePage === 'altCamScanner' ||
          activePage === 'altAdobeScan' ||
          activePage === 'altMsLens' ||
          activePage === 'altKaagaz' ||
          activePage === 'altTapScanner') && (
          <DocumentScannerToPdf
            onBack={() => setActivePage('home')}
            onNavigate={(page) => setActivePage(page)}
            alternativeFocus={
              activePage === 'altCamScanner'
                ? 'camscanner'
                : activePage === 'altAdobeScan'
                ? 'adobe-scan'
                : activePage === 'altMsLens'
                ? 'microsoft-lens'
                : activePage === 'altKaagaz'
                ? 'kaagaz'
                : activePage === 'altTapScanner'
                ? 'tapscanner'
                : null
            }
          />
        )}
        {activePage === 'signaturePng' && (
          <SignatureTransparentPng onBack={() => setActivePage('home')} />
        )}
        {activePage === 'biodata' && <ShaadiBiodata onBack={() => setActivePage('home')} />}

        {/* 5. CREATOR & SOCIAL MEDIA TOOLS (100% CLIENT-SIDE) */}
        {activePage === 'reelsSafeZone' && (
          <ReelsSafeZoneChecker onNavigate={(page) => setActivePage(page)} />
        )}
        {activePage === 'ytThumbnail' && (
          <YoutubeThumbnailDownloader onNavigate={(page) => setActivePage(page)} />
        )}
        {activePage === 'scriptTimer' && (
          <ReelsScriptTimer onNavigate={(page) => setActivePage(page)} />
        )}
        {activePage === 'igCaption' && (
          <InstagramCaptionFormatter onNavigate={(page) => setActivePage(page)} />
        )}
        {activePage === 'stylishFont' && (
          <StylishFontGenerator onNavigate={(page) => setActivePage(page)} />
        )}

        {/* 5B. LAND & KHATAUNI CALCULATORS (DISTINCT URL PER TAB & BLOG) */}
        {(activePage === 'landConverter' ||
          activePage === 'khatauni' ||
          activePage === 'landBlogs') && (
          <LandApp
            activeMode={
              activePage === 'khatauni'
                ? 'khatauni'
                : activePage === 'landBlogs'
                ? 'blogs'
                : 'converter'
            }
            onSelectMode={(mode) => {
              if (mode === 'khatauni') setActivePage('khatauni');
              else if (mode === 'blogs') setActivePage('landBlogs');
              else setActivePage('landConverter');
            }}
            onOpenBlogSlug={(slug) => handleOpenBlogPage(slug)}
          />
        )}

        {/* 6. STANDALONE LEGAL & TRUST PAGES (/about, /contact, /privacy, /terms, /refund-policy) */}
        {(activePage === 'about' ||
          activePage === 'contact' ||
          activePage === 'privacy' ||
          activePage === 'terms' ||
          activePage === 'refundPolicy') && (
          <LegalPages page={activePage} onNavigate={(page) => setActivePage(page)} />
        )}
      </main>

      {/* ==================================================================== */}
      {/* EXECUTIVE NAVY UTILITY FOOTER (FASTUTILITY ON VIRALCLIPAI.IN)        */}
      {/* ==================================================================== */}
      <footer className="relative z-10 bg-[#0B192C] border-t border-slate-800 text-slate-300 pt-12 pb-8 px-4 sm:px-6 lg:px-8 no-print">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Operational Trust Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-8 border-b border-slate-800 text-xs">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">100% Client-Side Processing</span>
                <span className="text-slate-400">Your photos and details are processed in your browser on viralclipai.in and are not saved on our servers.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Lock className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Zero Cloud Storage Retention</span>
                <span className="text-slate-400">Personal documents, GST ledgers, and Shaadi bio-data stay private on your device.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <QrCode className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Official Portal &amp; NPCI Standards</span>
                <span className="text-slate-400">Built to match UPSC, SSC, IBPS, GST, and NPCI UPI technical specifications.</span>
              </div>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Col 1: Brand Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo-mark.png"
                  alt="FastUtility Logo"
                  className="w-9 h-9 rounded-lg object-cover border border-sky-500/30 shrink-0"
                />
                <div className="flex items-baseline gap-2">
                  <span className="font-extrabold text-white text-base">
                    Fast<span className="text-orange-500">Utility</span>
                  </span>
                  <span className="text-[11px] font-semibold text-sky-300">by ViralClipAI.in</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Complete browser-based utility suite at <strong className="text-white">https://viralclipai.in</strong> featuring {ALL_10_TOOLS.length} standalone document, land &amp; creator tools and {ALL_BLOG_LIST.length} dedicated Hinglish guides.
              </p>
              <a
                href="mailto:support@viralclipai.in"
                className="inline-block text-xs font-mono text-sky-400 hover:text-sky-300 font-semibold"
              >
                support@viralclipai.in
              </a>
            </div>

            {/* Col 2: 5 Creator & Social Media Tools */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Creator &amp; Social Media
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <button
                    onClick={() => setActivePage('reelsSafeZone')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Reels &amp; Shorts Safe-Zone Checker
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('ytThumbnail')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    YouTube HD Thumbnail Downloader
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('scriptTimer')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Reels &amp; Shorts Script Timer
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('igCaption')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Instagram Caption Formatter
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('stylishFont')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Instagram &amp; BGMI Stylish Font Generator
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: 4 Govt Exam & Photo Tools */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Sarkari Exam &amp; Photo Tools
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <button
                    onClick={() => setActivePage('resizer')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Photo &amp; Signature Resizer (20–50KB)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('dop')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Name &amp; Date on Photo Maker (DOP)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('age')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Age Calculator &amp; Cutoff Checker
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('photopdf')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Photo Book A4 PDF Maker
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('docScanner')}
                    className="hover:text-sky-400 transition-colors cursor-pointer text-left"
                  >
                    Document Scanner to PDF (Free)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('signaturePng')}
                    className="hover:text-sky-400 transition-colors cursor-pointer text-left"
                  >
                    Image to PNG Converter (Free)
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: 5 Business & Personal Tools */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Business, Career &amp; Biodata
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <button
                    onClick={() => setActivePage('qr')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    UPI Payment QR Code Generator
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('cashmemo')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Cash Memo &amp; POS Receipt Maker
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('gst')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    GST Tax Calculator &amp; Invoice (₹19)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('corporateInvoice')}
                    className="hover:text-sky-400 transition-colors cursor-pointer text-left"
                  >
                    Corporate Invoice &amp; Work Tracker (Free)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('cv')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Professional CV Maker (Free B&amp;W / ₹19)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('biodata')}
                    className="hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Marriage Biodata Maker (₹49 Themes)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('landConverter')}
                    className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                  >
                    Land &amp; Plot Area Converter
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePage('khatauni')}
                    className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                  >
                    Khatauni Calculator (Hectare &amp; Hissa)
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 5: Legal & Trust Pages */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Trust &amp; Legal
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <a
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage('about');
                    }}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage('contact');
                    }}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage('privacy');
                    }}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage('terms');
                    }}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a
                    href="/refund-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage('refundPolicy');
                    }}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Refund &amp; Cancellation Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              &copy; 2026 <strong className="text-white">FastUtility</strong> (viralclipai.in) &mdash; All-in-One Browser Utility Hub
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('privacy');
                }}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('terms');
                }}
                className="hover:text-white cursor-pointer"
              >
                Terms
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/refund-policy"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('refundPolicy');
                }}
                className="hover:text-white cursor-pointer"
              >
                Refund Policy
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('about');
                }}
                className="hover:text-white cursor-pointer"
              >
                About
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('contact');
                }}
                className="hover:text-white cursor-pointer"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* RAZORPAY MODAL INTEGRATION */}
      <RazorpayModal
        isOpen={isRazorpayOpen}
        onClose={() => setIsRazorpayOpen(false)}
        tier={razorpayTier}
        title={razorpayTitle}
        description={razorpayDesc}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
