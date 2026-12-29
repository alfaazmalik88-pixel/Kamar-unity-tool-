import type { ToolBlogItem } from './toolBlogs';

export interface ToolHeadingsConfig {
  headings: [string, string, string, string];
  checklistTitle: string;
}

export interface ToolSpecsLabels {
  tableTitle: string;
  label1: string;
  label2: string;
  label3: string;
  label4: string;
  sidebarLabel1: string;
  sidebarLabel2: string;
  sidebarLabel3: string;
}

export function getToolParagraphHeadings(
  toolId: ToolBlogItem['toolId'],
  article?: ToolBlogItem
): ToolHeadingsConfig {
  if (article?.headings && article.headings.length === 4) {
    return {
      headings: article.headings,
      checklistTitle: article.checklistTitle || '05. Final Verification Checklist',
    };
  }
  switch (toolId) {
    case 'cv':
      return {
        headings: [
          '01. Recruiter aur ATS Screening ke Naye Rules ki Jankari',
          '02. Resume me Aam Galtiyan aur Direct Rejection ke Mukhya Karan',
          '03. FastUtility ATS CV Maker se 1-Page Professional Resume Banane ka Tarika',
          '04. Job Application, Interview Printout aur Formatting Tips',
        ],
        checklistTitle: '05. Resume Recruiter ko Bhejne se Pehle Final Checklist',
      };

    case 'biodata':
      return {
        headings: [
          '01. Shadi Biodata ke Sanskritik Niyam aur Sahi Presentation',
          '02. Biodata Formatting me Aam Galtiyan aur Impression Kharab Hone ke Karan',
          '03. FastUtility Biodata Maker se Kundali aur Family Details Sajane ka Tarika',
          '04. WhatsApp Sharing, High-Resolution PDF aur Parivarik Etiquette',
        ],
        checklistTitle: '05. Rishte ke Liye Biodata Forward Karne se Pehle Checklist',
      };

    case 'gst':
      return {
        headings: [
          '01. GST Law aur Official Tax Invoice Rules ki Puri Jankari',
          '02. Billing me Tax Split aur HSN Code ki Aam Galtiyan',
          '03. FastUtility GST Invoice Maker se Accurate B2B/B2C Bill Banane ka Tarika',
          '04. GST Return (GSTR-1) Filing, ITC Claim aur Audit Verification Tips',
        ],
        checklistTitle: '05. Tax Invoice Issue Karne se Pehle Zaroori Checklist',
      };

    case 'cashmemo':
      return {
        headings: [
          '01. Retail Dukan aur Non-GST Cash Memo ke Legal Niyam',
          '02. Dukan ke Hisab-Kitab me Galtiyan aur Chutkara Pane ke Upay',
          '03. FastUtility Cash Memo Maker se Auto Calculation Bill Banane ka Tarika',
          '04. 80mm Thermal Print, WhatsApp Digital Receipt aur Record Keeping Tips',
        ],
        checklistTitle: '05. Grahak ko Bill Dene se Pehle Final Verification Checklist',
      };

    case 'corporateInvoice':
      return {
        headings: [
          '01. Contractor, Plumber & Electrician Corporate Billing ke Niyam',
          '02. Site Work aur Payment Recovery me Hone Wali Aam Galtiyan',
          '03. FastUtility se Fixed Rate, % Work aur Advance Ledger Bill Banane ka Tarika',
          '04. A4 Corporate PDF Download aur WhatsApp Invoice Summary Tips',
        ],
        checklistTitle: '05. Client ko Corporate Bill Bhejne se Pehle Checklist',
      };

    case 'age':
      return {
        headings: [
          '01. Sarkari Bharti Notification Cutoff Date aur Umra Niyam',
          '02. Date of Birth Calculation me Aam Galtiyan aur Disqualification ke Karan',
          '03. FastUtility Age Calculator se Exact Saal, Mahine aur Din Nikalne ka Tarika',
          '04. Category Age Relaxation (OBC/SC/ST/PwD) aur Verification Slip Proof Tips',
        ],
        checklistTitle: '05. Exam Form Bharne se Pehle Age Verification Checklist',
      };

    case 'landConverter':
      return {
        headings: [
          '01. State-Wise Zameen Napai (Bigha, Biswa, Gaj, Katha, Acre) ke Kanooni Niyam',
          '02. Pucca vs Kaccha Bigha aur Local Unit Conversion ki Aam Galtiyan',
          '03. FastUtility Land Converter se Exact State Unit Convert Karne ka Tarika',
          '04. Registry, Batwara aur Plot Khareedte Waqt Measurement Verification Tips',
        ],
        checklistTitle: '05. Zameen Registry aur Napai se Pehle Zaroori Checklist',
      };

    case 'khatauni':
      return {
        headings: [
          '01. Bhulekh Khatauni 4-Decimal Hectare Raqba ke Kanooni Niyam',
          '02. Hissa Batwara aur Sah-Khatedar Share Calculation me Aam Galtiyan',
          '03. FastUtility Khatauni Calculator se Bigha aur Co-Owner Share Nikalne ka Tarika',
          '04. Online Bhulekh Portal Verification aur Tehsil Revenue Records Tips',
        ],
        checklistTitle: '05. Khatauni Raqba aur Hissa Batwara Final Checklist',
      };

    case 'qr':
      return {
        headings: [
          '01. Dukan aur Business UPI QR Code Standee ke Niyam',
          '02. Payment Failure aur Galat Amount Entry se Hone Wali Pareshaniyan',
          '03. FastUtility QR Generator se Custom UPI & URL Standee Banane ka Tarika',
          '04. High-Res Printout, Counter Display aur 80mm Thermal Receipt Setup Tips',
        ],
        checklistTitle: '05. Counter par QR Code Lagane se Pehle Scanning Checklist',
      };

    case 'photopdf':
      return {
        headings: [
          '01. Document & Photo Merging ke Formatting Niyam',
          '02. Multi-Photo Documents me Blurry Print aur Page Cut Hone ke Karan',
          '03. FastUtility Photo Book PDF Maker se Clean A4 Booklet Banane ka Tarika',
          '04. Sequence Arrangement, B&W Printing aur Digital Submission Tips',
        ],
        checklistTitle: '05. Photo PDF Download aur Submit Karne se Pehle Checklist',
      };

    case 'docScanner':
      return {
        headings: [
          '01. Mobile Browser Document Scanning & KYC Formatting Rules',
          '02. Scan Blurry, Teda ya Shadow-Heavy Hone ke Mukhya Karan',
          '03. FastUtility Document Scanner se Crop, Filter aur A4 PDF Banane ka Tarika',
          '04. Multi-Page Export, Custom Margins aur Offline Browser Privacy Tips',
        ],
        checklistTitle: '05. Scanned A4 PDF Download Karne se Pehle Final Checklist',
      };

    case 'signaturePng':
      return {
        headings: [
          '01. Plain Paper Signature & Stamp Transparency Rules',
          '02. Grey Shadow, Faint Ink aur White Box Issues ke Mukhya Karan',
          '03. FastUtility Threshold Slider se Clean Transparent PNG Banane ka Tarika',
          '04. PDF Invoice, Word Document aur Offline Privacy Tips',
        ],
        checklistTitle: '05. Transparent PNG Download Karne se Pehle Final Checklist',
      };

    case 'reelsSafeZone':
      return {
        headings: [
          '01. Instagram Reels aur YouTube Shorts Safe Zone UI Rules',
          '02. UI Overlay Icons (Like, Comment, Title) ke Piche Text Cut Hone ke Karan',
          '03. FastUtility Safe Zone Checker se Exact Margins Align Karne ka Tarika',
          '04. Multi-Platform Video Export, Grid Preview aur Engagement Tips',
        ],
        checklistTitle: '05. Reel ya Short Publish Karne se Pehle Safe Zone Checklist',
      };

    case 'ytThumbnail':
      return {
        headings: [
          '01. YouTube HD Thumbnail Dimensions aur Resolution Rules (1280x720)',
          '02. Mobile Devices par Thumbnail Blurry ya Text Cut Hone ke Karan',
          '03. FastUtility Thumbnail Tool se MaxRes Cover Download aur Sizing ka Tarika',
          '04. Click-Through Rate (CTR) Boost, High Contrast Text aur Safe Margins Tips',
        ],
        checklistTitle: '05. Video Upload karne se Pehle Thumbnail Verification Checklist',
      };

    case 'scriptTimer':
      return {
        headings: [
          '01. Short-Form Video Duration aur Pacing ke Retention Rules',
          '02. Video Shuruat me Hook Weak Hone aur Viewer Drop ke Mukhya Karan',
          '03. FastUtility Script Timer se WPM Speed aur Duration Calculate Karne ka Tarika',
          '04. 30s vs 60s Script Editing, Natural Pauses aur Final Voiceover Tips',
        ],
        checklistTitle: '05. Voiceover Record Karne se Pehle Script Timing Checklist',
      };

    case 'igCaption':
      return {
        headings: [
          '01. Instagram Bio aur Caption Layout ke Character Limit Rules',
          '02. Clumsy Dots (.) aur Line Merge Hone se Caption Kharab Dikhne ke Karan',
          '03. FastUtility Caption Formatter se Invisible Spacing aur Clean Layout ka Tarika',
          '04. First-Line Hook Optimization, Targeted Hashtags aur Multi-Platform Tips',
        ],
        checklistTitle: '05. Caption Copy aur Instagram me Paste Karne se Pehle Checklist',
      };

    case 'stylishFont':
      return {
        headings: [
          '01. Social Media & Gaming Profiles ke Unicode Font Compatibility Niyam',
          '02. Invalid Character Errors (□□□) aur Restricted Symbols ke Karan',
          '03. FastUtility Stylish Font Generator se Bio & BGMI Name Generate Karne ka Tarika',
          '04. Instagram Bio, Story Highlights, WhatsApp aur Gaming Tag Setup Tips',
        ],
        checklistTitle: '05. Bio ya Gaming Profile me Font Set Karne se Pehle Checklist',
      };

    case 'dop':
      return {
        headings: [
          '01. Official Notification me Name & Date on Photo (DOP) ke Niyam',
          '02. Bina Date ya Galat Format se Form Rejection ke Karan',
          '03. FastUtility DOP Maker se White Strip aur Clear Date Likhne ka Tarika',
          '04. Sarkari Exam Portal par Upload aur Final Verification Tips',
        ],
        checklistTitle: '05. DOP Photo Upload se Pehle Zaroori Checklist',
      };

    case 'resizer':
    default:
      return {
        headings: [
          '01. Official Notification aur Photo/Signature Niyam',
          '02. Aam Galtiyan aur Form Reject Hone ke Mukhya Karan',
          '03. FastUtility Resizer se Sahi Dimension aur KB Set Karne ka Tarika',
          '04. Portal Upload aur Final Print Verification Tips',
        ],
        checklistTitle: '05. Photo & Signature Upload se Pehle Zaroori Checklist',
      };
  }
}

