import { PageRoute } from '../App';
import { ToolBlogItem, getBlogBySlug } from '../data/toolBlogs';
import { getToolBlogFaqs } from '../data/blogConfigHelper';
import { CREATOR_TOOLS_SEO_DATA, CreatorToolRouteId } from '../data/creatorToolsSeoData';
import { HOME_FAQS } from '../components/common/HomeFaqSection';
import { KHATAUNI_FAQS, LAND_CONVERTER_FAQS } from '../land-app/data/landFaqs';
import { GST_INVOICE_FAQS, KHATA_BOOK_FAQS } from '../gst-app/src/components/SEOMetadata';

export const PRIMARY_DOMAIN = 'viralclipai.in';
export const PRIMARY_ORIGIN = 'https://viralclipai.in';
export const BRAND_NAME = 'FastUtility';

export interface PageMetaConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  displayPath: string;
}

export const PAGE_META_MAP: Record<PageRoute, PageMetaConfig> = {
  home: {
    title: 'FastUtility – Free Online Exam, Business & Creator Tools',
    description:
      'Free browser-based Indian utility tools by FastUtility — GST Bill, Corporate Invoice, Marriage Biodata, Resume Maker, Sarkari Age & Photo Resizer, Khatauni Calculator & Creator tools.',
    keywords:
      'fastutility, free marriage biodata maker 2027, gst bill maker online 2027, indian land area converter, khatauni calculator hectare hissa, bigha biswa katha gaj converter, photo resizer 20kb 50kb 2027, signature resizer 10kb 20kb 2027, name date on photo dop maker 2027, upi qr code generator 2027, cash memo maker 2027, age calculator 2027, cv maker 2027, shaadi biodata maker 2027',
    canonicalPath: '/',
    displayPath: 'viralclipai.in',
  },
  resizer: {
    title: 'Photo & Signature Resizer (20KB–50KB & 10KB–20KB) 2027 | FastUtility',
    description:
      'Passport photo ko 20KB se 50KB (3.5x4.5cm) aur signature ko 10KB se 20KB me exact resize karein on FastUtility (viralclipai.in). SSC, UPSC, IBPS, Railway aur State PSC 2027 exam forms ke liye 100% browser-based JPG compressor.',
    keywords:
      'fastutility photo resizer, viralclipai.in photo resizer, photo resizer 20kb to 50kb 2027, signature resizer 10kb to 20kb 2027, ssc photo compressor 2027, upsc photo size reducer 2027',
    canonicalPath: '/photo-signature-resizer',
    displayPath: 'viralclipai.in/photo-signature-resizer',
  },
  dop: {
    title: 'Name & Date on Photo Maker (DOP) for SSC & UPSC 2027 | FastUtility',
    description:
      'Passport photo ke niche white strip par Candidate Full Name aur Date of Photo (DD-MM-YYYY) likhein on FastUtility (viralclipai.in). SSC CGL, CHSL, GD, MTS aur UPSC 2027 exam forms ke liye under 50KB JPG.',
    keywords:
      'fastutility dop maker, viralclipai.in dop maker, name and date on photo maker 2027, dop photo maker online 2027, ssc photo with date generator 2027',
    canonicalPath: '/name-date-on-photo-dop',
    displayPath: 'viralclipai.in/name-date-on-photo-dop',
  },
  qr: {
    title: 'UPI QR Code Generator (No Expiry) — Shop, URL & Text 2027 | FastUtility',
    description:
      'Dukan aur vyapar ke liye GPay, PhonePe, Paytm aur BHIM compatible UPI Payment QR Code, Website URL QR aur Plain Text QR code banayein on FastUtility (viralclipai.in). Free PNG & Vector SVG 2027.',
    keywords:
      'fastutility qr generator, viralclipai.in qr generator, upi qr code generator 2027, custom amount upi qr maker 2027, shop qr standee generator 2027',
    canonicalPath: '/upi-qr-code-generator',
    displayPath: 'viralclipai.in/upi-qr-code-generator',
  },
  cashmemo: {
    title: 'Cash Memo & Non-GST Retail Receipt Maker (A4 & 80mm POS) 2027 | FastUtility',
    description:
      'Chote vyapari aur dukan ke liye instant Non-GST Cash Memo aur Estimate Bill banayein on FastUtility (viralclipai.in). Auto item total, discount, Rupees in Words, 1-page A4/Thermal PDF & WhatsApp share 2027.',
    keywords:
      'fastutility cash memo, viralclipai.in cash memo, cash memo maker online 2027, non gst bill generator 2027, kacha bill format pdf 2027, 80mm thermal receipt maker 2027',
    canonicalPath: '/cash-memo-receipt-maker',
    displayPath: 'viralclipai.in/cash-memo-receipt-maker',
  },
  age: {
    title: 'Sarkari Exam Age Calculator & Cutoff Eligibility Checker 2027 | FastUtility',
    description:
      'UPSC, SSC, IBPS, Railway, Police aur Army bharti 2027 notification cutoff date par apni exact umra (Saal, Mahina, Din) calculate karein on FastUtility (viralclipai.in) aur free verification slip print karein.',
    keywords:
      'fastutility age calculator, viralclipai.in age calculator, sarkari exam age calculator 2027, age cutoff eligibility checker 2027, upsc age calculator 2027, ssc age limit calculator 2027',
    canonicalPath: '/sarkari-age-calculator',
    displayPath: 'viralclipai.in/sarkari-age-calculator',
  },
  photopdf: {
    title: 'Photo Book PDF Maker — Merge Multiple Photos to A4 PDF 2027 | FastUtility',
    description:
      'Multiple photos, marksheets, Aadhar card aur documents ko ek clean printable A4 PDF booklet me combine karein on FastUtility (viralclipai.in). Custom sequence, caption, B&W filter & 100% free download 2027.',
    keywords:
      'fastutility photo pdf, viralclipai.in photo pdf, photo to pdf maker online 2027, combine multiple photos into one pdf 2027, free jpg to pdf 2027',
    canonicalPath: '/photo-book-pdf-maker',
    displayPath: 'viralclipai.in/photo-book-pdf-maker',
  },
  cv: {
    title: 'Professional CV & ATS Resume Builder Online PDF 2027 | FastUtility',
    description:
      'Fresher aur experienced job seekers ke liye ATS-friendly 1-page A4 resume banayein on FastUtility (viralclipai.in). Free clean Black & White laser format aur executive corporate color themes 2027.',
    keywords:
      'fastutility cv maker, viralclipai.in resume builder, ats friendly resume maker india 2027, free black and white cv pdf 2027, fresher resume format download 2027',
    canonicalPath: '/professional-cv-maker',
    displayPath: 'viralclipai.in/professional-cv-maker',
  },
  gst: {
    title: 'GST Bill Maker Online PDF – Free GST Tax Invoice Generator 2027 | FastUtility',
    description:
      'Create professional A4 GST Tax Invoice & Bill PDF online with automatic CGST, SGST & IGST calculation, HSN codes, and 20 business bill themes on FastUtility. No login required.',
    keywords:
      'gst bill maker online 2027, gst invoice generator pdf 2027, free gst bill format a4 2027, cgst sgst igst tax invoice maker, fastutility gst bill maker, hsn code gst calculator 2027',
    canonicalPath: '/gst-bill-maker',
    displayPath: 'viralclipai.in/gst-bill-maker',
  },
  gstCalculator: {
    title: 'GST Calculator Online (CGST, SGST & IGST + HSN Codes) 2027 | FastUtility',
    description:
      'Calculate Inclusive & Exclusive GST (3%, 5%, 12%, 18%, 28%) with instant CGST/SGST/IGST split, profit margin & official HSN/SAC codes across 16 Indian business categories on FastUtility.',
    keywords:
      'gst calculator india 2027, cgst sgst igst calculator online, hsn code gst rate finder, inclusive exclusive gst formula calculator, viralclipai.in gst calculator',
    canonicalPath: '/gst-calculator-invoice',
    displayPath: 'viralclipai.in/gst-calculator-invoice',
  },
  gstKhataBook: {
    title: 'Online Udhar Khata Book & WhatsApp Reminder Tool 2027 | FastUtility',
    description:
      'Free online udhar khata book and credit debit ledger for Indian shopkeepers on FastUtility. Track customer balances, add goods, and send 1-click WhatsApp payment reminders with 100% browser privacy.',
    keywords:
      'fastutility khata book 2027, online udhar khata free 2027, whatsapp khata reminder tool 2027, free credit debit book for shopkeeper, viralclipai.in khata book',
    canonicalPath: '/gst-khata-book',
    displayPath: 'viralclipai.in/gst-khata-book',
  },
  corporateInvoice: {
    title: 'Corporate Invoice Generator & Work Tracker (A4 PDF) | FastUtility',
    description:
      'Create strict A4 corporate invoices and track labour, material, work status, payments received, and balance due for contractors, plumbers, electricians, and small businesses. Auto-saved locally with no login required.',
    keywords:
      'corporate invoice generator, contractor invoice maker a4, plumber electrician bill format, work tracker invoice pdf, labour material invoice india, balance due invoice tracker, fastutility corporate invoice',
    canonicalPath: '/corporate-invoice-generator',
    displayPath: 'viralclipai.in/corporate-invoice-generator',
  },
  biodata: {
    title: 'Free Marriage Biodata Maker Online – 100% Free Download PDF Format | FastUtility',
    description:
      'Free online marriage biodata maker for shadi & matrimonial proposals. Create 100% free basic biodata with photo, Kundali, Gotra & family details. Download free high-resolution A4 PDF instantly on FastUtility (viralclipai.in).',
    keywords:
      'free marriage biodata maker, free shadi biodata format download 2027, 100% free marriage biodata pdf, marriage biodata format in hindi free download, free matrimonial biodata maker online, shadi ke liye biodata maker free, hindu marriage biodata with kundali free, islamic nikah biodata format free, fastutility biodata maker, viralclipai.in shaadi biodata',
    canonicalPath: '/marriage-biodata-maker',
    displayPath: 'viralclipai.in/marriage-biodata-maker',
  },
  reelsSafeZone: {
    title: CREATOR_TOOLS_SEO_DATA.reelsSafeZone.title,
    description: CREATOR_TOOLS_SEO_DATA.reelsSafeZone.description,
    keywords: CREATOR_TOOLS_SEO_DATA.reelsSafeZone.keywords,
    canonicalPath: CREATOR_TOOLS_SEO_DATA.reelsSafeZone.canonicalPath,
    displayPath: CREATOR_TOOLS_SEO_DATA.reelsSafeZone.displayPath,
  },
  ytThumbnail: {
    title: CREATOR_TOOLS_SEO_DATA.ytThumbnail.title,
    description: CREATOR_TOOLS_SEO_DATA.ytThumbnail.description,
    keywords: CREATOR_TOOLS_SEO_DATA.ytThumbnail.keywords,
    canonicalPath: CREATOR_TOOLS_SEO_DATA.ytThumbnail.canonicalPath,
    displayPath: CREATOR_TOOLS_SEO_DATA.ytThumbnail.displayPath,
  },
  scriptTimer: {
    title: CREATOR_TOOLS_SEO_DATA.scriptTimer.title,
    description: CREATOR_TOOLS_SEO_DATA.scriptTimer.description,
    keywords: CREATOR_TOOLS_SEO_DATA.scriptTimer.keywords,
    canonicalPath: CREATOR_TOOLS_SEO_DATA.scriptTimer.canonicalPath,
    displayPath: CREATOR_TOOLS_SEO_DATA.scriptTimer.displayPath,
  },
  igCaption: {
    title: CREATOR_TOOLS_SEO_DATA.igCaption.title,
    description: CREATOR_TOOLS_SEO_DATA.igCaption.description,
    keywords: CREATOR_TOOLS_SEO_DATA.igCaption.keywords,
    canonicalPath: CREATOR_TOOLS_SEO_DATA.igCaption.canonicalPath,
    displayPath: CREATOR_TOOLS_SEO_DATA.igCaption.displayPath,
  },
  stylishFont: {
    title: CREATOR_TOOLS_SEO_DATA.stylishFont.title,
    description: CREATOR_TOOLS_SEO_DATA.stylishFont.description,
    keywords: CREATOR_TOOLS_SEO_DATA.stylishFont.keywords,
    canonicalPath: CREATOR_TOOLS_SEO_DATA.stylishFont.canonicalPath,
    displayPath: CREATOR_TOOLS_SEO_DATA.stylishFont.displayPath,
  },
  landConverter: {
    title: 'Indian Land & Plot Area Converter (Bigha, Biswa, Gaj, Acre) | FastUtility',
    description:
      'State-wise Indian land & plot area conversion across Bigha (Pucca/Kaccha), Biswa, Katha, Guntha, Kanal, Marla, Cent, Gaj, Sq Ft, Acre, and Hectare for UP, Bihar, Rajasthan, MP, Haryana & Punjab on FastUtility (viralclipai.in).',
    keywords:
      'indian land area converter, bigha to gaj, bigha to sq ft, hectare to bigha, kanal marla calculator, guntha to sq ft, plot area converter india, viralclipai.in land converter',
    canonicalPath: '/land-area-converter',
    displayPath: 'viralclipai.in/land-area-converter',
  },
  khatauni: {
    title: 'Khatauni Calculator (4-Decimal Hectare Raqba & Hissa / Batwara) | FastUtility',
    description:
      'Convert 4-decimal Bhulekh Khatauni Hectare (Raqba) into Bigha, Biswa, Katha, Gaj & Sq Ft, compute Hissa / Batwara co-owner shares, and access official Bhulekh portals on FastUtility (viralclipai.in).',
    keywords:
      'khatauni calculator, hectare to bigha up, khatauni raqba converter, hissa batwara calculator, up bhulekh calculator, 4 decimal hectare to gaj, viralclipai.in khatauni',
    canonicalPath: '/khatauni-calculator',
    displayPath: 'viralclipai.in/khatauni-calculator',
  },
  landBlogs: {
    title: '10 Hinglish Land, Bigha & Khatauni Calculator Guides | FastUtility',
    description:
      'Read 10 detailed Hinglish guides covering Bigha vs Biswa, Gaj vs Sq Ft, Acre, Kanal/Marla, Khatauni 4-decimal Hectare Raqba, Hissa Batwara, and UP Bhulekh online.',
    keywords:
      'land conversion hinglish guide, khatauni kaise dekhein, pucca vs kaccha bigha, hissa batwara guide, bigha gaj katha guide',
    canonicalPath: '/land-blogs',
    displayPath: 'viralclipai.in/land-blogs',
  },
  docScanner: {
    title: 'Document Scanner to PDF Online Free (No Watermark) | FastUtility',
    description:
      'Scan Aadhar, PAN, marksheets & bills using your mobile camera or gallery in your browser. Crop, rotate, apply B&W Scan / Magic Color filters, and export crisp A4 PDFs with 100% privacy.',
    keywords:
      'document scanner to pdf online, free camscanner alternative browser, scan aadhar card to pdf mobile, b&w document scan filter, a4 pdf scanner no watermark, viralclipai.in scanner',
    canonicalPath: '/document-scanner-to-pdf',
    displayPath: 'viralclipai.in/document-scanner-to-pdf',
  },
  signaturePng: {
    title: 'Image to PNG Converter (Plain & Transparent) | FastUtility',
    description:
      'Convert any JPG, JPEG, or WebP image to full-quality Plain PNG or Transparent PNG (remove white background) directly in your browser. 100% free, offline, and zero upload.',
    keywords:
      'image to png converter, plain png converter, transparent png maker, jpg to png, webp to png, remove white background png, offline png converter, viralclipai.in',
    canonicalPath: '/signature-transparent-png',
    displayPath: 'viralclipai.in/signature-transparent-png',
  },
  altCamScanner: {
    title: 'Free CamScanner Alternative Online (No Watermark & No App) | FastUtility',
    description:
      'Looking for a safe CamScanner alternative? Scan multi-page documents with B&W Scan & Magic Color filters directly in your browser. Zero watermark, no login, 100% offline privacy.',
    keywords:
      'camscanner alternative online free, browser document scanner no watermark, camscanner replacement india, camscanner web free pdf',
    canonicalPath: '/camscanner-alternative',
    displayPath: 'viralclipai.in/camscanner-alternative',
  },
  altAdobeScan: {
    title: 'Free Adobe Scan Alternative (No Sign-In & No Cloud Upload) | FastUtility',
    description:
      'Scan Aadhar, PAN & certificates to crisp A4 PDF without Adobe login or cloud uploads. 100% client-side HTML5 Canvas document scanner on FastUtility (viralclipai.in).',
    keywords:
      'adobe scan alternative online, pdf scanner without login, private document scanner browser, no cloud upload pdf scanner',
    canonicalPath: '/adobe-scan-alternative',
    displayPath: 'viralclipai.in/adobe-scan-alternative',
  },
  altMsLens: {
    title: 'Fast Microsoft Lens Alternative in Browser (Zero Storage Needed) | FastUtility',
    description:
      'Lightweight browser alternative to Microsoft Lens. Crop, rotate 90°, enhance notes & receipts, and export A4 PDFs or JPG/PNG instantly on any mobile or desktop browser.',
    keywords:
      'microsoft lens alternative browser, office lens web alternative, online notes scanner to pdf, lightweight pdf scanner',
    canonicalPath: '/microsoft-lens-alternative',
    displayPath: 'viralclipai.in/microsoft-lens-alternative',
  },
  altKaagaz: {
    title: 'Free Kaagaz Scanner Alternative (Unlimited Pages & No Ads) | FastUtility',
    description:
      'Indian browser alternative to Kaagaz Scanner app. Scan unlimited pages with mobile camera, reorder thumbnails, adjust brightness/contrast, and download clean A4 PDFs free.',
    keywords:
      'kaagaz scanner alternative online, indian document scanner web, free unlimited pdf scanner online, viralclipai scanner',
    canonicalPath: '/kaagaz-scanner-alternative',
    displayPath: 'viralclipai.in/kaagaz-scanner-alternative',
  },
  altTapScanner: {
    title: 'TapScanner Alternative Online (No Daily Limit & Clean A4 Export) | FastUtility',
    description:
      'Export crisp A4 PDFs and JPG/PNG pages with zero daily scan limits or subscription paywalls. Crop, rotate, and apply B&W Scan or Magic Color filters on FastUtility.',
    keywords:
      'tapscanner alternative free, unlimited scan to pdf browser, no daily limit document scanner, free pdf scanner online',
    canonicalPath: '/tapscanner-alternative',
    displayPath: 'viralclipai.in/tapscanner-alternative',
  },
  blogs: {
    title: '95+ Sarkari Exam, Document Scanner, Signature PNG & Land Guides | FastUtility',
    description:
      'FastUtility (viralclipai.in) Knowledge Base: Read 95+ unique Hinglish step-by-step guides across all 19 tools covering Signature PNG, Document Scanner, Corporate Invoices, Reels Safe Zone, UPSC, SSC, Land, Khatauni, GST, CV & Biodata.',
    keywords:
      'fastutility blogs 2027, viralclipai.in blogs 2027, signature transparent png guide, document scanner pdf guide, corporate invoice contractor guide, reels safe zone guide, youtube thumbnail size guide, sarkari exam photo size guide 2027, land area bigha khatauni guide',
    canonicalPath: '/blogs',
    displayPath: 'viralclipai.in/blogs',
  },
  blogPost: {
    title: 'Official Sarkari Exam, Land & Business Document Guide 2027 | FastUtility',
    description:
      'Step-by-step Hinglish guide 2027 with official portal dimensions, conversion tables, and instant browser-based utility tools on FastUtility (viralclipai.in).',
    keywords: 'fastutility blog 2027, viralclipai.in blog 2027, sarkari exam guide 2027, khatauni land guide',
    canonicalPath: '/blog',
    displayPath: 'viralclipai.in/blog',
  },
  about: {
    title: 'About Us – Privacy-First Browser Utility Hub | FastUtility',
    description:
      'Learn about FastUtility, offering 17 fast, 100% browser-native tools for corporate invoicing, GST billing, Land & Khatauni calculation, Sarkari exams, PDF documents, and social creators with complete client-side privacy.',
    keywords: 'about fastutility, browser utility hub india, client-side tools india, gst bill maker india',
    canonicalPath: '/about',
    displayPath: 'viralclipai.in/about',
  },
  contact: {
    title: 'Contact Us & Customer Support | FastUtility',
    description:
      'Need help with a tool or Razorpay PDF download on FastUtility (viralclipai.in)? Contact our support team at support@viralclipai.in.',
    keywords: 'contact fastutility, viralclipai.in support, support@viralclipai.in, razorpay pdf support',
    canonicalPath: '/contact',
    displayPath: 'viralclipai.in/contact',
  },
  privacy: {
    title: 'Privacy Policy — 100% Client-Side Browser Privacy | FastUtility',
    description:
      'Read the Privacy Policy for FastUtility (viralclipai.in). Your photos and details are processed locally in your browser and are never saved on our servers.',
    keywords: 'fastutility privacy policy, viralclipai.in privacy policy, browser-side processing, adsense privacy',
    canonicalPath: '/privacy-policy',
    displayPath: 'viralclipai.in/privacy-policy',
  },
  terms: {
    title: 'Terms & Conditions | FastUtility',
    description:
      'Terms and Conditions governing the use of FastUtility (viralclipai.in) online document, exam, billing, and creator utility tools.',
    keywords: 'fastutility terms and conditions, viralclipai.in terms',
    canonicalPath: '/terms',
    displayPath: 'viralclipai.in/terms',
  },
  refundPolicy: {
    title: 'Refund & Cancellation Policy (Razorpay PDF Downloads) | FastUtility',
    description:
      'Refund and Cancellation Policy for FastUtility (viralclipai.in) explaining instant digital PDF delivery for ₹19/₹49 Razorpay downloads and full refund eligibility.',
    keywords: 'fastutility refund policy, viralclipai.in refund policy, razorpay refund policy, digital pdf cancellation',
    canonicalPath: '/refund-policy',
    displayPath: 'viralclipai.in/refund-policy',
  },
};

