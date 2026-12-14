import React, { useEffect } from 'react';
import type { GSTCategory } from '../types/gst';

interface SEOMetadataProps {
  category: GSTCategory;
  activeView: 'calculator' | 'invoice' | 'khatabook';
}

export const CALCULATOR_FAQS = [
  {
    q: 'Kya is online vyapar calculator par hisab karte samay mera data kisi server par save hota hai?',
    a: 'Nahi, BillVyapar Online Calculator 100% client-side browser me execute hota hai. Aapka koi bhi personal rate, profit-loss margin ya dukandar hisab server par save nahi hota. Aapka commercial data poori tarah se private rehta hai.',
  },
  {
    q: 'Retail profit margin aur markup percentage calculator kaise kaam karta hai?',
    a: 'Retail profit margin bikri mulya (Selling Price) par compute hota hai [(Selling Price - Cost Price) ÷ Selling Price × 100], jabki markup kharid lagat (Cost Price) par calculate hota hai. Yeh tool commercial rounding rules aur intra/inter-state GST bifurcations ke sath exact margin nikal kar deta hai.',
  },
  {
    q: 'Kya yeh free shop calculation tool mobile aur desktop dono par tezi se chalta hai?',
    a: 'Ji haan! Yeh web tool bina kisi app install kiye kisi bhi smartphone, iPhone ya PC desktop browser par lightweight aur fast load hota hai, jisse dukandaar counter par bina ruke instant calculation kar sakte hain.',
  },
];

export const GST_INVOICE_FAQS = [
  {
    q: 'CGST, SGST aur IGST kab aur kaise lagta hai?',
    a: 'Apne hi rajya (State) ke andar saman bechne par kul tax aadha-aadha CGST aur SGST me banta hai (jaise 18% me se 9% CGST + 9% SGST). Dusre rajya me saman bechne par poora tax IGST ke roop me lagta hai.',
  },
  {
    q: 'Kya bina GST number (GSTIN) ke bhi online GST bill generator se bill banaya ja sakta hai?',
    a: 'Haan! Agar aapka turnover GST registration limit se kam hai ya saman GST-exempt hai, toh aap GSTIN field khali chhodkar Unregistered Person (URP) ke liye Bill of Supply ya valid estimate invoice A4 PDF format me generate kar sakte hain.',
  },
  {
    q: 'Kya is generator se banaya gaya A4 PDF bill dukaan aur audit ke liye kanoonan legal hai?',
    a: 'Ji bilkul! Yeh tool GST Law ke standard format ke mutabik A4 PDF tax invoice banata hai jisme Seller details, Customer info, HSN code, Tax bifurcation aur Authorised Signatory shamil hota hai jo tax audit aur official records ke liye poori tarah se legal hai.',
  },
  {
    q: 'Kya bill banane ke liye login zaroori hai aur save kiya gaya bill kahan save rehta hai?',
    a: 'Nahi, isme kisi login ya account ki zaroorat nahi hai. Poora data 100% aapke phone ya computer browser storage me offline save rehta hai. Aap jab chahein purane bills load kar sakte hain aur unka JSON backup bhi download kar sakte hain.',
  },
];

export const KHATA_BOOK_FAQS = [
  {
    q: 'WhatsApp khata reminder tool kaise kaam karta hai aur kya iski koi fees hai?',
    a: 'Yeh 100% free online udhar khata tool hai. Grahak ke khate ke samne "WhatsApp" ya "Copy SMS" button dabane par aapka dukan ka naam, grahak ka baaki hisab aur tarikh ka ready-made message ban jata hai jisse bina kisi monthly fee ke aap seedhe reminder bhej sakte hain.',
  },
  {
    q: 'Bina kisi cloud database ke mera grahak udhar hisab surakshit kaise rehta hai?',
    a: 'Aapka sara khata data aapke device ke browser storage me locally save hota hai. Extra safety ke liye isme "Save Khata", "Backup File (JSON)" aur "Restore" ka option diya gaya hai. Vyapari salah: Hafte mein ek baar Backup download karke apne WhatsApp par bhej lein, taaki phone khone ya badalne par hisaab safe rahe.',
  },
  {
    q: 'Kya is free credit debit book me saman (items) add karne aur sankhya ghatane-badhane ki suvidha hai?',
    a: 'Haan! Transaction add ya edit karte samay aap saman ka naam, unit (Kg, Pcs, Ltr, Bori aadi), rate aur quantity darj kar sakte hain. Isme diye gaye [-] aur [+] buttons se aap matra ko 1-tap me ghatayein ya badhayein sakte hain aur purani kisi bhi entry ko jab chahein edit kar sakte hain.',
  },
];