export function getToolSpecsLabels(toolId: ToolBlogItem['toolId']): ToolSpecsLabels {
  switch (toolId) {
    case 'resizer':
    case 'dop':
      return {
        tableTitle: 'Official Size aur Format Table — FastUtility',
        label1: 'Zaroori Dimensions (Aakar)',
        label2: 'File Size Limit (KB)',
        label3: 'File Format',
        label4: 'Background Niyam',
        sidebarLabel1: 'File Size Limit',
        sidebarLabel2: 'Sahi Dimensions',
        sidebarLabel3: 'File Format',
      };

    case 'cv':
      return {
        tableTitle: 'ATS Resume Specifications & Layout Guidelines — FastUtility',
        label1: 'Document Standard',
        label2: 'Output Quality',
        label3: 'File Format',
        label4: 'Design Theme',
        sidebarLabel1: 'Output Quality',
        sidebarLabel2: 'Standard Aakar',
        sidebarLabel3: 'File Format',
      };

    case 'biodata':
      return {
        tableTitle: 'Marriage Biodata Layout & Format Standards — FastUtility',
        label1: 'Layout Standard',
        label2: 'Output Quality',
        label3: 'Export Format',
        label4: 'Design Theme',
        sidebarLabel1: 'Output Quality',
        sidebarLabel2: 'Standard Aakar',
        sidebarLabel3: 'Export Format',
      };

    case 'gst':
      return {
        tableTitle: 'GST Tax Invoice Compliance & Format Standards — FastUtility',
        label1: 'Tax Invoice Standard',
        label2: 'Tax Calculation',
        label3: 'Export Format',
        label4: 'Compliance Mode',
        sidebarLabel1: 'Calculation Engine',
        sidebarLabel2: 'Invoice Standard',
        sidebarLabel3: 'Export Format',
      };

    case 'cashmemo':
      return {
        tableTitle: 'Cash Memo & Retail Receipt Specifications — FastUtility',
        label1: 'Receipt Format',
        label2: 'Print & Export Mode',
        label3: 'File Format',
        label4: 'Business Application',
        sidebarLabel1: 'Print & Export Mode',
        sidebarLabel2: 'Receipt Format',
        sidebarLabel3: 'File Format',
      };

    case 'corporateInvoice':
      return {
        tableTitle: 'Corporate Invoice & Contractor Work Specifications — FastUtility',
        label1: 'Layout Standard',
        label2: 'Billing Engine',
        label3: 'Export & Share',
        label4: 'Invoice Features',
        sidebarLabel1: 'Billing Engine',
        sidebarLabel2: 'Layout Standard',
        sidebarLabel3: 'Export & Share',
      };

    case 'age':
      return {
        tableTitle: 'Age Calculation & Cutoff Verification Standards — FastUtility',
        label1: 'Calculation Precision',
        label2: 'Output Document',
        label3: 'Format Type',
        label4: 'Cutoff / Exam Norms',
        sidebarLabel1: 'Output Document',
        sidebarLabel2: 'Calculation Precision',
        sidebarLabel3: 'Format Type',
      };

    case 'landConverter':
      return {
        tableTitle: 'State-Wise Land Unit Conversion Standards — FastUtility',
        label1: 'State Calibration',
        label2: 'Calculation Engine',
        label3: 'Primary Units',
        label4: 'Verification Standard',
        sidebarLabel1: 'Calculation Engine',
        sidebarLabel2: 'State Calibration',
        sidebarLabel3: 'Primary Units',
      };

    case 'khatauni':
      return {
        tableTitle: 'Khatauni 4-Decimal Raqba & Hissa Standards — FastUtility',
        label1: 'Raqba Precision',
        label2: 'Calculation Engine',
        label3: 'Converted Units',
        label4: 'Revenue Record Standard',
        sidebarLabel1: 'Calculation Engine',
        sidebarLabel2: 'Raqba Precision',
        sidebarLabel3: 'Converted Units',
      };

    case 'qr':
      return {
        tableTitle: 'UPI & Business QR Code Specifications — FastUtility',
        label1: 'QR Code Standard',
        label2: 'Resolution Quality',
        label3: 'Export Format',
        label4: 'Display Standard',
        sidebarLabel1: 'Resolution Quality',
        sidebarLabel2: 'QR Code Standard',
        sidebarLabel3: 'Export Format',
      };

    case 'photopdf':
      return {
        tableTitle: 'Photo Book PDF Booklet Specifications — FastUtility',
        label1: 'Layout Standard',
        label2: 'Output Quality',
        label3: 'File Format',
        label4: 'Print Theme',
        sidebarLabel1: 'Output Quality',
        sidebarLabel2: 'Layout Standard',
        sidebarLabel3: 'File Format',
      };

    case 'docScanner':
      return {
        tableTitle: 'Document Scanner & A4 PDF Specifications — FastUtility',
        label1: 'Page Standard',
        label2: 'Scanning Engine',
        label3: 'Export Format',
        label4: 'Filter & Privacy Mode',
        sidebarLabel1: 'Scanning Engine',
        sidebarLabel2: 'Page Standard',
        sidebarLabel3: 'Export Format',
      };

    case 'signaturePng':
      return {
        tableTitle: 'Signature Transparent PNG Specifications — FastUtility',
        label1: 'Resolution Standard',
        label2: 'Processing Engine',
        label3: 'Output Format',
        label4: 'Transparency Mode',
        sidebarLabel1: 'Processing Engine',
        sidebarLabel2: 'Resolution Standard',
        sidebarLabel3: 'Output Format',
      };

    case 'reelsSafeZone':
      return {
        tableTitle: 'Short-Form Video Safe Zone Specifications — FastUtility',
        label1: 'Aspect Ratio',
        label2: 'Safe UI Margins',
        label3: 'Export Guide',
        label4: 'Platform Support',
        sidebarLabel1: 'Safe UI Margins',
        sidebarLabel2: 'Aspect Ratio',
        sidebarLabel3: 'Export Guide',
      };

    case 'ytThumbnail':
      return {
        tableTitle: 'YouTube HD Thumbnail Resolution Standards — FastUtility',
        label1: 'Resolution Standard',
        label2: 'Download Quality',
        label3: 'Cover Format',
        label4: 'Display Aspect Ratio',
        sidebarLabel1: 'Download Quality',
        sidebarLabel2: 'Resolution Standard',
        sidebarLabel3: 'Cover Format',
      };

    case 'scriptTimer':
      return {
        tableTitle: 'Script Duration & Retention Pacing Standards — FastUtility',
        label1: 'Target Duration',
        label2: 'Speed Calibration',
        label3: 'Script Format',
        label4: 'Retention Standard',
        sidebarLabel1: 'Speed Calibration',
        sidebarLabel2: 'Target Duration',
        sidebarLabel3: 'Script Format',
      };

    case 'igCaption':
      return {
        tableTitle: 'Instagram Caption & Bio Formatting Standards — FastUtility',
        label1: 'Character Limits',
        label2: 'Spacing Engine',
        label3: 'Format Output',
        label4: 'Platform Support',
        sidebarLabel1: 'Spacing Engine',
        sidebarLabel2: 'Character Limits',
        sidebarLabel3: 'Format Output',
      };

    case 'stylishFont':
      return {
        tableTitle: 'Unicode Font Compatibility Standards — FastUtility',
        label1: 'Font Collection',
        label2: 'Character Mapping',
        label3: 'Export Mode',
        label4: 'Platform Compatibility',
        sidebarLabel1: 'Character Mapping',
        sidebarLabel2: 'Font Collection',
        sidebarLabel3: 'Export Mode',
      };

    default:
      return {
        tableTitle: 'Technical Specifications & Format Standards — FastUtility',
        label1: 'Specifications',
        label2: 'Output Standard',
        label3: 'Format',
        label4: 'Design Layout',
        sidebarLabel1: 'Output Standard',
        sidebarLabel2: 'Specifications',
        sidebarLabel3: 'Format',
      };
  }
}