const PATH_TO_ROUTE_MAP: Record<string, PageRoute> = {
  '/': 'home',
  '/photo-signature-resizer': 'resizer',
  '/name-date-on-photo-dop': 'dop',
  '/upi-qr-code-generator': 'qr',
  '/cash-memo-receipt-maker': 'cashmemo',
  '/sarkari-age-calculator': 'age',
  '/photo-book-pdf-maker': 'photopdf',
  '/professional-cv-maker': 'cv',
  '/gst-bill-maker': 'gst',
  '/gst-invoice-maker': 'gst',
  '/gst-bill': 'gst',
  '/gst-calculator-invoice': 'gstCalculator',
  '/gst-khata-book': 'gstKhataBook',
  '/khata-book': 'gstKhataBook',
  '/corporate-invoice-generator': 'corporateInvoice',
  '/marriage-biodata-maker': 'biodata',
  '/tools/reels-safe-zone-checker': 'reelsSafeZone',
  '/tools/youtube-thumbnail-downloader': 'ytThumbnail',
  '/tools/reels-script-timer': 'scriptTimer',
  '/tools/instagram-caption-formatter': 'igCaption',
  '/tools/stylish-font-bgmi-name-generator': 'stylishFont',
  '/land-area-converter': 'landConverter',
  '/area-converter': 'landConverter',
  '/land-converter': 'landConverter',
  '/khatauni-calculator': 'khatauni',
  '/khatauni': 'khatauni',
  '/land-blogs': 'landBlogs',
  '/document-scanner-to-pdf': 'docScanner',
  '/signature-transparent-png': 'signaturePng',
  '/camscanner-alternative': 'altCamScanner',
  '/adobe-scan-alternative': 'altAdobeScan',
  '/microsoft-lens-alternative': 'altMsLens',
  '/kaagaz-scanner-alternative': 'altKaagaz',
  '/tapscanner-alternative': 'altTapScanner',
  '/blogs': 'blogs',
  '/about': 'about',
  '/contact': 'contact',
  '/privacy-policy': 'privacy',
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/refund-policy': 'refundPolicy',
};

