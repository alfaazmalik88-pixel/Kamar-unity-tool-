export interface LandFaqItem {
  question: string;
  answer: string;
}

export const LAND_CONVERTER_FAQS: LandFaqItem[] = [
  {
    question: '1 Bigha mein kitne Square Feet (Sq Ft) aur Gaj hote hain?',
    answer:
      '1 Bigha ka size har Indian state mein alag hota hai. Uttar Pradesh aur Rajasthan mein 1 Pucca Bigha = 27,225 Sq Ft (3,025 Gaj) hota hai. Bihar aur Jharkhand mein lagbhag 27,220 Sq Ft, Madhya Pradesh mein 12,000 Sq Ft, aur West Bengal mein 14,400 Sq Ft hota hai. Isliye Converter ke upar pehle apna Indian State zaroor chunein.',
  },
  {
    question: 'Pucca Bigha aur Kaccha Bigha mein kya farq hota hai?',
    answer:
      'UP, Punjab aur Haryana ke kai zilon mein 1 Pucca Bigha = 3 Kaccha Bigha hota hai (yani Kaccha Bigha = 9,075 Sq Ft ya 1,008.33 Gaj). Wahin Rajasthan mein 1 Kaccha Bigha = 17,424 Sq Ft (1,936 Gaj) hota hai. Hamara calculator dono values alag-alag dikhata hai taaki deal karte waqt koi confusion na ho.',
  },
  {
    question: '1 Gaj mein kitne Square Feet aur Square Meter hote hain?',
    answer:
      '1 Gaj (Square Yard) bilkul fixed hota hai: 1 Gaj = 9 Square Feet (3 ft × 3 ft) aur lagbhag 0.8361 Square Meter. Jaise 100 Gaj ka plot = 900 Sq Ft = 83.61 Sq Meter hota hai.',
  },
  {
    question: '1 Acre mein kitne Bigha, Guntha, Cent aur Kanal hote hain?',
    answer:
      '1 Acre hamesha 43,560 Sq Ft (4,840 Gaj) ke barabar hota hai. Local units ke hisab se 1 Acre = 1.60 UP Pucca Bigha (32 Biswa), 40 Guntha (Maharashtra/Karnataka), 100 Cent (South India), ya 8 Kanal / 160 Marla (Punjab/Haryana) hota hai.',
  },
  {
    question: 'Registry (Sale Deed) mein zameen Square Meter mein kyon likhi hoti hai?',
    answer:
      'Sarkari registry aur revenue departments metric system follow karte hain, isliye Sale Deed mein plot ka area Square Meter (Varg Meter) ya Hectare mein darj hota hai. Aap Area Converter mein "Square Meter" select karke turant apne plot ka asli Gaj aur Sq Ft check kar sakte hain.',
  },
  {
    question: 'Kya yeh Land Converter tool free hai aur bina login ke chalta hai?',
    answer:
      'Haan, FastUtility ka Indian Land & Plot Area Converter 100% free hai aur bina kisi login ya registration ke aapke mobile aur computer browser par turant kaam karta hai.',
  },
];

export const KHATAUNI_FAQS: LandFaqItem[] = [
  {
    question: 'Khatauni mein Raqba 4 decimal (jaise 0.2530 Hectare) mein kyon likha hota hai?',
    answer:
      '1 Hectare mein 10,000 Square Meter hote hain. Jab Bhulekh Khatauni mein 4 decimal tak value likhi jati hai (jaise 0.2530 Ha), toh aakhiri ank 1 Square Meter ko dikhata hai. Yani 0.2530 Hectare = exact 2,530 Square Meter (~1 UP Pucca Bigha).',
  },
  {
    question: '0.2530 Hectare zameen UP mein kitne Bigha aur Biswa hoti hai?',
    answer:
      'Uttar Pradesh mein 1 Pucca Bigha lagbhag 0.2529 Hectare (2,529.29 Sq m) ke barabar hota hai. Isliye Khatauni mein 0.2530 Hectare ka matlab lagbhag 1.0003 Pucca Bigha (20.01 Biswa ya 3,025.85 Gaj) hota hai.',
  },
  {
    question: 'Joint Khatauni mein Hissa / Batwara (Share) kaise calculate karein?',
    answer:
      'Khatauni Calculator mein apna 4-decimal Hectare Raqba daalne ke baad "Hissa / Batwara (Share)" section se 1/2, 1/3, 1/4 chunein. Agar hissa alag hai (jaise 2/5 ya 6 bhaiyon ka barabar hissa), toh "Custom" tab par click karke exact fraction ya owners ki sankhya daalein.',
  },
  {
    question: 'Apne state ki asli Khatauni ya Jamabandi online kaise dekhein?',
    answer:
      'Aap calculator ke neeche diye gaye "Official Bhulekh Portals" section se UP Bhulekh (upbhulekh.gov.in), Bihar Bhumi, Rajasthan Apna Khata, MP Bhulekh ya Haryana Jamabandi ki sarkari website par jakar Gata/Khasra number se apni Khatauni nakal dekh sakte hain.',
  },
  {
    question: 'Kya hum Khatauni Hissa calculation ka result WhatsApp par bhej sakte hain?',
    answer:
      'Haan! Hissa calculate karne ke baad "Share Result on WhatsApp" button par click karke aap Hectare, Bigha, Biswa, Gaj aur Sq Ft ki poori breakdown summary 1 click me parivar ya lekhpal ke saath share kar sakte hain, ya "Copy Summary" se copy kar sakte hain.',
  },
  {
    question: 'Kya website par daala gaya mera Khatauni data kisi server par save hota hai?',
    answer:
      'Bilkul nahi. Saari calculations 100% aapke browser ke andar hoti hain. Koi bhi number, share detail ya location server par store nahi kiya jata.',
  },
];