export function getToolBlogFaqs(article: ToolBlogItem): { q: string; a: string }[] {
  if (article.faqs && article.faqs.length > 0) {
    return article.faqs;
  }
  switch (article.toolId) {
    case 'cv':
      return [
        {
          q: 'Kya FastUtility par bana resume ATS (Applicant Tracking System) software me pass hoga?',
          a: 'Haan, bilkul. Hamara CV Maker clean, single-column semantic layout use karta hai jisme text machine-readable rehta hai. Isme kisi complex graphical tables ya unsupported layers ka use nahi hota, jisse ATS bot screening score 100% rehta hai.',
        },
        {
          q: 'Kya resume banate waqt mera personal data ya job details server par save hoti hain?',
          a: 'Nahi. FastUtility 100% client-side privacy model par chalta hai. Aapka name, phone number, work experience aur qualifications aapke apne device ke browser me rehti hain aur kisi cloud server par store nahi hoti.',
        },
        {
          q: 'Freshers ke liye 1-page resume kyu zaroori hota hai aur ise kaise format karein?',
          a: 'Recruiters ke pas har application ke liye sirf 6 se 8 seconds ka samay hota hai. 1-page resume me top projects, technical skills aur education turant visible hoti hai. Hamare tool se aap exact 1-page print-ready A4 PDF download kar sakte hain.',
        },
      ];

    case 'biodata':
      return [
        {
          q: 'Shadi ke biodata me kaun-kaun si jaankariyan likhna sabse zaroori hota hai?',
          a: 'Ek achhe marriage biodata me candidate ka poora naam, janam tithi (DOB), height, shaikshanik yogyata (education), job/vyavasay aur annual package, parivarik background, gotra/kuldaivat aur astrological kundali details (rashi, nakshatra, manglik status) hona zaroori hai.',
        },
        {
          q: 'Kya mobile se banaya gaya biodata WhatsApp par bhejne ke liye suitable hota hai?',
          a: 'Haan, FastUtility se generate hone wala biodata crisp, high-resolution vector A4 PDF hota hai. Mobile screenshot ki tarah zoom karne par text phatta nahi hai, aur parivar ke members ise aasani se forward aur print kar sakte hain.',
        },
        {
          q: 'Kya traditional Hindu aur Muslim Nikah dono ke liye alag format milte hain?',
          a: 'Haan, hamare tool me Shree Ganeshaya Namah aur swastik/kalash wale traditional Hindu frames ke sath-sath Bismillah header aur mehrab arch wale Islamic Nikah themes bhi available hain.',
        },
      ];

    case 'gst':
      return [
        {
          q: 'Kya FastUtility se banaya gaya GST bill legal B2B aur B2C supply ke liye valid hai?',
          a: 'Haan. CGST Act Section 31 ke mutabik mandatory sabhi fields—jaise unique invoice number, date, supplier & buyer GSTIN, HSN/SAC code, taxable value, tax rate (CGST/SGST/IGST), aur place of supply—is invoice format me shamil hain.',
        },
        {
          q: 'Same state (Intra-State) aur dusre state (Inter-State) me tax kaise calculate hota hai?',
          a: 'Agar seller aur buyer ek hi rajya ke hain to GST do barabar hisson (CGST aur SGST) me split hota hai (jaise 18% me 9% + 9%). Agar supply dusre state me hai to poora 18% IGST single line me apply hota hai.',
        },
        {
          q: 'GST Exclusive aur GST Inclusive calculation me kya antar hai?',
          a: 'Exclusive mode me base price par GST jod kar total nikala jata hai. Inclusive mode me MRP ya kul rashi me se pehle se shamil GST amount ko alag kiya jata hai. Hamara tool dono calculations 1 click me accurately karta hai.',
        },
      ];

    case 'cashmemo':
      return [
        {
          q: 'Kya non-GST dukan ke liye kacha bill ya cash memo dena kanooni roop se sahi hai?',
          a: 'Haan, bilkul. Jin chhote vyapariyon ka annual turnover GST exemption limit ke andar hota hai, unke liye cash memo ya retail receipt payment aur sale ka valid praman hota hai. Isme dukan ka naam, date, item list aur total rashi darj hoti hai.',
        },
        {
          q: 'Kya is cash memo ko 80mm thermal POS receipt printer par print kiya ja sakta hai?',
          a: 'Haan, tool me standard A4 format ke sath-sath 80mm Thermal POS receipt mode bhi diya gaya hai jo zero-margin waste ke sath kisi bhi thermal printer par crystal-clear print hota hai.',
        },
        {
          q: 'Customer ke WhatsApp par bill bhejne ka kya process hai?',
          a: "'Share on WhatsApp' button par click karte hi customer ke mobile number par dukan ka naam, bill number, item details aur kul rashi ka clean formatted text automatically ready ho jata hai.",
        },
      ];

    case 'corporateInvoice':
      return [
        {
          q: 'Bina quantity ke theka ya lump-sum kaam ka bill kaise banayein?',
          a: "Hamare tool me har item ke sath 'No Qty (Fixed)' ka option diya gaya hai. Jab kisi plumbing, electrical ya painting contract me quantity count nahi hoti, to aap seedha fixed contract rate aur work detail dal kar accurate A4 invoice bana sakte hain.",
        },
        {
          q: 'Percentage (%) completion billing se running payment bill kaise generate karein?',
          a: 'Agar site par 25%, 50% ya 75% kaam poora hua hai, to aap stage-wise completion percentage select karein. System apne aap billed work done aur balance contract value calculate karke professional A4 corporate bill taiyar karta hai.',
        },
        {
          q: 'Advance aur part payments ko invoice me kaise track karein?',
          a: 'Invoice ke Payment History section me Cash, UPI ya Bank transfer se mili har payment ki date, note aur amount save karein. Total Paid aur remaining Balance Due A4 preview aur WhatsApp summary me live update ho jata hai.',
        },
      ];

    case 'age':
      return [
        {
          q: 'Sarkari bharti notification me di gayi cutoff date par umra kaise count hoti hai?',
          a: 'Recruitment notifications me aksar 1 August ya 1 January ko crucial cutoff date mana jata hai. Hamara age calculator leap years aur mahino ke actual dino (28, 29, 30, 31) ko jod kar exact saal, mahine aur din count karta hai.',
        },
        {
          q: 'OBC, SC, ST aur PwD category candidates ko age relaxation kaise milti hai?',
          a: 'General category ki maximum age limit me central ya state government ke niyam anusar OBC ko 3 saal, SC/ST ko 5 saal aur PwD ko 10 saal ki upper age limit me chhoot milti hai, jise hamara tool category select karne par auto-calculate karta hai.',
        },
        {
          q: 'Kya yahan se download hui Age Eligibility Slip document verification me kaam aati hai?',
          a: 'Haan, slip me aapki DOB, cutoff date par exact umra, category relief aur eligibility status saaf darj hota hai jise aap print karke apne reference aur interview preparation ke liye use kar sakte hain.',
        },
      ];

    case 'landConverter':
      return [
        {
          q: 'Alag-alag rajyon me Bigha aur Biswa ka size alag kyu hota hai?',
          a: 'Bharat me Bigha aur Biswa rajya ke local revenue records ke hisab se tay hota hai. Jaise Western UP me 1 Pucca Bigha lagbhag 3025 Sq Yards (2529.3 Sq Mtr) hota hai, jabki dusre rajyon me Kaccha Bigha lagbhag 1008 Sq Yards hota hai. Hamara tool 11 rajyon ke local conversion standards par calibrated hai.',
        },
        {
          q: 'Gaj aur Square Feet (Sq Ft) me kya relation hota hai?',
          a: '1 Gaj barabar 9 Square Feet (Square Yard) hota hai aur lagbhag 0.8361 Square Meter hota hai. Plot ki registry aur building plan banate samay Sq Ft ko Gaj me convert karna behad aasan hai.',
        },
        {
          q: 'Kya land converter tool ka hisab registry aur batwara ke liye bharosemand hai?',
          a: 'Haan, hamara engine official state revenue manuals aur standard mathematical formulas par based hai, jisse plot khareedte, bechte ya parivarik batwara karte waqt measurement me koi gadbadi nahi hoti.',
        },
      ];

    case 'khatauni':
      return [
        {
          q: 'Bhulekh Khatauni me 4-decimal hectare raqba kaise padhein?',
          a: 'Khatauni me zameen ka raqba 4 decimal tak darj hota hai (jaise 0.2530 Hectare). Yahan 1 Hectare = 10,000 Sq Mtr hota hai, isliye 0.2530 Hectare = 2,530 Sq Mtr hota hai jise hamara tool Bigha, Biswa aur Gaj me instantly convert karta hai.',
        },
        {
          q: 'Khatauni me sah-khatedaron ka hissa (batwara) kaise calculate hota hai?',
          a: 'Agar ek khate me kai bheddar/sah-khatedar hain (jaise 1/2, 1/3, 1/4 ya custom percent share), to tool kul raqba me se har hissedar ka exact Hectare, Bigha, Biswa aur Gaj alag-alag calculate karke clear list show karta hai.',
        },
        {
          q: 'Online Bhulekh portal se Khatauni download karne ke baad is tool ka use kaise karein?',
          a: 'Apne rajya ke Bhulekh portal se khatauni dekhkar wahan likha 4-decimal Hectare raqba is tool me enter karein aur apna rajya chunein—aapko turant Bigha, Biswa, Gaj aur Sq Ft me exact measurement mil jayega.',
        },
      ];

    case 'qr':
      return [
        {
          q: 'Dukan ke counter ke liye UPI QR code standee kaise banayein?',
          a: 'Tool me apna UPI ID (VPA jaise yourname@upi) aur dukan ka naam enter karein. System instantly NPCI standard UPI QR code generate kar deta hai jise aap download karke print nikal sakte hain.',
        },
        {
          q: 'Kya is QR code se PhonePe, Google Pay aur Paytm sabhi se payment li ja sakti hai?',
          a: 'Haan. NPCI interoperable UPI protocol par based hone ke karan customer kisi bhi UPI app (PhonePe, GPay, Paytm, BHIM, CRED, Amazon Pay) se scan karke bina kisi issue ke direct aapke bank me payment bhej sakta hai.',
        },
        {
          q: 'Dynamic amount wala QR code generate karne ka kya fayda hai?',
          a: 'Dynamic mode me aap bill ka exact amount (jaise ₹450) pre-fill kar sakte hain. Customer ko amount enter karne ki zaroorat nahi padti, jisse counter par galat payment hone ki sambhavna khatam ho jati hai.',
        },
      ];

    case 'photopdf':
      return [
        {
          q: 'Multiple photos aur documents ko single A4 PDF booklet me kaise jodein?',
          a: 'Hamare tool me aap ek sath kai photos upload karke unka order drag/sort kar sakte hain, caption likh sakte hain aur 1 click me standard printable A4 PDF booklet taiyar kar sakte hain.',
        },
        {
          q: 'Kya document print nikalne ke liye Black & White filter use kiya ja sakta hai?',
          a: 'Haan, tool me built-in B&W contrast toggle hai jisse rang-birange background ya paper shadow hat kar document laser printer ke liye bilkul clean aur high-contrast ban jata hai.',
        },
        {
          q: 'Kya FastUtility par meri personal photos cloud server par upload hoti hain?',
          a: 'Nahi. Sabhi photos aapke local browser memory me hi HTML5 Canvas ke through process aur merge hoti hain. Kisi third-party server par aapka private data nahi jata.',
        },
      ];

    case 'docScanner':
      return [
        {
          q: 'Kya Document Scanner to PDF bina kisi backend upload ke 100% safe chalta hai?',
          a: 'Haan, 100% safe. Aadhar, PAN, marksheet ya kisi bhi bill ki image sirf aapke device ke browser me HTML5 Canvas aur jsPDF ke through process hoti hai — kuch bhi server par nahi bheja jata.',
        },
        {
          q: 'CamScanner jaisa crisp scan pane ke liye kaun sa filter chunein?',
          a: 'Handwritten notes, invoices aur black-and-white forms ke liye "B&W Scan" chunein. Coloured ID cards, stamps aur marksheets ke liye "Magic Color" best output deta hai.',
        },
        {
          q: 'Kya mobile camera se seedha multiple pages scan kar sakte hain?',
          a: 'Haan. "Open Mobile Camera" se page 1 scan karne ke baad "Add Page" button se aur pages capture karke unhe reorder kar sakte hain aur ek combined A4 PDF download kar sakte hain.',
        },
      ];

    case 'signaturePng':
      return [
        {
          q: 'Kya mera signature ya stamp kisi cloud server par upload hota hai?',
          a: 'Nahi, bilkul nahi. Pure HTML5 Canvas pixel brightness threshold aapke apne browser me offline chalta hai — kuch bhi upload ya save nahi hota.',
        },
        {
          q: 'PDF bill ya Word document par lagane ke liye kaun sa ink color best hai?',
          a: 'Legal forms aur digital PDFs ke liye "Blue Ink", B&W print invoices ke liye "Pure Black", aur color company stamps ke liye "Original" mode chunein.',
        },
        {
          q: 'Background Sensitivity / Threshold slider kaise adjust karein?',
          a: 'Grey shadow ya dark paper hatane ke liye slider ko 155–185 par kam karein. Halki pen strokes bachane ke liye 210–235 par badhayein.',
        },
      ];

    case 'reelsSafeZone':
      return [
        {
          q: 'Instagram Reels aur YouTube Shorts me Safe Zone kyu zaroori hai?',
          a: '9:16 full-screen video par upar sound name/search bar aur neeche like, comment, share icons aur profile handle overlap karte hain. Agar aapka text ya face safe zone se bahar hoga to audience ko readable nahi hoga.',
        },
        {
          q: 'Instagram profile grid (1:1 aur 4:5) ke liye cover photo kaise safe rakhein?',
          a: 'Tool me 9:16 safe zone ke sath-sath 4:5 feed preview aur 1:1 square profile grid overlay milta hai, jisse aap dekh sakte hain ki profile par aapka title ya face cut to nahi ho raha.',
        },
        {
          q: 'Video editor me safe zone overlay guide kaise use karein?',
          a: 'Aap hamari safe zone transparent PNG guide ko VN, CapCut ya Premiere Pro ke timeline me top layer par rakh kar captions align kar sakte hain aur export se pehle hide kar sakte hain.',
        },
      ];

    case 'ytThumbnail':
      return [
        {
          q: 'YouTube video ke liye official recommended thumbnail size kya hai?',
          a: 'YouTube ka official standard 1280x720 pixels (minimum 640px width), 16:9 aspect ratio, aur 2MB se kam file size (JPG, PNG ya WebP) hai.',
        },
        {
          q: 'Kisi bhi YouTube video ya Shorts se MaxRes HD thumbnail kaise nikalein?',
          a: "Bas video ya Shorts ka link paste karein aur 'Get Thumbnail' dabayein. Tool YouTube servers se available highest resolution (MaxRes 1080p ya HD 720p) cover image 1 click me download kar deta hai.",
        },
        {
          q: 'Thumbnail par bottom-right corner me text kyu nahi likhna chahiye?',
          a: 'YouTube mobile aur desktop par bottom-right corner me video duration timestamp (jaise 12:45) dikhata hai. Agar aapka text ya logo wahan hoga to duration badge ke piche chhup jayega.',
        },
      ];

    case 'scriptTimer':
      return [
        {
          q: '30-second ya 60-second Reel ke liye kitne words likhne chahiye?',
          a: 'Normal speaking speed par 1 minute (60s) me lagbhag 130 se 150 words bole jate hain. 30 second ki reel ke liye 60-75 words aur 15 second ke liye 30-35 words ka script ideal hota hai.',
        },
        {
          q: 'WPM (Words Per Minute) speed ka reading time par kya asar padta hai?',
          a: 'Casual storytelling lagbhag 110-120 WPM par hoti hai jabki fast-paced energetic tech videos 150-160 WPM par boli jati hain. Tool me teen speed presets diye gaye hain jisse aap exact delivery time dekh sakte hain.',
        },
        {
          q: 'Shorts aur Reels me audience retention kaise banaye rakhein?',
          a: 'Pehle 3 seconds me strong visual ya verbal hook dein, 4 se 25 second me core value deliver karein, aur aakhri 5 second me clear CTA rakhein taaki retention 100% cross kare.',
        },
      ];

    case 'igCaption':
      return [
        {
          q: 'Instagram caption me bina dot (.) ya dash ke clean line break kaise lagayein?',
          a: 'Instagram standard spacebar ko collapse kar deta hai. Hamara tool invisible zero-width spaces insert karta hai jisse aapka text copy-paste karne par Instagram bio aur post me bilkul clean aur separated rehta hai.',
        },
        {
          q: 'Instagram bio aur caption me character limit kitni hoti hai?',
          a: "Instagram Bio me maximum 150 characters allowed hain jabki post caption me 2,200 characters aur 30 hashtags ki limit hoti hai. Hamara live meter aapko limit cross hone se pehle alert karta hai.",
        },
        {
          q: 'First line hook rule kya hai aur ise kaise optimize karein?',
          a: "Instagram feed me sirf pehle 125 characters dikhte hain jiske baad '...more' button aa jata hai. Isliye pehli line me curious hook ya bold claim likhna engagement ke liye zaroori hai.",
        },
      ];

    case 'stylishFont':
      return [
        {
          q: 'Fancy font sabhi phones par sahi dikhega ya box (□□□) ban kar aayega?',
          a: 'Hamara generator globally supported official Unicode characters use karta hai jo modern Android, iOS, Windows aur Mac par 100% compatible hain aur bina kisi app ke clean display hote hain.',
        },
        {
          q: 'BGMI ya Free Fire me stylish name set karte waqt "Invalid Name" error se kaise bachein?',
          a: 'Game servers kuch unverified symbols ko block kar dete hain. Hamare tool me curated BGMI pro frames (jaise 么, 亗, 〆, 彡) shamil hain jo gaming servers par legally accept hote hain.',
        },
        {
          q: 'Kнαmσѕнι ya Aesthetic Fancy Text kaise generate karein?',
          a: "Tool me apna naam type karein aur Style #02 'Aesthetic Fancy Text (Kнαmσѕнι Style)' ya Style #01 'Unicode Small Caps' ke samne 'Copy' button dabakar apne Instagram bio ya game profile me paste karein.",
        },
      ];

    case 'dop':
      return [
        {
          q: 'Sarkari exam photo par Date of Photo (DOP) kitni purani honi chahiye?',
          a: 'Notification guidelines ke mutabik photo aavedan notification release hone ki date se 3 mahine se zyada purani nahi honi chahiye, aur white strip par candidate ka naam aur DOP saaf dikhna chahiye.',
        },
        {
          q: 'Photo par Date of Birth (DOB) likhni chahiye ya Date of Photo (DOP)?',
          a: "SSC aur State PSC me 'DOP' (jis din photo khinchi gayi) likhi jati hai. Agar notification me DOB manga ho tabhi DOB likhein. Hamara tool dono formats ko clean custom strip par likhne ki suvidha deta hai.",
        },
        {
          q: 'DOP photo ka size 50KB ke andar kaise download karein?',
          a: 'Hamara tool photo par white strip aur text embed karne ke baad output ko automatically under 50KB JPG format me optimize karta hai jo portal par direct upload ho jata hai.',
        },
      ];

    case 'resizer':
    default:
      return [
        {
          q: `${article.targetExamOrUseCase} ke liye exact photo aur signature size kya hona chahiye?`,
          a: `Official notification ke mutabik photo strictly 20KB se 50KB (${article.requiredSpecs.dimensions}) aur signature strictly 10KB se 20KB JPG format me hona chahiye. Background safed (pure white) ya light hona zaroori hai.`,
        },
        {
          q: `Kya FastUtility par photo resize karne se pixel quality blur hoti hai?`,
          a: 'Nahi. Hamara binary iteration compressor aspect ratio aur DPI ko preserve karte hue file size compress karta hai, jisse portal verification me photo bilkul crisp aur readable rehti hai.',
        },
        {
          q: `Agar size 20KB se kam ya 50KB se zyada ho to kya exam form reject ho sakta hai?`,
          a: `Haan, SSC, UPSC aur IBPS online portals par automatic file validation laga hota hai. Isliye exact 20-50KB range select karke hi final JPG download karein.`,
        },
      ];
  }
}