const ALIAS_PATHS = new Set<string>([
  '/gst-invoice-maker',
  '/gst-bill',
  '/khata-book',
  '/area-converter',
  '/land-converter',
  '/khatauni',
  '/privacy',
]);

/**
 * Parses the current browser URL path into a PageRoute and optional standalone blog slug.
 */
export function parseCurrentUrlRoute(): { page: PageRoute; blogSlug: string | null } {
  if (typeof window === 'undefined') {
    return { page: 'home', blogSlug: null };
  }
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const rawHash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();

  if (rawPath.startsWith('/blog/') || rawPath.startsWith('/blogs/')) {
    const slug = rawPath.replace(/^\/blogs?\//, '').trim();
    if (slug && getBlogBySlug(slug)) {
      return { page: 'blogPost', blogSlug: slug };
    }
    return { page: 'blogs', blogSlug: null };
  }

  if (
    (rawPath === '/gst-bill-maker' || rawPath === '/gst-invoice-maker' || rawPath === '/gst-bill') &&
    (rawHash === 'khata' || rawHash === 'khatabook')
  ) {
    return { page: 'gstKhataBook', blogSlug: null };
  }

  const matchedPage = PATH_TO_ROUTE_MAP[rawPath];
  if (matchedPage) {
    return { page: matchedPage, blogSlug: null };
  }
  return { page: 'home', blogSlug: null };
}

/**
 * Updates browser address bar URL without page reload so every page and blog has its own canonical URL.
 */
export function syncBrowserUrl(page: PageRoute, blogSlug?: string | null, replace = false) {
  if (typeof window === 'undefined') return;
  let targetPath = '/';
  if (page === 'blogPost' && blogSlug) {
    targetPath = `/blog/${blogSlug}`;
  } else if (PAGE_META_MAP[page]) {
    targetPath = PAGE_META_MAP[page].canonicalPath;
  }

  const currentPath = window.location.pathname;
  const normalizedCurrent = currentPath.replace(/\/+$/, '') || '/';
  const isAliasUrl =
    ALIAS_PATHS.has(normalizedCurrent) ||
    (page === 'blogPost' && currentPath.startsWith('/blogs/')) ||
    (page === 'gstKhataBook' && window.location.hash.includes('khata'));

  if (currentPath !== targetPath || isAliasUrl) {
    try {
      const targetUrl =
        page === 'gstCalculator' && window.location.hash
          ? `${targetPath}${window.location.hash}`
          : targetPath;
      if (replace || isAliasUrl) {
        window.history.replaceState({ page, blogSlug: blogSlug || null }, '', targetUrl);
      } else {
        window.history.pushState({ page, blogSlug: blogSlug || null }, '', targetUrl);
      }
      window.dispatchEvent(new Event('fastutility:routechange'));
    } catch {
      // Ignore history API restrictions in sandboxed environments
    }
  }
}

/**
 * Global helper to open any of the blogs on its own standalone page (/blog/<slug>)
 */
export function navigateToBlogPage(slug: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('fastutility:open-blog', {
      detail: { slug },
    })
  );
}

