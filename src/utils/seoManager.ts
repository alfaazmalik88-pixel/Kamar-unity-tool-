import { PageRoute } from '../App';
import { ToolBlogItem, getBlogBySlug } from '../data/toolBlogs';
import { CREATOR_TOOLS_SEO_DATA, CreatorToolRouteId } from '../data/creatorToolsSeoData';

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
    title: 'FastUtility – Free GST Bill Maker, Sarkari Exam & PDF Tools 2027',
    description:
      'FastUtility offers 14 fast browser-native tools for 2027: GST Bill Maker PDF, Passport Photo & Signature Resizer (20KB-50KB), Shaadi Bio-Data PDF, ATS Resume Builder, UPI QR & Cash Memo Maker.',
    keywords:
      'fastutility, gst bill maker online 2027, gst invoice generator pdf 2027, sarkari exam tools 2027, photo resizer 20kb 50kb 2027, signature resizer 10kb 20kb 2027, name date on photo dop maker 2027, upi qr code generator 2027, cash memo maker 2027, age calculator 2027, cv maker 2027, shaadi biodata maker 2027',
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
  biodata: {
    title: 'Free Shaadi Bio-Data Maker Online PDF 2027 | FastUtility',
    description:
      'Shadi aur rishte ke liye royal Hindu (Shree Ganeshay Namah), Islamic (Bismillah) aur Modern matrimonial bio-data banayein with Kundali, Gotra & 1-page HD A4 PDF on FastUtility (viralclipai.in) 2027.',
    keywords:
      'fastutility biodata maker, viralclipai.in shaadi biodata, marriage biodata maker online 2027, shadi biodata format pdf 2027, hindu matrimonial biodata with kundali 2027, islamic nikah biodata format 2027',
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
  blogs: {
    title: '50 Sarkari Exam, Business & Creator Hinglish Guides 2027 | FastUtility',
    description:
      'FastUtility (viralclipai.in) Knowledge Base 2027: Read 50 unique Hinglish step-by-step guides covering UPSC, SSC, IBPS, Railway photo/signature specs, DOP rules, UPI QR codes, Cash Memos, GST billing, CV, Biodata & Creator Tools.',
    keywords:
      'fastutility blogs 2027, viralclipai.in blogs 2027, sarkari exam photo size guide 2027, ssc dop rules hinglish 2027, upi qr code guide 2027, gst invoice rules india 2027, shadi biodata tips 2027',
    canonicalPath: '/blogs',
    displayPath: 'viralclipai.in/blogs',
  },
  blogPost: {
    title: 'Official Sarkari Exam & Business Document Guide 2027 | FastUtility',
    description:
      'Step-by-step Hinglish guide 2027 with official portal dimensions, KB size limits, and instant browser-based formatting tools on FastUtility (viralclipai.in).',
    keywords: 'fastutility blog 2027, viralclipai.in blog 2027, sarkari exam guide 2027, document specifications 2027',
    canonicalPath: '/blogs',
    displayPath: 'viralclipai.in/blog',
  },
  about: {
    title: 'About Us – Privacy-First Browser Utility Hub | FastUtility',
    description:
      'Learn about FastUtility, offering 14 fast, 100% browser-native tools for GST billing, Sarkari exams, PDF documents, and social creators with complete client-side privacy.',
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
  '/gst-calculator-invoice': 'gst',
  '/marriage-biodata-maker': 'biodata',
  '/tools/reels-safe-zone-checker': 'reelsSafeZone',
  '/tools/youtube-thumbnail-downloader': 'ytThumbnail',
  '/tools/reels-script-timer': 'scriptTimer',
  '/tools/instagram-caption-formatter': 'igCaption',
  '/tools/stylish-font-bgmi-name-generator': 'stylishFont',
  '/blogs': 'blogs',
  '/about': 'about',
  '/contact': 'contact',
  '/privacy-policy': 'privacy',
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/refund-policy': 'refundPolicy',
};

/**
 * Parses the current browser URL path into a PageRoute and optional standalone blog slug.
 */
export function parseCurrentUrlRoute(): { page: PageRoute; blogSlug: string | null } {
  if (typeof window === 'undefined') {
    return { page: 'home', blogSlug: null };
  }
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (rawPath.startsWith('/blog/') || rawPath.startsWith('/blogs/')) {
    const slug = rawPath.replace(/^\/blogs?\//, '').trim();
    if (slug && getBlogBySlug(slug)) {
      return { page: 'blogPost', blogSlug: slug };
    }
    return { page: 'blogs', blogSlug: null };
  }
  const matchedPage = PATH_TO_ROUTE_MAP[rawPath];
  if (matchedPage) {
    return { page: matchedPage, blogSlug: null };
  }
  return { page: 'home', blogSlug: null };
}

/**
 * Updates browser address bar URL without page reload so every page and blog has its own URL.
 */
export function syncBrowserUrl(page: PageRoute, blogSlug?: string | null, replace = false) {
  if (typeof window === 'undefined') return;
  let targetPath = '/';
  if (page === 'blogPost' && blogSlug) {
    targetPath = `/blog/${blogSlug}`;
  } else if (page === 'gst' && window.location.pathname === '/gst-calculator-invoice') {
    targetPath = '/gst-calculator-invoice';
  } else if (PAGE_META_MAP[page]) {
    targetPath = PAGE_META_MAP[page].canonicalPath;
  }
  if (window.location.pathname !== targetPath) {
    try {
      if (replace) {
        window.history.replaceState({ page, blogSlug: blogSlug || null }, '', targetPath);
      } else {
        window.history.pushState({ page, blogSlug: blogSlug || null }, '', targetPath);
      }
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
  const allMatching = document.querySelectorAll(`meta[${attr}="${key}"]`);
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

export function applyPageSeoMeta(page: PageRoute, activeBlog?: ToolBlogItem | null) {
  if (activeBlog) {
    const blogTitle = `${activeBlog.title} | FastUtility`;
    const blogDesc = activeBlog.excerpt;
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
    setOrUpdateMeta('name', 'twitter:card', 'summary_large_image');
    setOrUpdateMeta('name', 'twitter:title', blogTitle);
    setOrUpdateMeta('name', 'twitter:description', blogDesc);
    setOrUpdateCanonical(canonicalUrl);

    setSingleJsonLd([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: activeBlog.title,
        description: activeBlog.excerpt,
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
            name: '45 Exam & Business Guides',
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
  setOrUpdateMeta('name', 'twitter:card', 'summary_large_image');
  setOrUpdateMeta('name', 'twitter:title', config.title);
  setOrUpdateMeta('name', 'twitter:description', config.description);
  setOrUpdateCanonical(canonicalUrl);

  const jsonLdSchemas: unknown[] = [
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

  // Attach FAQPage Schema for dedicated Creator & Social Media Tool pages
  if (page in CREATOR_TOOLS_SEO_DATA) {
    const creatorSeo = CREATOR_TOOLS_SEO_DATA[page as CreatorToolRouteId];
    jsonLdSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: creatorSeo.faqs.map((faq) => ({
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