export function getDefaultBg(toolId: ToolBlogItem['toolId']): string {
  switch (toolId) {
    case 'resizer':
    case 'dop':
      return 'Safed (Pure White) / Light Background';
    case 'cv':
      return 'Clean Monochrome B&W / Executive Theme';
    case 'biodata':
      return 'Royal Traditional Decorative Frame';
    case 'gst':
      return 'Official Compliant Tax Invoice Layout';
    case 'cashmemo':
      return 'A4 Sheet & 80mm POS Thermal Mode';
    case 'corporateInvoice':
      return 'Strict A4 Bordered Corporate Layout';
    case 'age':
      return 'Official Cutoff Verification Standard';
    case 'landConverter':
      return 'State Revenue Calibration Standard';
    case 'khatauni':
      return '4-Decimal Hectare Revenue Standard';
    case 'qr':
      return 'High Contrast Scan-Optimized Theme';
    case 'photopdf':
      return 'Print-Ready A4 Booklet Layout';
    case 'docScanner':
      return 'Pure White Scan · 100% Browser Privacy';
    case 'signaturePng':
      return 'Alpha Transparent PNG · Zero Upload';
    case 'reelsSafeZone':
      return '9:16 Full Screen (1080x1920) Margins';
    case 'ytThumbnail':
      return '16:9 Standard HD (1280x720) MaxRes';
    case 'scriptTimer':
      return 'Audience Retention Pacing Matrix';
    case 'igCaption':
      return 'Clean Invisible Spacing & Line Breaks';
    case 'stylishFont':
      return 'Official Unicode Character Map';
    default:
      return 'Standard Utility Specification';
  }
}