/**
 * Global helper to navigate to any tool or hub page
 */
export function navigateToPortalPage(page: PageRoute) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('fastutility:navigate-page', {
      detail: { page },
    })
  );
}

function setOrUpdateMeta(attr: 'name' | 'property', key: string, content: string) {
  const targetKey = key.toLowerCase();
  const allMatching = Array.from(document.head.querySelectorAll(`meta[${attr}]`)).filter(
    (meta) => (meta.getAttribute(attr) || '').toLowerCase() === targetKey
  );
  if (allMatching.length > 1) {
    for (let i = 1; i < allMatching.length; i++) {
      allMatching[i].remove();
    }
  }
  let el = allMatching[0] as HTMLMetaElement | undefined;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setOrUpdateCanonical(url: string) {
  const allMatching = document.querySelectorAll('link[rel="canonical"]');
  if (allMatching.length > 1) {
    for (let i = 1; i < allMatching.length; i++) {
      allMatching[i].remove();
    }
  }
  let link = allMatching[0] as HTMLLinkElement | undefined;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('fastutility:routechange'));
  }
}

function setSingleJsonLd(schemaObj: unknown) {
  const allScripts = document.querySelectorAll('script[type="application/ld+json"]');
  allScripts.forEach((s, idx) => {
    if (idx > 0) s.remove();
  });

  let primaryScript = allScripts[0] as HTMLScriptElement | undefined;
  if (!primaryScript) {
    primaryScript = document.createElement('script');
    primaryScript.type = 'application/ld+json';
    document.head.appendChild(primaryScript);
  }
  primaryScript.id = 'pseo-json-ld';
  primaryScript.textContent = JSON.stringify(schemaObj);
}

