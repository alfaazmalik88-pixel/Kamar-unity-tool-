import { SeoSectionData } from '../components/common/SeoSection';

export const AGE_SEO_DATA: SeoSectionData = {
  toolId: 'age',
  title: 'Age Calculator & Sarkari Exam Cutoff Eligibility Tool',
  subtitle:
    'UPSC, SSC, IBPS, Railway, Police aur Defense bharti ke notification cutoff date par apni exact umra (saal, mahina, din) calculate karein aur free verification slip download karein.',
  howToSteps: [
    {
      step: 1,
      title: 'Apni Janam Tithi (DOB) Enter Karein',
      desc: 'Date picker se apni date of birth select karein jo aapki 10th class / matriculation certificate par likhi ho.',
    },
    {
      step: 2,
      title: 'Exam Cutoff Date Set Karein',
      desc: 'Sarkari notification me di gayi crucial cutoff date (jaise 01-01-2027 ya 01-08-2027) enter karein.',
    },
    {
      step: 3,
      title: 'Category & Age Relaxation Check Karein',
      desc: 'General, OBC (3 saal), SC/ST (5 saal), PwD (10 saal) aur Ex-Servicemen relaxation matrix dekhein.',
    },
    {
      step: 4,
      title: 'Free Eligibility Slip Print / Download Karein',
      desc: 'Document verification ke lye clean Black & White ya Color printable verification slip download karein.',
    },
  ],
  keyBenefits: [
    { title: 'Exact Din & Mahina Calculation', desc: 'Leap years aur alag-alag dino wale mahino ka exact calculation.' },
    { title: 'Crucial Date Comparison', desc: '1 August ya 1 January ki official date par direct match.' },
    { title: 'Next Birthday Countdown', desc: 'Agle birthday me kitne din, ghante aur minute bache hain.' },
    { title: '100% Free Verification Slip', desc: 'Bina kisi charge ke A4 size verification report download karein.' },
  ],
  specifications: [
    { label: 'Calculation Accuracy', value: 'Exact Din, Mahina aur Saal' },
    { label: 'Leap Year Cycle', value: 'Automated 366-day cycle' },
    { label: 'Print Mode', value: 'Black & White / Color Slip' },
    { label: 'Privacy', value: '100% Browser Local Memory' },
  ],
  faqs: [
    {
      question: 'Sarkari naukri ke form me age cutoff date par kaise calculate hoti hai?',
      answer:
        'Notification me jo date di hoti hai (jaise 01-01-2027 ya 01-08-2027), us date se aapki janam tithi ko subtract kiya jata hai. Hamara tool leap years ko jod kar exact saal, mahine aur din nikalta hai.',
    },
    {
      question: 'DOB ke proof ke roop me kaun sa certificate mana jata hai?',
      answer:
        'Sarkari boards (UPSC, SSC, Railway) sirf Class 10 (High School/Matriculation) ke marksheet ya certificate par likhi date of birth ko hi valid proof maante hain.',
    },
    {
      question: 'OBC aur SC/ST ko kitne saal ki age relaxation milti hai?',
      answer:
        'Central Govt jobs me OBC (Non-Creamy Layer) ko 3 saal, SC/ST ko 5 saal aur PwD divyang candidates ko 10 saal ki upper age limit me chhoot milti hai.',
    },
    {
      question: 'Kya is age calculator ka verification slip bilkul free hai?',
      answer:
        'Haan, age calculate karna aur eligibility slip download karna 100% free hai. Is par koi watermark nahi hota.',
    },
  ],
};