export function getToolTailoredParagraphs(
  toolId: ToolBlogItem['toolId'],
  toolName: string,
  target: string,
  dim: string,
  size: string,
  format: string
): [string, string] {
  switch (toolId) {
    case 'cv':
      return [
        `FastUtility (viralclipai.in) ke ${toolName} tool me aap bina kisi subscription ya app install kiye apne mobile ya computer browser me hi ${target} ke anuroop clean single-column structure me ATS-compliant 1-page resume bana sakte hain.`,
        `Final resume download karne ke baad A4 PDF view karein. Hamara 100% browser-based engine aapke career aur contact details ko kisi server par save nahi karta, aur generated PDF laser printer aur online job application portals dono par 100% pass hota hai.`,
      ];

    case 'biodata':
      return [
        `FastUtility ke ${toolName} tool me aap bina kisi graphic designer ke apne mobile ya computer browser me hi ${target} ke anuroop traditional shubh prateek, kundali details aur family background ke sath royal biodata taiyar kar sakte hain.`,
        `Download kiya gaya high-resolution A4 PDF WhatsApp par share karne aur paper print nikalne dono ke liye perfect hai. Browser-native HTML5 Canvas engine ke chalte aapki parivarik jankari kisi external cloud server par store nahi hoti.`,
      ];

    case 'gst':
      return [
        `FastUtility ke ${toolName} tool me aap customer details, HSN/SAC code aur tax slab daal kar instant Intra-State (CGST+SGST) ya Inter-State (IGST) split ke sath formal GST Tax Invoice bana sakte hain.`,
        `Generated A4 Tax Invoice CGST Act ke sabhi kanooni niyam follow karta hai jisse aapke B2B buyers bina kisi issue ke Input Tax Credit (ITC) claim kar sakein aur aapka business audit-ready rahe.`,
      ];

    case 'cashmemo':
      return [
        `FastUtility ke ${toolName} tool me aap dukan ka naam, serial number, item rate aur discount daal kar bina GST number ke bhi retail proof of sale taiyar kar sakte hain.`,
        `Bill ko standard A4 format ya 80mm POS thermal receipt format me print karein, ya 1 click me WhatsApp par customer ko bhej kar apni dukan ka paper aur printing kharcha bachayein.`,
      ];

    case 'corporateInvoice':
      return [
        `FastUtility ke ${toolName} tool me contractor, plumber aur electrician apni company profile save karke fixed-rate theka kaam ya percentage (%) progress bills transparently bana sakte hain.`,
        `Advance, cash aur UPI payments ko Payment History me log karein taaki remaining balance due clear dikhe. Professional A4 PDF download karein ya WhatsApp summary bhej kar timely payment collect karein.`,
      ];

    case 'age':
      return [
        `FastUtility ke ${toolName} me aap notification me di gayi crucial cutoff date aur apni matric certificate ki DOB daal kar exact saal, mahine aur dino ka calculation 1 second me dekh sakte hain.`,
        `Category relaxation ke anuroop eligible attempt count verify karein aur official interview ya document verification ke liye clean Age Verification Slip print karein.`,
      ];

    case 'qr':
      return [
        `FastUtility ke ${toolName} me apna UPI ID ya website URL daal kar high-resolution PNG ya vector SVG QR code 1 click me create karein jo sabhi UPI apps se scan hota hai.`,
        `Dukan ke counter ke liye standee print karein ya cash memo par dynamic amount wala QR print karein taaki customer direct scan karke bina manual mistake ke turant payment transfer kare.`,
      ];

    case 'photopdf':
      return [
        `FastUtility ke ${toolName} me multiple photos aur bills ko upload karke drag-and-drop se sequence set karein aur cover title ke sath clean A4 booklet banayein.`,
        `Black & White contrast filter se document slips ko high-contrast banayein taaki print shop par laser paper par har slip bilkul saaf aur readable print ho.`,
      ];

    case 'docScanner':
      return [
        `FastUtility ke ${toolName} me aap mobile camera ya gallery se documents load karke corner handles se exact crop kar sakte hain, 90° rotate kar sakte hain, aur Magic Color ya B&W Scan filter apply kar sakte hain.`,
        `Brightness aur contrast sliders se fine-tune karne ke baad zero-watermark A4 PDF (Portrait/Landscape aur None/5mm/10mm margin ke sath) ya individual JPG/PNG turant download karein — bina kisi server upload ke.`,
      ];

    case 'signaturePng':
      return [
        `FastUtility ke ${toolName} me aap plain white paper par kiye signature ya office stamp ki photo select karke pure HTML5 Canvas threshold slider se background smoothly transparent kar sakte hain.`,
        `Original, Pure Black ya Blue Ink mode chunein, Before / After checkerboard preview par clarity check karein, aur instant zero-watermark Transparent PNG download karein — bina kisi AI ya server upload ke.`,
      ];

    case 'reelsSafeZone':
      return [
        `FastUtility ke ${toolName} me apna 9:16 video frame preview karein aur Meta UI overlay (Like, Comment, Share aur Caption) ke safe margin bounds verify karein.`,
        `Instagram 4:5 feed crop aur 1:1 square profile grid overlay se check karein taaki profile par aapka thumbnail title aur hero face bina cut hue attractive dikhe.`,
      ];

    case 'ytThumbnail':
      return [
        `FastUtility ke ${toolName} me kisi bhi video ya Shorts ka URL paste karke official 1280x720 HD MaxRes cover image 1 click me download karein.`,
        `Thumbnail me bottom-right timestamp badge safe rakhein aur mobile screens par high CTR ke liye bold readable typography aur expressive facial contrast ka use karein.`,
      ];

    case 'scriptTimer':
      return [
        `FastUtility ke ${toolName} me apna voiceover draft paste karein aur 110, 130 ya 150 WPM reading speed ke hisab se exact minutes aur seconds ka timeline dekhein.`,
        `Pehle 3 seconds me powerful hook aur 60-second limit ke andar natural pauses plan karein taaki Shorts aur Reels par audience retention aur completion rate maximum rahe.`,
      ];

    case 'igCaption':
      return [
        `FastUtility ke ${toolName} me apna text paste karke bina clumsy dots (.) ke clean invisible line breaks aur organized sections banayein.`,
        `125-character hook rule aur optimal 3-8 laser hashtags ke sath caption copy karein jo Instagram, Threads aur Facebook par bina line merge hue standard layout me post ho sake.`,
      ];

    case 'stylishFont':
      return [
        `FastUtility ke ${toolName} me apna naam ya bio type karein aur 31 Unicode compatible fonts me se aesthetic fancy text (Kнαmσѕнι style) ya small caps select karein.`,
        `1-tap copy button se formatted font copy karein aur apne Instagram Bio, Highlight covers ya BGMI gaming profile me paste karein bina kisi special app ya box error ke.`,
      ];

    case 'dop':
      return [
        `FastUtility ke Name & Date on Photo (DOP) maker me aap photo ke bottom par clear white strip, candidate ka poora naam aur official notification ke anuroop Date of Photo (DOP) 1 click me jod sakte hain.`,
        `Output JPG file automatically under 50KB compress ho jati hai jisse sarkari portal par direct upload ho sake. Hamara tool 100% client-side chalta hai, isliye aapka identity data hamesha confidential rehta hai.`,
      ];

    case 'resizer':
    default:
      return [
        `FastUtility ke ${toolName} tool me aap bina kisi heavy software ke ghar baithe apne mobile ya computer browser me hi ${target} ke mutabik exact ${dim} aur ${size} (${format}) format 1 click me taiyar kar sakte hain.`,
        `Final file download karne ke baad ek baar properties check kar lein ki photo/signature ka file size ${size} limit ke andar hai. Hamara 100% browser-based engine aapki file ko kisi server par upload nahi karta, isliye aapka personal data poori tarah safe rehta hai.`,
      ];
  }
}