function deduplicateHeadMetaTags() {
  const allTitles = document.head.querySelectorAll('title');
  allTitles.forEach((t, idx) => {
    if (idx > 0) t.remove();
  });

  const allCanonicals = document.head.querySelectorAll('link[rel="canonical"]');
  allCanonicals.forEach((link, idx) => {
    if (idx > 0) link.remove();
  });

  const allLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
  allLdScripts.forEach((script, idx) => {
    if (idx > 0) script.remove();
  });

  const seenNames = new Set<string>();
  const seenProperties = new Set<string>();
  document.head.querySelectorAll('meta').forEach((meta) => {
    const name = meta.getAttribute('name');
    const prop = meta.getAttribute('property');
    if (name) {
      const normalized = name.toLowerCase();
      if (seenNames.has(normalized)) {
        meta.remove();
        return;
      }
      seenNames.add(normalized);
    }
    if (prop) {
      const normalized = prop.toLowerCase();
      if (seenProperties.has(normalized)) {
        meta.remove();
        return;
      }
      seenProperties.add(normalized);
    }
  });
}

export function applyPageSeoMeta(
  page: PageRoute,
  activeBlog?: ToolBlogItem | null,
  extraFaqs?: { question: string; answer: string }[]
) {
  deduplicateHeadMetaTags();

  if (activeBlog) {
    const blogTitle = activeBlog.metaTitle || `${activeBlog.title} | FastUtility`;
    const blogDesc = activeBlog.metaDescription || activeBlog.excerpt;
    const blogKeywords = `fastutility 2027, viralclipai.in, ${activeBlog.targetExamOrUseCase} 2027, ${activeBlog.category}, ${activeBlog.toolName}, ${activeBlog.requiredSpecs.dimensions}, ${activeBlog.requiredSpecs.fileSize}`;
    const canonicalUrl = `${PRIMARY_ORIGIN}/blog/${activeBlog.slug}`;
    const toolPath = PAGE_META_MAP[activeBlog.toolId]?.canonicalPath || '/';

    document.title = blogTitle;
    setOrUpdateMeta('name', 'description', blogDesc);
    setOrUpdateMeta('name', 'keywords', blogKeywords);
    setOrUpdateMeta('property', 'og:title', blogTitle);
    setOrUpdateMeta('property', 'og:description', blogDesc);
    setOrUpdateMeta('property', 'og:type', 'article');
    setOrUpdateMeta('property', 'og:url', canonicalUrl);
    setOrUpdateMeta('property', 'og:site_name', BRAND_NAME);
    setOrUpdateMeta('property', 'og:image', `${PRIMARY_ORIGIN}/logo.png`);
    setOrUpdateMeta('name', 'twitter:card', 'summary_large_image');
    setOrUpdateMeta('name', 'twitter:title', blogTitle);
    setOrUpdateMeta('name', 'twitter:description', blogDesc);
    setOrUpdateMeta('name', 'twitter:image', `${PRIMARY_ORIGIN}/logo.png`);
    setOrUpdateCanonical(canonicalUrl);

    setSingleJsonLd([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: activeBlog.title,
        description: blogDesc,
        datePublished: activeBlog.date,
        author: {
          '@type': 'Organization',
          name: BRAND_NAME,
          url: PRIMARY_ORIGIN,
        },
        publisher: {
          '@type': 'Organization',
          name: BRAND_NAME,
          url: PRIMARY_ORIGIN,
        },
        mainEntityOfPage: canonicalUrl,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'FastUtility Home',
            item: PRIMARY_ORIGIN,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'All Hinglish Guides',
            item: `${PRIMARY_ORIGIN}/blogs`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: activeBlog.toolName,
            item: `${PRIMARY_ORIGIN}${toolPath}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: activeBlog.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: getToolBlogFaqs(activeBlog).map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ]);
    return;
  }

  const config = PAGE_META_MAP[page] || PAGE_META_MAP.home;
  const canonicalUrl =
    config.canonicalPath === '/' ? `${PRIMARY_ORIGIN}/` : `${PRIMARY_ORIGIN}${config.canonicalPath}`;

  document.title = config.title;
  setOrUpdateMeta('name', 'description', config.description);
  setOrUpdateMeta('name', 'keywords', config.keywords);
  setOrUpdateMeta('property', 'og:title', config.title);
  setOrUpdateMeta('property', 'og:description', config.description);
  setOrUpdateMeta('property', 'og:type', 'website');
  setOrUpdateMeta('property', 'og:url', canonicalUrl);
  setOrUpdateMeta('property', 'og:site_name', BRAND_NAME);
  setOrUpdateMeta('property', 'og:image', `${PRIMARY_ORIGIN}/logo.png`);
  setOrUpdateMeta('name', 'twitter:card', 'summary_large_image');
  setOrUpdateMeta('name', 'twitter:title', config.title);
  setOrUpdateMeta('name', 'twitter:description', config.description);
  setOrUpdateMeta('name', 'twitter:image', `${PRIMARY_ORIGIN}/logo.png`);
  setOrUpdateCanonical(canonicalUrl);

  const jsonLdSchemas: unknown[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND_NAME,
      url: PRIMARY_ORIGIN,
      logo: `${PRIMARY_ORIGIN}/logo-mark.png`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND_NAME,
      alternateName: 'FastUtility Online Tools',
      url: PRIMARY_ORIGIN,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: config.title,
      url: canonicalUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      description: config.description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement:
        page === 'home'
          ? [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'FastUtility',
                item: PRIMARY_ORIGIN,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'FastUtility',
                item: PRIMARY_ORIGIN,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: config.title.split(' | ')[0],
                item: canonicalUrl,
              },
            ],
    },
  ];

  // Attach FAQPage Schema for Home, Land/Khatauni, GST, Creator, and SeoSection Tool pages
  const faqEntries: { question: string; answer: string }[] | null =
    page in CREATOR_TOOLS_SEO_DATA
      ? CREATOR_TOOLS_SEO_DATA[page as CreatorToolRouteId].faqs
      : page === 'landConverter'
      ? LAND_CONVERTER_FAQS
      : page === 'khatauni'
      ? KHATAUNI_FAQS
      : page === 'gst'
      ? GST_INVOICE_FAQS.map((f) => ({ question: f.q, answer: f.a }))
      : page === 'gstKhataBook'
      ? KHATA_BOOK_FAQS.map((f) => ({ question: f.q, answer: f.a }))
      : page === 'home'
      ? HOME_FAQS
      : extraFaqs && extraFaqs.length > 0
      ? extraFaqs
      : null;

  if (faqEntries && faqEntries.length > 0) {
    jsonLdSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqEntries.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  setSingleJsonLd(jsonLdSchemas);
}

/**
 * Unified head meta updater for sub-views with dynamic categories (e.g. GST calculator)
 * so every page uses the exact same deduplication, OG/Twitter image, and JSON-LD pipeline.
 */
export function applyCustomSeoMeta(params: {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  jsonLdSchemas: unknown[];
}) {
  deduplicateHeadMetaTags();

  const canonicalUrl =
    params.canonicalPath === '/'
      ? `${PRIMARY_ORIGIN}/`
      : `${PRIMARY_ORIGIN}${params.canonicalPath}`;

  document.title = params.title;
  setOrUpdateMeta('name', 'description', params.description);
  setOrUpdateMeta('name', 'keywords', params.keywords);
  setOrUpdateMeta('property', 'og:title', params.title);
  setOrUpdateMeta('property', 'og:description', params.description);
  setOrUpdateMeta('property', 'og:type', 'website');
  setOrUpdateMeta('property', 'og:url', canonicalUrl);
  setOrUpdateMeta('property', 'og:site_name', BRAND_NAME);
  setOrUpdateMeta('property', 'og:image', `${PRIMARY_ORIGIN}/logo.png`);
  setOrUpdateMeta('name', 'twitter:card', 'summary_large_image');
  setOrUpdateMeta('name', 'twitter:title', params.title);
  setOrUpdateMeta('name', 'twitter:description', params.description);
  setOrUpdateMeta('name', 'twitter:image', `${PRIMARY_ORIGIN}/logo.png`);
  setOrUpdateCanonical(canonicalUrl);
  setSingleJsonLd([
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND_NAME,
      url: PRIMARY_ORIGIN,
      logo: `${PRIMARY_ORIGIN}/logo-mark.png`,
    },
    ...params.jsonLdSchemas,
  ]);
}