export const PHOTO_PDF_SEO_DATA: SeoSectionData = {
  toolId: 'photopdf',
  title: 'Photo Book PDF Maker (Multiple Photos Ko Ek Single PDF Me Badlein)',
  subtitle:
    'Ghar baithe bina kisi app ke multiple photos ko ek clean printable A4 PDF booklet me combine karein. Custom caption, page number aur 100% free download.',
  howToSteps: [
    {
      step: 1,
      title: 'Photos Upload Karein',
      desc: 'Apne phone ya computer se JPG, PNG ya WEBP format ki jitni chahe photos drag & drop karein.',
    },
    {
      step: 2,
      title: 'Pages Ko Reorder & Rotate Karein',
      desc: 'Up/Down button se photo ka sequence badlein, 90 degree rotate karein aur zaroorat ho to caption likhein.',
    },
    {
      step: 3,
      title: 'Margin & Orientation Set Karein',
      desc: 'Portrait ya Landscape mode chunein, cover page par title likhein aur Color ya B&W print choose karein.',
    },
    {
      step: 4,
      title: 'Clean PDF Download Karein',
      desc: 'Print-ready high resolution PDF bina kisi watermark ke turant download karein.',
    },
  ],
  keyBenefits: [
    { title: 'Koi Page Limit Nahi', desc: '5 se lekar 50+ photos ko ek single PDF album me jod sakte hain.' },
    { title: 'Clean Margin Modes', desc: 'Book binding margin, compact margin ya borderless page options.' },
    { title: '1-Click B&W Filter', desc: 'Laser printer se saste me print nikalne ke lye monochrome mode.' },
    { title: 'Total Privacy Guarantee', desc: 'Photos kisi server par nahi jati, sab kuch aapke device me banta hai.' },
  ],
  specifications: [
    { label: 'Paper Standard', value: 'Standard A4 (Portrait / Landscape)' },
    { label: 'Supported Inputs', value: 'JPG, PNG, WEBP Images' },
    { label: 'PDF Quality', value: 'Vector PDF with 300 DPI Images' },
    { label: 'Pricing', value: '100% Free (Zero Watermark)' },
  ],
  faqs: [
    {
      question: 'Kya PDF download karne se pehle photos ka order badla ja sakta hai?',
      answer:
        'Haan, aap Up aur Down arrow click karke kisi bhi photo ko aage ya piche shift kar sakte hain aur unwanted photos ko delete kar sakte hain.',
    },
    {
      question: 'Kya har photo ke niche date ya caption likha ja sakta hai?',
      answer:
        'Bilkul, har image ke niche caption box diya gaya hai jisme aap description, date ya location likh sakte hain jo PDF me print hota hai.',
    },
    {
      question: 'Kya mobile se khinchi private photos safe hain?',
      answer:
        '100% safe hain. PDF generation algorithm aapke browser ke andar hi chalta hai. Koi bhi photo kisi bhi online server par upload nahi hoti.',
    },
    {
      question: 'Kya is PDF par koi company ka watermark aayega?',
      answer:
        'Nahi, hamara Photo Book PDF Maker poori tarah free hai aur download ki gayi file bilkul clean aur bina watermark ke milti hai.',
    },
  ],
};

export const CV_SEO_DATA: SeoSectionData = {
  toolId: 'cv',
  title: 'Professional CV & Resume Maker (ATS Friendly Free B&W aur ₹19 Color)',
  subtitle:
    'Naukri pane ke lye recruiter-approved professional bio-data aur resume banayein. Real-time preview, career summary, work experience, education aur skills sections ke sath.',
  howToSteps: [
    {
      step: 1,
      title: 'Personal Info & Contact Dalein',
      desc: 'Apna pura naam, job title, phone number, email address aur LinkedIn profile link enter karein.',
    },
    {
      step: 2,
      title: 'Experience & Projects Add Karein',
      desc: 'Pichle jobs aur projects me kiye gaye kaam ko action verbs aur bullet points me likhein.',
    },
    {
      step: 3,
      title: 'Education & Core Skills Dalein',
      desc: 'College degree, passing year aur technical skills ke tags add karein.',
    },
    {
      step: 4,
      title: 'Theme Select Karein & PDF Download Karein',
      desc: 'Free clean Black & White laser print mode download karein ya ₹19 me executive color theme unlock karein.',
    },
  ],
  keyBenefits: [
    { title: 'ATS Machine Scanner Pass', desc: 'Single-column structure jo corporate automated screening me pass hota hai.' },
    { title: 'Free B&W Laser Print Mode', desc: 'Interview me printout le jane ke lye minimalist high-contrast format.' },
    { title: '₹19 Executive Color Themes', desc: 'Corporate roles ke lye modern navy, emerald aur burgundy color templates.' },
    { title: 'Live Side-by-Side Preview', desc: 'Aap jo bhi type karte hain wo samne A4 sheet par instantly update hota hai.' },
  ],
  specifications: [
    { label: 'Paper Standard', value: 'A4 Single / Multi-Page' },
    { label: 'ATS Optimization', value: 'Scannable Fonts & Standard Headers' },
    { label: 'Free Tier', value: 'Clean Black & White Laser Format' },
    { label: 'Pro Tier', value: '₹19 Watermark-Free Color Themes' },
  ],
  faqs: [
    {
      question: 'Freshers ke lye Black & White resume kyun best mana jata hai?',
      answer:
        'Black & White resume clean hota hai, company ke ATS software me aasani se parse hota hai aur standard office laser printer par ink nahi failti.',
    },
    {
      question: 'Kya is tool se 1-page resume banaya ja sakta hai?',
      answer:
        'Haan, layout spacing is tarah design ki gayi hai ki ek standard fresher ya 2-3 saal experienced candidate ka data ek single A4 page me perfectly fit ho jaye.',
    },
    {
      question: 'Watermark-free color resume kaise download karein?',
      answer:
        'Color theme preview dekhne ke baad aap ₹19 ka simple UPI checkout karke instant watermark-free high definition PDF download kar sakte hain.',
    },
    {
      question: 'Agar page refresh ho jaye to kya mera data delete ho jayega?',
      answer:
        'Nahi, aapka sara data aapke browser ke local storage me automatically save rehta hai, refresh karne par bhi data wahi milega.',
    },
  ],
};

