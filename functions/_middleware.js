/**
 * Cloudflare Pages Middleware: Edge Route-Aware SEO Meta Tag Rewriter
 * Ensures Googlebot, WhatsApp, Facebook, Telegram, and Twitter always receive
 * fresh, route-specific FastUtility meta tags (especially for /gst-bill-maker)
 * directly in the raw HTML response before client-side JavaScript executes.
 */

const ORIGIN = 'https://viralclipai.in';

const ROUTE_META = {
  '/': {
    title: 'FastUtility – Free GST Bill Maker, Sarkari Exam & PDF Tools 2027',
    description:
      'FastUtility offers 14 fast browser-native tools for 2027: GST Bill Maker PDF, Passport Photo & Signature Resizer (20KB-50KB), Shaadi Bio-Data PDF, ATS Resume Builder, UPI QR & Cash Memo Maker.',
    keywords:
      'fastutility, gst bill maker online 2027, gst invoice generator pdf 2027, sarkari exam tools 2027, photo resizer 20kb 50kb 2027, shaadi biodata maker pdf 2027, resume builder 2027',
    canonical: `${ORIGIN}/`,
  },
  '/gst-bill-maker': {
    title: 'GST Bill Maker Online PDF – Free GST Tax Invoice Generator 2027 | FastUtility',
    description:
      'Create professional A4 GST Tax Invoice & Bill PDF online with automatic CGST, SGST & IGST calculation, HSN codes, and 20 business bill themes on FastUtility. No login required.',
    keywords:
      'gst bill maker online 2027, gst invoice generator pdf 2027, free gst bill format a4 2027, cgst sgst igst tax invoice maker, fastutility gst bill maker, hsn code gst calculator',
    canonical: `${ORIGIN}/gst-bill-maker`,
  },
  '/gst-invoice-maker': {
    title: 'GST Bill Maker Online PDF – Free GST Tax Invoice Generator 2027 | FastUtility',
    description:
      'Create professional A4 GST Tax Invoice & Bill PDF online with automatic CGST, SGST & IGST calculation, HSN codes, and 20 business bill themes on FastUtility. No login required.',
    keywords:
      'gst bill maker online 2027, gst invoice generator pdf 2027, free gst bill format a4 2027, cgst sgst igst tax invoice maker, fastutility gst bill maker',
    canonical: `${ORIGIN}/gst-bill-maker`,
  },
  '/gst-bill': {
    title: 'GST Bill Maker Online PDF – Free GST Tax Invoice Generator 2027 | FastUtility',
    description:
      'Create professional A4 GST Tax Invoice & Bill PDF online with automatic CGST, SGST & IGST calculation, HSN codes, and 20 business bill themes on FastUtility. No login required.',
    keywords:
      'gst bill maker online 2027, gst invoice generator pdf 2027, free gst bill format a4 2027, cgst sgst igst tax invoice maker',
    canonical: `${ORIGIN}/gst-bill-maker`,
  },
  '/gst-calculator-invoice': {
    title: 'GST Calculator & Tax Invoice Generator PDF 2027 | FastUtility',
    description:
      'Calculate Inclusive & Exclusive GST across 5%, 12%, 18% and 28% slabs with CGST/SGST/IGST split, HSN code lookup, and A4 GST Bill PDF export on FastUtility.',
    keywords:
      'gst calculator india 2027, gst bill maker online 2027, cgst sgst igst calculator, hsn code gst rate lookup, fastutility gst calculator',
    canonical: `${ORIGIN}/gst-calculator-invoice`,
  },
  '/marriage-biodata-maker': {
    title: 'Free Shaadi Bio-Data Maker Online PDF 2027 | FastUtility',
    description:
      'Create traditional Hindu, Islamic, and Modern marriage bio-data PDFs with Kundali, Gotra, and 1-page HD A4 templates on FastUtility. Instant preview & download.',
    keywords:
      'shaadi biodata maker online 2027, marriage biodata format pdf 2027, hindu biodata maker, muslim nikah biodata pdf, fastutility biodata',
    canonical: `${ORIGIN}/marriage-biodata-maker`,
  },
  '/professional-cv-maker': {
    title: 'Professional CV & ATS Resume Builder Online PDF 2027 | FastUtility',
    description:
      'Build ATS-friendly 1-page A4 resumes for freshers and professionals on FastUtility. Free clean Black & White laser format and designer color PDF themes.',
    keywords:
      'ats resume builder online 2027, free cv maker pdf india 2027, fresher resume format a4, fastutility resume builder',
    canonical: `${ORIGIN}/professional-cv-maker`,
  },
  '/photo-signature-resizer': {
    title: 'Photo & Signature Resizer (20KB–50KB & 10KB–20KB) 2027 | FastUtility',
    description:
      'Resize passport photos to 20KB-50KB (3.5x4.5cm) and signatures to 10KB-20KB for SSC, UPSC, IBPS, Railway & State PSC exam forms directly in your browser on FastUtility.',
    keywords:
      'photo resizer 20kb to 50kb 2027, signature resizer 10kb to 20kb 2027, ssc upsc photo compressor, fastutility resizer',
    canonical: `${ORIGIN}/photo-signature-resizer`,
  },
  '/name-date-on-photo-dop': {
    title: 'Name & Date on Photo Maker (DOP) for SSC & UPSC 2027 | FastUtility',
    description:
      'Add candidate full name and Date of Photo (DD-MM-YYYY) on a clean white bottom strip under 50KB JPG for SSC, UPSC & Govt exams on FastUtility.',
    keywords:
      'name and date on photo maker 2027, dop photo maker online, ssc photo with date generator, fastutility dop',
    canonical: `${ORIGIN}/name-date-on-photo-dop`,
  },
  '/upi-qr-code-generator': {
    title: 'UPI QR Code Generator (No Expiry) – Shop, URL & Text 2027 | FastUtility',
    description:
      'Generate no-expiry UPI payment QR codes for Google Pay, PhonePe, Paytm & BHIM plus Website URL QR codes in high-resolution PNG and SVG on FastUtility.',
    keywords:
      'upi qr code generator 2027, shop payment qr standee maker, custom amount upi qr, fastutility qr generator',
    canonical: `${ORIGIN}/upi-qr-code-generator`,
  },
  '/cash-memo-receipt-maker': {
    title: 'Cash Memo & Non-GST Retail Receipt Maker (A4 & 80mm POS) 2027 | FastUtility',
    description:
      'Generate instant Non-GST Cash Memos and shop estimates with auto-total, Rupees in Words, A4/80mm thermal PDF & WhatsApp sharing on FastUtility.',
    keywords:
      'cash memo maker online 2027, non gst bill generator pdf, kacha bill format, 80mm thermal receipt maker',
    canonical: `${ORIGIN}/cash-memo-receipt-maker`,
  },
  '/sarkari-age-calculator': {
    title: 'Sarkari Exam Age Calculator & Cutoff Eligibility Checker 2027 | FastUtility',
    description:
      'Calculate exact age in years, months, and days on UPSC, SSC, IBPS, Railway & Police cutoff dates with category relaxation check on FastUtility.',
    keywords:
      'sarkari exam age calculator 2027, ssc upsc age eligibility checker, age cutoff calculator india',
    canonical: `${ORIGIN}/sarkari-age-calculator`,
  },
  '/photo-book-pdf-maker': {
    title: 'Photo Book PDF Maker – Merge Multiple Photos to A4 PDF 2027 | FastUtility',
    description:
      'Combine multiple photos, marksheets, and documents into a clean printable A4 PDF booklet directly inside your browser on FastUtility.',
    keywords:
      'photo to pdf maker online 2027, merge multiple photos into pdf, jpg to a4 pdf free',
    canonical: `${ORIGIN}/photo-book-pdf-maker`,
  },
  '/tools/reels-safe-zone-checker': {
    title: 'Instagram Reels & YouTube Shorts Safe-Zone Checker 2027 | FastUtility',
    description:
      'Preview Instagram Reels, YouTube Shorts, and TikTok UI overlay safe zones on 9:16 images and video frames directly in your browser on FastUtility.',
    keywords:
      'reels safe zone checker 2027, youtube shorts safe area overlay, 9:16 video safe zone tool',
    canonical: `${ORIGIN}/tools/reels-safe-zone-checker`,
  },
  '/tools/youtube-thumbnail-downloader': {
    title: 'YouTube HD Thumbnail Downloader (1280x720 MaxRes & Shorts) | FastUtility',
    description:
      'Extract and download Max Resolution HD (1280x720), SD, and HQ thumbnails from any YouTube video or Shorts URL instantly on FastUtility.',
    keywords:
      'youtube thumbnail downloader hd, download youtube shorts thumbnail, 1280x720 thumbnail saver',
    canonical: `${ORIGIN}/tools/youtube-thumbnail-downloader`,
  },
  '/tools/reels-script-timer': {
    title: 'Reels & Shorts Script Timer – Voiceover Duration Calculator | FastUtility',
    description:
      'Calculate exact speaking duration in seconds for Hindi, Hinglish, and English Reels & Shorts scripts with live WPM pacing on FastUtility.',
    keywords:
      'reels script timer, voiceover duration calculator, speech length timer wpm',
    canonical: `${ORIGIN}/tools/reels-script-timer`,
  },
  '/tools/instagram-caption-formatter': {
    title: 'Instagram Caption & Bio Line-Break Formatter | FastUtility',
    description:
      'Add clean invisible line breaks to Instagram captions and bios so paragraphs never collapse when pasted, with live character counters on FastUtility.',
    keywords:
      'instagram caption line break formatter, invisible space instagram bio, ig paragraph spacer',
    canonical: `${ORIGIN}/tools/instagram-caption-formatter`,
  },
  '/tools/stylish-font-bgmi-name-generator': {
    title: 'Instagram & BGMI Stylish Font Name Generator (30 Fonts) | FastUtility',
    description:
      'Generate 30 stylish Unicode fonts, Instagram bio styles, and 1-tap BGMI Pro Name Frames with instant copy on FastUtility.',
    keywords:
      'instagram stylish font generator, bgmi stylish name generator, unicode fancy bio fonts',
    canonical: `${ORIGIN}/tools/stylish-font-bgmi-name-generator`,
  },
  '/blogs': {
    title: '45 Sarkari Exam & Business Hinglish Guides 2027 | FastUtility',
    description:
      'Read 45 step-by-step Hinglish guides for UPSC/SSC photo & DOP specs, GST billing, UPI QR codes, Cash Memos, ATS resumes, and Shaadi bio-data on FastUtility.',
    keywords:
      'fastutility guides 2027, gst invoice rules india, sarkari exam photo guide, shadi biodata tips',
    canonical: `${ORIGIN}/blogs`,
  },
  '/about': {
    title: 'About Us – Privacy-First Browser Utility Hub | FastUtility',
    description:
      'Learn about FastUtility, offering 14 fast, 100% browser-native tools for GST billing, Sarkari exams, PDF documents, and social creators.',
    keywords: 'about fastutility, browser utility tools india',
    canonical: `${ORIGIN}/about`,
  },
  '/contact': {
    title: 'Contact Us & Customer Support | FastUtility',
    description:
      'Need help with a tool or Razorpay PDF download on FastUtility? Reach our support team at kamarpathan0786@gmail.com.',
    keywords: 'contact fastutility, fastutility support email',
    canonical: `${ORIGIN}/contact`,
  },
  '/privacy-policy': {
    title: 'Privacy Policy – 100% Client-Side Browser Privacy | FastUtility',
    description:
      'Read the Privacy Policy for FastUtility. Your files and document details are processed locally in your browser and are never saved on our servers.',
    keywords: 'fastutility privacy policy, browser privacy',
    canonical: `${ORIGIN}/privacy-policy`,
  },
  '/terms': {
    title: 'Terms & Conditions | FastUtility',
    description:
      'Terms and Conditions governing the use of FastUtility online GST billing, document, exam, and creator tools.',
    keywords: 'fastutility terms and conditions',
    canonical: `${ORIGIN}/terms`,
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy (Razorpay PDF Downloads) | FastUtility',
    description:
      'Refund and Cancellation Policy for FastUtility explaining instant digital PDF delivery for ₹19/₹49 Razorpay downloads.',
    keywords: 'fastutility refund policy, razorpay digital pdf refund',
    canonical: `${ORIGIN}/refund-policy`,
  },
};

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  // Skip API endpoints and static asset files
  if (
    pathname.startsWith('/api/') ||
    /\.(js|mjs|css|png|jpe?g|webp|gif|svg|ico|xml|txt|json|woff2?|ttf|map)$/i.test(pathname)
  ) {
    return context.next();
  }

  const response = await context.next();
  const contentType = response.headers.get('Content-Type') || '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const meta = ROUTE_META[pathname] || {
    ...ROUTE_META['/'],
    canonical: `${ORIGIN}${pathname === '/' ? '/' : pathname}`,
  };

  const rewriter = new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[name="keywords"]', {
      element(el) {
        el.setAttribute('content', meta.keywords);
      },
    })
    .on('meta[name="author"]', {
      element(el) {
        el.setAttribute('content', 'FastUtility');
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', meta.canonical);
      },
    })
    .on('meta[property="og:site_name"]', {
      element(el) {
        el.setAttribute('content', 'FastUtility');
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', meta.canonical);
      },
    });

  const rewritten = rewriter.transform(response);
  const newHeaders = new Headers(rewritten.headers);
  newHeaders.set('Cache-Control', 'public, max-age=0, must-revalidate');

  return new Response(rewritten.body, {
    status: rewritten.status,
    statusText: rewritten.statusText,
    headers: newHeaders,
  });
}