export const SEOMetadata: React.FC<SEOMetadataProps> = ({ category, activeView }) => {
  useEffect(() => {
    // Helper to update or create meta tags (ensuring zero duplicates)
    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      const allElements = document.querySelectorAll(`meta[${attr}="${key}"]`);
      if (allElements.length > 1) {
        for (let i = 1; i < allElements.length; i++) {
          allElements[i].remove();
        }
      }
      let element = allElements[0];
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper for canonical link (ensuring zero duplicates)
    const setCanonicalLink = (url: string) => {
      const allCanonicals = document.querySelectorAll('link[rel="canonical"]');
      if (allCanonicals.length > 1) {
        for (let i = 1; i < allCanonicals.length; i++) {
          allCanonicals[i].remove();
        }
      }
      let canonicalLink = allCanonicals[0];
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', url);
    };

    let pageTitle = '';
    let metaDescription = '';
    let metaKeywords = '';
    let canonicalUrl = '';
    let appName = '';
    let appDescription = '';
    let faqsList: { q: string; a: string }[] = [];
    let breadcrumbName = '';

    const baseOrigin = 'https://viralclipai.in';

    if (activeView === 'khatabook') {
      // PAGE 3: KHATA BOOK
      pageTitle = 'Online Udhar Khata Book & WhatsApp Reminder Tool | FastUtility';
      metaDescription =
        'FastUtility (viralclipai.in): Free online udhar khata book and credit debit ledger for shopkeepers. Track customer balances, add/edit goods, send 1-click WhatsApp reminders with 100% offline privacy.';
      metaKeywords =
        'fastutility khata book 2027, viralclipai.in khata book, online udhar khata free 2027, WhatsApp khata reminder tool 2027, free credit debit book for shopkeeper';
      canonicalUrl = `${baseOrigin}/gst-calculator-invoice`;
      appName = 'FastUtility Online Udhar Khata Book';
      appDescription =
        'Free digital credit debit bahi khata with 1-click WhatsApp reminders, itemized goods management, and 100% offline device storage.';
      faqsList = KHATA_BOOK_FAQS;
      breadcrumbName = 'Udhar Khata Book';
    } else if (activeView === 'invoice') {
      // PAGE 2: GST INVOICE
      pageTitle = 'Free GST Invoice Generator Online – A4 Tax Bill Maker PDF | FastUtility';
      metaDescription =
        'FastUtility (viralclipai.in): Online GST invoice generator for small shops. Create professional A4 PDF bills with CGST, SGST, IGST tax breakdown or make bills without GST number.';
      metaKeywords =
        'fastutility gst invoice 2027, viralclipai.in gst invoice, free GST invoice generator online 2027, CGST SGST bill format PDF 2027, online GST bill maker 2027';
      canonicalUrl = `${baseOrigin}/gst-calculator-invoice`;
      appName = 'FastUtility GST Invoice Generator';
      appDescription =
        'Instant professional A4 GST invoice and bill generator with auto tax splitting, offline save, and instant PDF download.';
      faqsList = GST_INVOICE_FAQS;
      breadcrumbName = 'GST Invoice Generator';
    } else {
      // PAGE 1: CALCULATOR
      const hsnList = category.hsnCodeList.slice(0, 4).map(h => `HSN ${h.code}`).join(', ');
      pageTitle = `${category.title} – Online Vyapar & GST Calculator | FastUtility`;
      metaDescription = category.metaDescription;
      metaKeywords = `fastutility 2027, viralclipai.in, ${category.title.toLowerCase()} 2027, ${category.slug.replace(/-/g, ' ')}, ${hsnList}, ${category.defaultGSTRate}% GST calculator 2027`;
      canonicalUrl = `${baseOrigin}/gst-calculator-invoice`;
      appName = `FastUtility – ${category.title}`;
      appDescription = category.metaDescription;
      faqsList = [
        ...CALCULATOR_FAQS,
        ...category.faqs.map(f => ({ q: f.question, a: f.answer })),
      ];
      breadcrumbName = category.title;
    }

    // 1. Update Document Title
    document.title = pageTitle;

    // 2. Standard Meta Tags
    setMetaTag('name', 'description', metaDescription);
    setMetaTag('name', 'keywords', metaKeywords);

    // 3. OpenGraph Tags
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', metaDescription);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:site_name', 'FastUtility');

    // 4. Twitter Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', pageTitle);
    setMetaTag('name', 'twitter:description', metaDescription);

    // 5. Canonical Link
    setCanonicalLink(canonicalUrl);

    // 6. Single JSON-LD Structured Data Injection (remove any duplicate ld+json scripts)
    const allLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
    allLdScripts.forEach((s, idx) => {
      if (idx > 0) s.remove();
    });

    const softwareApplicationSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      'name': appName,
      'url': canonicalUrl,
      'applicationCategory': 'BusinessApplication, FinanceApplication',
      'operatingSystem': 'All (Web Browser, iOS, Android, macOS, Windows)',
      'description': appDescription,
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'INR',
      },
      'featureList': [
        '100% Client-Side Privacy – Zero Server Data Storage',
        'Mobile & Desktop Responsive Instant Calculations',
        'A4 Standard PDF Generation and Local Device Save',
        '1-Click WhatsApp & SMS Payment Reminders',
        'Exact Commercial Rounding and Intra/Inter-State Tax Split',
      ],
    };

    const faqPageSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqsList.map(faq => ({
        '@type': 'Question',
        'name': faq.q,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.a,
        },
      })),
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'FastUtility Home',
          'item': baseOrigin,
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': breadcrumbName,
          'item': canonicalUrl,
        },
      ],
    };

    let primaryScript = allLdScripts[0] as HTMLScriptElement | undefined;
    if (!primaryScript) {
      primaryScript = document.createElement('script');
      primaryScript.type = 'application/ld+json';
      document.head.appendChild(primaryScript);
    }
    primaryScript.id = 'pseo-json-ld';
    primaryScript.textContent = JSON.stringify([
      softwareApplicationSchema,
      faqPageSchema,
      breadcrumbSchema,
    ]);
  }, [category, activeView]);

  return null;
};