export const GST_SEO_DATA: SeoSectionData = {
  toolId: 'gst',
  title: 'GST Tax Calculator & Professional B2B/B2C Invoice Maker (₹19)',
  subtitle:
    '5%, 12%, 18%, 28% GST slabs par CGST, SGST aur IGST ka accurate split nikalein, HSN code verify karein aur official tax invoice PDF download karein.',
  howToSteps: [
    {
      step: 1,
      title: 'Tax Slabs & State Select Karein',
      desc: 'Same state sale ke lye CGST+SGST aur dusre state me sale ke lye IGST option choose karein.',
    },
    {
      step: 2,
      title: 'Base Price Ya Total Amount Enter Karein',
      desc: 'Exclusive mode me base price par tax jodein ya Inclusive mode me total amount se tax alag karein.',
    },
    {
      step: 3,
      title: 'Dukan & GSTIN Details Fill Karein',
      desc: 'Company name, GSTIN number, customer address aur item-wise HSN codes enter karein.',
    },
    {
      step: 4,
      title: 'Official GST Invoice Download Karein',
      desc: '₹19 me bina watermark wala compliant A4 GST tax bill export karein jo audit aur customer ke lye valid hai.',
    },
  ],
  keyBenefits: [
    { title: 'Automatic CGST / SGST Split', desc: 'Equal 9% + 9% split ya 18% IGST calculation automatically hota hai.' },
    { title: 'HSN Directory Lookup', desc: 'Popular items aur services ke standard HSN/SAC codes ki list.' },
    { title: 'Legal B2B & B2C Compliance', desc: 'CGST Act section 31 ke niyam ke mutabik mandatory serial number aur details.' },
    { title: '₹19 Instant PDF Export', desc: 'Direct print ya WhatsApp par customer ko official bill bhejne ki suvidha.' },
  ],
  specifications: [
    { label: 'GST Tax Slabs', value: '0%, 5%, 12%, 18%, 28%' },
    { label: 'Calculation Modes', value: 'Inclusive & Exclusive Formula' },
    { label: 'Invoice Format', value: 'Official A4 GST Tax Invoice' },
    { label: 'Pro Bill Export', value: '₹19 Watermark-Free Download' },
  ],
  faqs: [
    {
      question: 'CGST aur SGST kab lagta hai aur IGST kab lagta hai?',
      answer:
        'Jab buyer aur seller dono ek hi rajya (state) ke hote hain to CGST aur SGST barabar bat-te hain. Jab buyer dusre state ka ho to full IGST lagta hai.',
    },
    {
      question: 'Kya GST invoice par HSN code dalna anivarya hai?',
      answer:
        'Haan, jin vyapariyon ka turnover ₹5 crore tak hai unhe B2B bills par 4-digit HSN code aur ₹5 crore se upar walo ko 6-digit HSN code likhna zaroori hota hai.',
    },
    {
      question: 'Inclusive GST ka formula kya hota hai?',
      answer:
        'Formula: GST Amount = Total Value - (Total Value / (1 + (GST Rate / 100))). Hamara calculator is calculation ko 1 second me do decimal points tak accurate karta hai.',
    },
    {
      question: 'Official GST tax invoice download karne ka charge kya hai?',
      answer:
        'GST calculation tool 100% free hai. Official watermark-free A4 PDF tax bill generate karne ke lye ₹19 ka ek bar payment lagta hai.',
    },
  ],
};

