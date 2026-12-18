export type BlogCategory = 'converter' | 'khatauni';

export interface BlogSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  exampleTable?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  id: string;
  slug: string;
  category: BlogCategory;
  categoryLabel: string;
  title: string;
  excerpt: string;
  readTime: string;
  updatedAt: string;
  sections: BlogSectionBlock[];
  keyTakeaway: string;
}

export const BLOG_POSTS: BlogPost[] = [
  // =========================================================
  // 5 BLOGS FOR AREA CONVERTER
  // =========================================================
  {
    id: 'conv-1',
    slug: 'bigha-biswa-katha-state-wise-farq',
    category: 'converter',
    categoryLabel: 'Area Converter',
    title: 'Bigha, Biswa aur Katha Kya Hota Hai? Har State Mein Alag Kyon Hota Hai?',
    excerpt:
      'UP, Rajasthan, Bihar, MP aur West Bengal mein 1 Bigha ka size alag kyon hota hai? Pucca aur Kaccha Bigha ka poora hisab Hinglish mein samjhein.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Bigha ek standard unit nahi hai',
        paragraphs: [
          'Bahut log yeh galti karte hain ki woh sochte hain poori India mein 1 Bigha ek hi barabar hota hai. Sach yeh hai ki Bigha, Biswa aur Katha paramparik (traditional) local units hain jinhe alag-alag states mein alag measurement se naapa jata hai.',
          'Isi wajah se Uttar Pradesh ka 1 Pucca Bigha aur Madhya Pradesh ka 1 Bigha area mein bilkul alag hote hain. Agar aap dusre state mein plot ya kheti ki zameen dekh rahe hain, toh state select karke convert karna bahut zaroori hai.',
        ],
      },
      {
        heading: 'State-wise 1 Bigha ka comparison (Sq Ft aur Gaj mein)',
        paragraphs: [
          'Neeche diye gaye table se aap dekh sakte hain ki alag-alag rajyon mein 1 Bigha aur uske sub-unit (Biswa ya Katha) ka area kitna hota hai:',
        ],
        exampleTable: {
          headers: ['State', '1 Bigha (Sq Ft)', '1 Bigha (Gaj)', 'Sub-Unit'],
          rows: [
            ['Uttar Pradesh (Pucca)', '27,225 Sq Ft', '3,025 Gaj', '20 Biswa (1,361.25 Sq Ft/Biswa)'],
            ['Rajasthan (Pucca)', '27,225 Sq Ft', '3,025 Gaj', '20 Biswa (1,361.25 Sq Ft/Biswa)'],
            ['Bihar & Jharkhand', '27,220 Sq Ft', '3,024.44 Gaj', '20 Katha (1,361 Sq Ft/Katha)'],
            ['Madhya Pradesh', '12,000 Sq Ft', '1,333.33 Gaj', '20 Biswa (600 Sq Ft/Biswa)'],
            ['West Bengal', '14,400 Sq Ft', '1,600 Gaj', '20 Katha (720 Sq Ft/Katha)'],
            ['Gujarat (Vigha)', '17,424 Sq Ft', '1,936 Gaj', '16 Guntha (1,089 Sq Ft/Guntha)'],
          ],
        },
      },
      {
        heading: 'Biswa aur Katha kaise samjhein?',
        paragraphs: [
          'North India (UP, Rajasthan, MP, Haryana, Punjab) mein 1 Bigha ke 20 barabar hisse kiye jate hain, jinhe Biswa kaha jata hai. Wahin Bihar, Jharkhand aur West Bengal mein Bigha ko 20 Katha mein baanta jata hai. Assam mein 1 Bigha = 5 Katha hota hai.',
        ],
        bullets: [
          'UP mein 1 Biswa = 1,361.25 Sq Ft = 151.25 Gaj hota hai.',
          '10 Biswa zameen matlab aadha (0.5) Pucca Bigha.',
          'Hamesha Area Converter tab mein apna state select karke exact value check karein.',
        ],
      },
    ],
    keyTakeaway:
      'Kisi bhi deal se pehle yeh zaroor confirm karein ki saamne wala Pucca Bigha bol raha hai ya Kaccha Bigha, aur kis state ke hisab se naap raha hai.',
  },
  {
    id: 'conv-2',
    slug: 'gaj-aur-square-feet-mein-plot-kaise-naapein',
    category: 'converter',
    categoryLabel: 'Area Converter',
    title: 'Gaj (Square Yard) aur Square Feet (Sq Ft) Mein Plot Kaise Naaptein Hain?',
    excerpt:
      '100 Gaj, 150 Gaj ya 200 Gaj plot kitne Square Feet ka hota hai? Shehri aur semi-urban plots naapne ka sabse aasan tarika.',
    readTime: '3 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: '1 Gaj = 9 Square Feet: Sabse Simple Formula',
        paragraphs: [
          'Delhi NCR, Noida, Ghaziabad, Lucknow, Jaipur aur Haryana ke zyadaatar residential plots Gaj (Square Yard) mein beche jate hain. Ek Gaj mein 3 feet lambai aur 3 feet chaudai hoti hai, yani 3 × 3 = 9 Square Feet.',
          'Isliye jab bhi aapko Gaj ko Sq Ft mein badalna ho, bas 9 se multiply (guna) kar dein. Aur agar Sq Ft ko Gaj mein badalna ho toh 9 se divide (bhaag) kar dein.',
        ],
      },
      {
        heading: 'Popular Residential Plot Sizes Table',
        paragraphs: [
          'Naye plot buyers aksar 50 Gaj se 250 Gaj tak ke plots dekhte hain. Neeche standard plot sizes ka chart diya gaya hai:',
        ],
        exampleTable: {
          headers: ['Plot Size (Gaj)', 'Total Sq Ft', 'Common Dimensions (Approx)', 'Sq Meter'],
          rows: [
            ['50 Gaj', '450 Sq Ft', '15 ft × 30 ft', '41.81 Sq m'],
            ['100 Gaj', '900 Sq Ft', '20 ft × 45 ft / 30 × 30', '83.61 Sq m'],
            ['150 Gaj', '1,350 Sq Ft', '25 ft × 54 ft', '125.42 Sq m'],
            ['200 Gaj', '1,800 Sq Ft', '30 ft × 60 ft', '167.23 Sq m'],
            ['300 Gaj', '2,700 Sq Ft', '45 ft × 60 ft', '250.84 Sq m'],
          ],
        },
      },
      {
        heading: 'Registry mein Square Meter kyon likha hota hai?',
        paragraphs: [
          'Bhale hi property dealer aapko plot Gaj mein bataye, lekin sarkari registry (Sale Deed) mein area aksar Square Meter (Varg Meter) mein likha jata hai. 1 Gaj lagbhag 0.8361 Square Meter ke barabar hota hai, yani 100 Gaj ka plot registry mein lagbhag 83.61 Sq Meter likha milega.',
        ],
      },
    ],
    keyTakeaway:
      'Gaj se Sq Ft nikalne ke liye 9 se guna karein aur registry check karte waqt Sq Meter ko Area Converter mein daal kar turant verify kar lein.',
  },
  {
    id: 'conv-3',
    slug: '1-acre-mein-kitne-bigha-guntha-hectare',
    category: 'converter',
    categoryLabel: 'Area Converter',
    title: '1 Acre Mein Kitne Bigha, Guntha aur Hectare Hote Hain? Complete Guide',
    excerpt:
      'Acre ek international standard unit hai. Jaaniye 1 Acre mein kitne Sq Ft, Gaj, Guntha, Cent aur alag-alag states ke Bigha hote hain.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: '1 Acre ki Fixed Value kya hoti hai?',
        paragraphs: [
          'Bigha ki tarah Acre state-to-state change nahi hota. Poori duniya aur poori India mein 1 Acre hamesha barabar hota hai. Badi agricultural lands, farmhouses aur industrial plots aksar Acre mein naape jate hain.',
        ],
        bullets: [
          '1 Acre = 43,560 Square Feet (Sq Ft)',
          '1 Acre = 4,840 Square Yard (Gaj)',
          '1 Acre = 4,046.86 Square Meter (Sq m)',
          '1 Acre = 0.4047 Hectare (aur 1 Hectare = 2.471 Acre)',
        ],
      },
      {
        heading: '1 Acre mein alag-alag Indian Units',
        paragraphs: [
          'India ke alag-alag hisson mein Acre ko local units ke sath joda jata hai. Maharashtra, Karnataka aur Gujarat mein Guntha chalta hai, jabki South India mein Cent aur North India mein Bigha/Kanal chalta hai:',
        ],
        exampleTable: {
          headers: ['Region / State', '1 Acre Equivalent', 'Single Unit Size'],
          rows: [
            ['Maharashtra & Karnataka', '40 Guntha', '1 Guntha = 1,089 Sq Ft (121 Gaj)'],
            ['Kerala, TN, Andhra', '100 Cent', '1 Cent = 435.6 Sq Ft'],
            ['Uttar Pradesh (Pucca)', '1.60 Bigha (32 Biswa)', '1 Pucca Bigha = 27,225 Sq Ft'],
            ['Punjab & Haryana', '8 Kanal', '1 Kanal = 5,445 Sq Ft (20 Marla)'],
            ['West Bengal', '3.025 Bigha', '1 Bigha = 14,400 Sq Ft'],
          ],
        },
      },
      {
        heading: 'Bank Loan aur Valuation mein Acre ka role',
        paragraphs: [
          'Bank aur revenue officers valuation nikalte waqt aksar Hectare ko Acre mein badalte hain kyunki Kisan Credit Card (KCC) aur crop insurance limits per-Acre ya per-Hectare ke hisab se set hoti hain.',
        ],
      },
    ],
    keyTakeaway:
      '1 Acre hamesha 43,560 Sq Ft (4,840 Gaj) hota hai. Agar 1 Hectare ko Acre mein samajhna ho, toh mota-mota 2.47 Acre yaad rakhein.',
  },
  {
    id: 'conv-4',
    slug: 'punjab-haryana-kanal-aur-marla-calculation',
    category: 'converter',
    categoryLabel: 'Area Converter',
    title: 'Punjab aur Haryana Mein Kanal aur Marla Kaise Calculate Karein?',
    excerpt:
      'Chandigarh, Mohali, Ludhiana, Gurugram aur Karnal mein Kanal aur Marla bahut common hain. 1 Kanal, 10 Marla aur 5 Marla ka exact hisab jaanein.',
    readTime: '3 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Kanal aur Marla ka rishta kya hai?',
        paragraphs: [
          'Punjab, Haryana, Himachal Pradesh aur Jammu & Kashmir mein plot aur zameen naapne ke liye Kanal aur Marla standard units hain. Yeh system Acre par based hota hai, isliye iska hisab bahut seedha hai.',
          '1 Acre mein pure 8 Kanal hote hain, aur har 1 Kanal mein 20 Marla hote hain. Iska matlab 1 Acre = 160 Marla.',
        ],
      },
      {
        heading: 'Marla aur Kanal ki exact values',
        paragraphs: [
          'Standard Karam (5.5 feet) ke hisab se 1 Marla = 9 Square Karam = 272.25 Square Feet hota hai. Neeche common plot sizes dekhein:',
        ],
        exampleTable: {
          headers: ['Unit', 'Square Feet (Sq Ft)', 'Gaj (Sq Yd)', 'Share of Acre'],
          rows: [
            ['1 Marla', '272.25 Sq Ft', '30.25 Gaj', '1/160 Acre'],
            ['5 Marla', '1,361.25 Sq Ft', '151.25 Gaj', '1/32 Acre'],
            ['10 Marla', '2,722.50 Sq Ft', '302.50 Gaj', '1/16 Acre'],
            ['1 Kanal (20 Marla)', '5,445 Sq Ft', '605 Gaj', '1/8 Acre'],
            ['4 Kanal', '21,780 Sq Ft', '2,420 Gaj', '0.50 Acre'],
          ],
        },
      },
      {
        heading: 'Sarsai kya hota hai?',
        paragraphs: [
          'Jamabandi records mein Marla se bhi chhoti unit "Sarsai" dikh sakti hai. 1 Marla mein 9 Sarsai hote hain (yani 1 Sarsai = 30.25 Sq Ft). Jab kisi bhai-bandhu ka hissa point mein aata hai toh patwari Kanal-Marla-Sarsai mein likhte hain.',
        ],
      },
    ],
    keyTakeaway:
      '1 Kanal = 20 Marla = 605 Gaj (5,445 Sq Ft) aur 1 Marla = 30.25 Gaj (272.25 Sq Ft). Area Converter tab mein aap sidha Kanal ya Marla daal kar check kar sakte hain.',
  },
  {
    id: 'conv-5',
    slug: 'plot-kharidte-waqt-area-conversion-ki-5-galtiyan',
    category: 'converter',
    categoryLabel: 'Area Converter',
    title: 'Plot Kharidte Waqt Area Conversion Mein Hone Wali 5 Badi Galtiyan',
    excerpt:
      'Broker ki baaton mein aakar token dene se pehle yeh 5 conversion traps zaroor check karein, warna lakho rupaye ka nuksan ho sakta hai.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: '1. Pucca Bigha aur Kaccha Bigha mein confuse hona',
        paragraphs: [
          'UP aur Rajasthan ke kai zilon mein deal "Bigha" mein boli jati hai, lekin buyer Pucca Bigha samajh leta hai jabki seller Kaccha Bigha gin raha hota hai. UP mein Kaccha Bigha Pucca Bigha ka sirf 1/3 (ek tihaai) hota hai!',
        ],
      },
      {
        heading: '2. Super Area vs Carpet / Plot Area ka chakkar',
        paragraphs: [
          'Colony ya plotted development mein kai baar rasta (road area) jod kar Bigha ya Gaj bataya jata hai, jabki registry sirf aapke actual boundary-wall plot ki hoti hai. Hamesha front × depth (feet mein) naap kar 9 se divide karke apna asli Gaj check karein.',
        ],
      },
      {
        heading: '3. Alag state ka conversion factor laga dena',
        paragraphs: [
          'Agar koi MP ka vyakti Noida ya Lucknow mein zameen dekhe aur 12,000 Sq Ft ko 1 Bigha maan le, toh calculation poori tarah galat ho jayegi kyunki UP mein 1 Pucca Bigha 27,225 Sq Ft ka hota hai.',
        ],
      },
      {
        heading: '4. Round-off ke chakkar mein chhota nuksan',
        paragraphs: [
          'Kai log 1 Hectare ko 4 Bigha maan lete hain, jabki UP mein 1 Hectare = 3.9537 Pucca Bigha hota hai (4 Bigha se lagbhag 1 Biswa kam!). Badi zameen mein yeh chhota sa farq kai lakh rupaye ka antar daal deta hai.',
        ],
        bullets: [
          '1 Hectare = 10,000 Sq Meter = 1,07,639.10 Sq Ft.',
          'UP mein 1 Hectare = 3.9537 Pucca Bigha (4 Bigha nahi).',
          'Hamesha 4 decimal tak calculation karein.',
        ],
      },
      {
        heading: '5. Khatauni aur Registry ke units match na karna',
        paragraphs: [
          'Khatauni mein zameen Hectare mein hoti hai aur purani registry mein Bigha ya Sq Meter mein. Deal final karne se pehle dono ko ek hi unit (jaise Sq Ft ya Gaj) mein convert karke milaan zaroor karein.',
        ],
      },
    ],
    keyTakeaway:
      'Zameen ki deal mein andaza (guesswork) bilkul na chalayein. Token dene se pehle exact state select karke Sq Ft aur Gaj mein final area verify karein.',
  },

  // =========================================================
  // 5 BLOGS FOR KHATAUNI CALCULATOR (HECTARE & HISSA)
  // =========================================================
  {
    id: 'kha-1',
    slug: 'khatauni-4-decimal-hectare-raqba-kaise-badlein',
    category: 'khatauni',
    categoryLabel: 'Khatauni Calculator',
    title: 'Khatauni Mein Likha 4-Decimal Hectare (Raqba) Bigha aur Gaj Mein Kaise Badlein?',
    excerpt:
      'Bhulekh Khatauni mein 0.2530 ya 0.1260 jaisa 4-decimal number kyon likha hota hai? Isse Bigha, Biswa, Gaj aur Sq Ft mein badalne ka aasan tarika.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Khatauni mein 4 decimal (jaise 0.2530) kyon hote hain?',
        paragraphs: [
          'Sarkari revenue records (Bhulekh / Khatauni) mein zameen ka Raqba (Area) Hectare mein darj hota hai aur dashamlav (decimal) ke baad 4 ank likhe jate hain, jaise 0.1260, 0.2530, ya 1.4120.',
          'Iska science bahut simple hai: 1 Hectare mein 10,000 Square Meter hote hain. Jab hum 4 decimal tak likhte hain (0.0001 Hectare), toh aakhiri digit seedha 1 Square Meter ko dikhata hai! Yani 0.2530 Hectare ka matlab hai exact 2,530 Square Meter.',
        ],
      },
      {
        heading: '0.2530 Hectare ka UP example',
        paragraphs: [
          'UP mein 1 Pucca Bigha lagbhag 2,529.29 Square Meter (0.2529 Hectare) ka hota hai. Isi wajah se jab Khatauni mein 0.2530 Hectare likha dikhta hai, toh gaon-dehat mein log use 1 Pucca Bigha kehte hain.',
        ],
        exampleTable: {
          headers: ['Khatauni Raqba (Ha)', 'Square Meter', 'UP Pucca Bigha', 'UP Biswa', 'Gaj (Sq Yd)'],
          rows: [
            ['0.1000 Ha', '1,000 Sq m', '0.3954 Bigha', '7.91 Biswa', '1,195.99 Gaj'],
            ['0.1260 Ha', '1,260 Sq m', '0.4982 Bigha', '9.96 Biswa', '1,506.95 Gaj'],
            ['0.2530 Ha', '2,530 Sq m', '1.0003 Bigha', '20.01 Biswa', '3,025.85 Gaj'],
            ['0.5000 Ha', '5,000 Sq m', '1.9768 Bigha', '39.54 Biswa', '5,979.95 Gaj'],
            ['1.0000 Ha', '10,000 Sq m', '3.9537 Bigha', '79.07 Biswa', '11,959.90 Gaj'],
          ],
        },
      },
      {
        heading: 'Khatauni Calculator se turant kaise check karein?',
        paragraphs: [
          'Aapko haath se guna-bhaag karne ki zaroorat nahi hai. Khatauni Calculator tab mein apna State chunein, "Khatauni Hectare (Raqba)" box mein 4-decimal number daalein, aur turant Bigha (Pucca/Kaccha), Biswa/Katha, Gaj, Sq Ft aur Acre mein result paayein.',
        ],
      },
    ],
    keyTakeaway:
      'Khatauni ke Hectare ko 10,000 se multiply karne par exact Square Meter milta hai. Example: 0.2530 Ha = 2,530 Sq Meter (~1 UP Pucca Bigha).',
  },
  {
    id: 'kha-2',
    slug: 'khatauni-hissa-batwara-share-calculator-guide',
    category: 'khatauni',
    categoryLabel: 'Khatauni Calculator',
    title: 'Khatauni Mein Hissa / Batwara (Share) Kaise Nikalein? Joint Khata Guide',
    excerpt:
      'Ek hi Khatauni mein 2, 3, 4 ya zyada Sah-Khatedar (co-owners) hon toh apna exact hissa Hectare, Bigha aur Gaj mein kaise calculate karein.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Sah-Khatedari (Joint Khata) mein Hissa kya hota hai?',
        paragraphs: [
          'Gaon aur kheti ki zameen mein aksar ek hi Gata / Khasra number par poore parivar ya kai bhaiyon ka naam ek saath darj hota hai. Khatauni mein kul Raqba ek saath likha hota hai (jaise 0.5060 Hectare) aur har khatedar ka hissa fraction mein (jaise 1/2, 1/3, 1/4, ya 2/5) hota hai.',
        ],
      },
      {
        heading: 'Example: 0.5060 Hectare mein 4 bhaiyon ka Batwara',
        paragraphs: [
          'Maan lijiye UP mein kul Khatauni Raqba 0.5060 Hectare hai (jo lagbhag 2 Pucca Bigha hota hai) aur isme 4 bhaiyon ka barabar hissa (1/4) hai. Toh ek bhai ka hissa hoga:',
        ],
        bullets: [
          'Hectare mein share: 0.5060 × (1/4) = 0.1265 Hectare',
          'Bigha (Pucca) mein: ~0.5001 Bigha (lagbhag aadha Bigha)',
          'Biswa mein: 10.00 Biswa',
          'Gaj (Sq Yd) mein: 1,512.93 Gaj',
          'Square Feet mein: 13,616.35 Sq Ft',
        ],
      },
      {
        heading: 'Unequal Share (jaise 2/5) ya Custom Owners kaise nikalein?',
        paragraphs: [
          'Agar kisi zameen mein hissa barabar nahi hai (jaise kisi ne 2/5 hissa kharida ho ya virasat mein 1/6 mila ho), toh Khatauni Calculator ke Hissa / Batwara section mein "Custom" button dabakar aap seedha fraction (2/5) ya "Number of Owners" (jaise 6) daal kar ek vyakti ka exact hissa nikal sakte hain.',
          'Calculation ke baad "Share Result on WhatsApp" button se aap poori summary parivar ya patwari ke saath WhatsApp par bhej sakte hain.',
        ],
      },
    ],
    keyTakeaway:
      'Zameen kharidne ya batwara karne se pehle total Raqba ko owner ke exact fraction se multiply karke Hectare aur Sq Ft dono mein hissa verify kar lein.',
  },
  {
    id: 'kha-3',
    slug: 'up-bhulekh-bihar-bhumi-apna-khata-kaise-dekhein',
    category: 'khatauni',
    categoryLabel: 'Khatauni Calculator',
    title: 'UP Bhulekh, Bihar Bhumi aur Apna Khata Online Kaise Dekhein? Step-by-Step',
    excerpt:
      'Ghar baithe mobile se apni asli Khatauni ya Jamabandi nakal kaise check karein? UP, Bihar, Rajasthan, MP aur Haryana ke sarkari portals ki jankari.',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Online Khatauni dekhne ke liye kya chahiye?',
        paragraphs: [
          'Ab aapko har chhoti jankari ke liye tehsil ya lekhpal ke chakkar lagane ki zaroorat nahi hai. Apne state ke official Bhulekh portal par jakar aap sirf 2 minute mein apni zameen ki nakal dekh sakte hain. Aapke paas inme se koi ek jankari honi chahiye:',
        ],
        bullets: [
          'Zila (District), Tehsil aur Gaon (Village) ka naam',
          'Khasra / Gata Sankhya (Plot Number), YA',
          'Khata Sankhya, YA',
          'Khatedar (Owner) ka naam',
        ],
      },
      {
        heading: 'Top 5 States ke Official Bhulekh Portals',
        paragraphs: [
          'Hamesha sirf ".gov.in" ya ".nic.in" wali official government websites ka hi upyog karein. Hamare Khatauni Calculator ke neeche aapko in sabhi portals ke direct safe links mil jayenge:',
        ],
        exampleTable: {
          headers: ['State', 'Official Portal Name', 'Website Address'],
          rows: [
            ['Uttar Pradesh', 'UP Bhulekh', 'upbhulekh.gov.in'],
            ['Bihar', 'Bihar Bhumi', 'biharbhumi.bihar.gov.in'],
            ['Rajasthan', 'Apna Khata', 'apnakhata.raj.nic.in'],
            ['Madhya Pradesh', 'MP Bhulekh', 'mpbhulekh.gov.in'],
            ['Haryana', 'Haryana Jamabandi', 'jamabandi.nic.in'],
          ],
        },
      },
      {
        heading: 'Digital nakal aur certified copy mein farq',
        paragraphs: [
          'Portal se download ki gayi copy sirf jaankari (informational purpose) ke liye hoti hai. Agar aapko bank loan, court case ya registry ke liye certified copy chahiye, toh tehsil ke Jan Seva Kendra (CSC) ya Lokvani se digitally signed Khatauni nikalwayein.',
        ],
      },
    ],
    keyTakeaway:
      'Official Bhulekh portal se apna 4-decimal Hectare Raqba note karein aur hamare Khatauni Calculator mein daal kar turant Bigha, Biswa aur Gaj jaanein.',
  },
  {
    id: 'kha-4',
    slug: 'khatauni-gata-khasra-khata-number-aur-raqba-meaning',
    category: 'khatauni',
    categoryLabel: 'Khatauni Calculator',
    title: 'Khatauni ke Gata / Khasra Number, Khata Number aur Raqba Ka Matlab Samjhein',
    excerpt:
      'Khatauni par likhe mushkil revenue shabd jaise Khasra, Gata, Khata, Raqba, Khatedar aur Dakhil Kharij ka asaan Hinglish matlab.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: '1. Khasra ya Gata Number kya hota hai?',
        paragraphs: [
          'Gaon ke naksha (shajra) mein har zameen ke tukde ko ek unique number diya jata hai. UP mein ise Gata Sankhya aur Rajasthan/MP/Bihar mein Khasra Number kaha jata hai. Ek Gata ek specific plot ki location aur boundary batata hai.',
        ],
      },
      {
        heading: '2. Khata Number (Account Number) kya hai?',
        paragraphs: [
          'Ek kisan ya parivar ke paas gaon mein alag-alag jagah par 3-4 Gata/Khasra ho sakte hain. Un sabhi ko milakar ek Khata Number banaya jata hai. Isse pata chalta hai ki ek malik ya parivar ke paas kul kitni zameen hai.',
        ],
      },
      {
        heading: '3. Raqba, Lagaan aur Dakhil Kharij',
        paragraphs: [
          'Khatauni ke columns mein kuch aur zaroori terms bhi hote hain jinhe samajhna har zameen malik ke liye faydemand hai:',
        ],
        bullets: [
          'Raqba (रकबा): Zameen ka kul area, jo Hectare mein 4 decimal tak likha hota hai.',
          'Khatedar (खातेदार): Zameen ke kanooni malik ya sah-malikon ka naam aur pita/pati ka naam.',
          'Dakhil Kharij (Mutation): Jab zameen bikti hai ya virasat mein aati hai, toh purane malik ka naam hatakar naye malik ka naam Khatauni mein chadhane ki prakriya.',
          'Aadesh (Orders): Agar zameen par koi bank loan (Bandhak), court stay ya batwara order hua hai, toh woh Aadesh column mein dikhta hai.',
        ],
      },
    ],
    keyTakeaway:
      'Kisi bhi zameen ki deal karne se pehle Khatauni ka Aadesh column zaroor padhein taaki pata chale zameen par koi bank loan ya vivad toh nahi hai.',
  },
  {
    id: 'kha-5',
    slug: 'pucca-vs-kaccha-bigha-in-khatauni-up-rajasthan',
    category: 'khatauni',
    categoryLabel: 'Khatauni Calculator',
    title: 'Pucca Bigha vs Kaccha Bigha in Khatauni: UP aur Rajasthan Mein Asli Farq',
    excerpt:
      'Sarkari Khatauni Hectare mein hoti hai, par gaon mein log Kaccha aur Pucca Bigha bolte hain. UP aur Rajasthan mein dono ka exact conversion samjhein.',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Sarkari record vs local bol-chaal',
        paragraphs: [
          'Aapko kisi bhi nai Khatauni par "Pucca Bigha" ya "Kaccha Bigha" likha nahi milega—wahan hamesha Hectare likha hota hai. Lekin jab aap khet par jakar baat karte hain, toh Western UP (Meerut, Muzaffarnagar, Saharanpur, Bulandshahr) aur Rajasthan ke kai zilon mein log Kaccha Bigha mein hisab lagate hain.',
        ],
      },
      {
        heading: 'UP aur Rajasthan mein Pucca vs Kaccha Bigha',
        paragraphs: [
          'Dhyan dein ki UP ka Kaccha Bigha aur Rajasthan ka Kaccha Bigha alag-alag size ke hote hain:',
        ],
        exampleTable: {
          headers: ['State', 'Pucca Bigha', 'Kaccha Bigha', 'Relation'],
          rows: [
            ['Uttar Pradesh', '27,225 Sq Ft (~0.2529 Ha)', '9,075 Sq Ft (~0.0843 Ha)', '1 Pucca = 3 Kaccha Bigha'],
            ['Rajasthan', '27,225 Sq Ft (~0.2529 Ha)', '17,424 Sq Ft (~0.1619 Ha)', '1 Kaccha = ~0.64 Pucca Bigha'],
            ['Haryana / Punjab', '27,225 Sq Ft (~0.2529 Ha)', '9,075 Sq Ft (~0.0843 Ha)', '1 Pucca = 3 Kaccha Bigha'],
          ],
        },
      },
      {
        heading: 'Batwara karte waqt dhokhe se kaise bachein?',
        paragraphs: [
          'Jab Khatauni mein 0.2530 Hectare likha ho, toh UP mein woh 1 Pucca Bigha (ya 3 Kaccha Bigha) hota hai. Agar koi kahe ki aapka hissa "1 Bigha" hai, toh turant hamare Khatauni Calculator mein UP ya Rajasthan select karke dono values (Bigha Pucca aur Bigha Kaccha) ek saath dekh lein.',
        ],
      },
    ],
    keyTakeaway:
      'UP mein 1 Pucca Bigha = 3 Kaccha Bigha (9,075 Sq Ft each) hota hai, jabki Rajasthan mein Kaccha Bigha 17,424 Sq Ft ka hota hai. Calculator mein state select karke dono dekhein.',
  },
];