export const BIODATA_SEO_DATA: SeoSectionData = {
  toolId: 'biodata',
  title: 'Free Marriage Biodata Maker Online (100% Free Basic & Royal Themes)',
  subtitle:
    'Shadi aur rishte ke liye 100% free matrimonial biodata banayein. Shubh symbol, photo, kundali, gotra, family details aur free high-resolution A4 PDF download karein bina kisi watermark ke.',
  howToSteps: [
    {
      step: 1,
      title: 'Matrimonial Theme Chunein',
      desc: 'Basic Free Clean B&W theme, Traditional Hindu (Ganesha/Floral), Islamic (Bismillah/Mehrab), ya Modern theme select karein.',
    },
    {
      step: 2,
      title: 'Personal Info & Kundali Dalein',
      desc: 'Candidate ka naam, DOB, height, education, job/salary, gotra, rashi, nakshatra aur manglik status fill karein.',
    },
    {
      step: 3,
      title: 'Family Details & Partner Expectations',
      desc: 'Father, mother, bhai-behen ke peshe, native place aur prospective partner se expectations add karein.',
    },
    {
      step: 4,
      title: 'Free PDF Download Karein (Basic Free / Royal ₹49)',
      desc: 'Ek sundar portrait photo upload karein aur Basic clean format 100% free me ya royal theme ₹49 me watermark-free download karein.',
    },
  ],
  keyBenefits: [
    { title: '100% Free Basic Format', desc: 'Bina watermark ka printable A4 PDF direct free download bina login ke.' },
    { title: 'Sanskarik Shubh Headers', desc: 'Shree Ganeshaya Namah, Bismillah ya secular shubh prateek.' },
    { title: 'Kundali & Astrology Columns', desc: 'Rashi, Nakshatra, Charan, Gotra, Nadi aur Gan ke organized fields.' },
    { title: 'Royal Ornate Decorative Borders', desc: 'Shahi darbar, ornate gold frames aur floral borders jo WhatsApp par impressive lagte hain.' },
  ],
  specifications: [
    { label: 'Basic Theme', value: '100% Free PDF (No Watermark)' },
    { label: 'Theme Variants', value: 'Hindu Royal, Islamic Nikah, Classic' },
    { label: 'Export Resolution', value: 'A4 Vector High-Definition PDF' },
    { label: 'Royal Themes Unlock', value: '₹49 One-Time Instant Access' },
  ],
  faqs: [
    {
      question: 'Kya FastUtility par marriage biodata download karna bilkul free hai?',
      answer:
        'Haan, Basic clean format bilkul 100% free hai jise aap bina kisi watermark ke high-resolution A4 PDF me download kar sakte hain. Royal Shahi palace themes ke liye optional ₹49 unlock charge hai.',
    },
    {
      question: 'Shadi ke biodata me kaun-kaun si baatein likhna zaroori hai?',
      answer:
        'Pura naam, janam tithi/samay/sthan, height, education, naukri aur salary, mata-pita ka vyavasay, bhai-behen ki details, gotra/kundali aur partner se apekshayein likhna zaroori hai.',
    },
    {
      question: 'Biodata ke lye photo kaise lagayein?',
      answer:
        'Hamare tool me aap photo upload karte hi royal gold ya floral frame ke andar auto-crop ho kar center me fit ho jati hai.',
    },
    {
      question: 'Kya religious header ko change kiya ja sakta hai?',
      answer:
        'Haan, aap "Shree Ganeshay Namah", "Om Namah Shivay", "Bismillah ir-Rahman ir-Rahim" ya simple English heading me se koi bhi chun sakte hain.',
    },
  ],
};
