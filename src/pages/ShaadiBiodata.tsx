import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Upload,
  Lock,
  Sparkles,
  Crown,
  X,
} from 'lucide-react';
import SeoSection from '../components/common/SeoSection';
import WhatsAppShareButton from '../components/common/WhatsAppShareButton';
import TrustBadge from '../components/common/TrustBadge';
import { BIODATA_SEO_DATA } from '../data/toolSeoData';
import { exportHighResolutionPdf } from '../utils/pdfExportEngine';
import {
  startRazorpayCheckout,
  type RazorpayPaymentReceipt,
} from '../utils/razorpayCheckout';

interface ShaadiBiodataProps {
  onBack: () => void;
}

type LayoutVariant =
  | 'free-minimal-word'
  | 'royal-ornate-frame'
  | 'royal-left-pillar'
  | 'royal-right-pillar'
  | 'royal-shahi-banner'
  | 'royal-medallion'
  | 'royal-mehrab-arch'
  | 'royal-darbar-split'
  | 'royal-treasury-boxes'
  | 'royal-timeline'
  | 'royal-palace-cards'
  | 'royal-velvet-zari'
  | 'classic-frame'
  | 'classic-left-sidebar'
  | 'classic-right-sidebar'
  | 'classic-top-banner'
  | 'classic-centered';

interface BiodataTemplate {
  id: number;
  category: 'royal' | 'classic';
  name: string;
  subtitle: string;
  isFree: boolean;
  price: number;
  primaryColor: string;
  secondaryColor: string;
  bgColor: string;
  borderColor: string;
  variant: LayoutVariant;
}

const BIODATA_TEMPLATES: BiodataTemplate[] = [
  // ================= 20 ROYAL SHAHI PALACE THEMES =================
  {
    id: 1,
    category: 'royal',
    name: 'Basic Royal B&W (100% Free)',
    subtitle: 'Minimal Clean Word-Style Format (Free Download)',
    isFree: true,
    price: 0,
    primaryColor: '#111827',
    secondaryColor: '#374151',
    bgColor: '#ffffff',
    borderColor: '#333333',
    variant: 'free-minimal-word',
  },
  {
    id: 2,
    category: 'royal',
    name: 'Royal 2 (₹49)',
    subtitle: 'Maharaja Maroon & Gold Palace',
    isFree: false,
    price: 49,
    primaryColor: '#7f1d1d',
    secondaryColor: '#b45309',
    bgColor: '#fffbeb',
    borderColor: '#b45309',
    variant: 'royal-ornate-frame',
  },
  {
    id: 3,
    category: 'royal',
    name: 'Royal 3 (₹49)',
    subtitle: 'Mewar Saffron Left Shahi Pillar',
    isFree: false,
    price: 49,
    primaryColor: '#9a3412',
    secondaryColor: '#d97706',
    bgColor: '#fffbeb',
    borderColor: '#b45309',
    variant: 'royal-left-pillar',
  },
  {
    id: 4,
    category: 'royal',
    name: 'Royal 4 (₹49)',
    subtitle: 'Mysore Emerald Right Shahi Pillar',
    isFree: false,
    price: 49,
    primaryColor: '#064e3b',
    secondaryColor: '#d97706',
    bgColor: '#fefce8',
    borderColor: '#b45309',
    variant: 'royal-right-pillar',
  },
  {
    id: 5,
    category: 'royal',
    name: 'Royal 5 (₹49)',
    subtitle: 'Udaipur Navy & Gold Shahi Banner',
    isFree: false,
    price: 49,
    primaryColor: '#1e3a8a',
    secondaryColor: '#d97706',
    bgColor: '#fffbeb',
    borderColor: '#b45309',
    variant: 'royal-shahi-banner',
  },
  {
    id: 6,
    category: 'royal',
    name: 'Royal 6 (₹49)',
    subtitle: 'Jaipur Rose Palace Lotus Medallion',
    isFree: false,
    price: 49,
    primaryColor: '#881337',
    secondaryColor: '#b45309',
    bgColor: '#fff1f2',
    borderColor: '#be123c',
    variant: 'royal-medallion',
  },
  {
    id: 7,
    category: 'royal',
    name: 'Royal 7 (₹49)',
    subtitle: 'Imperial Rajwada Purple Mehrab Arch',
    isFree: false,
    price: 49,
    primaryColor: '#4c1d95',
    secondaryColor: '#ca8a04',
    bgColor: '#faf5ff',
    borderColor: '#b45309',
    variant: 'royal-mehrab-arch',
  },
  {
    id: 8,
    category: 'royal',
    name: 'Royal 8 (₹49)',
    subtitle: 'Peacock Teal 50/50 Shahi Darbar',
    isFree: false,
    price: 49,
    primaryColor: '#134e4a',
    secondaryColor: '#b45309',
    bgColor: '#f0fdfa',
    borderColor: '#b45309',
    variant: 'royal-darbar-split',
  },
  {
    id: 9,
    category: 'royal',
    name: 'Royal 9 (₹49)',
    subtitle: 'Jaisalmer Golden Sandstone Treasury',
    isFree: false,
    price: 49,
    primaryColor: '#78350f',
    secondaryColor: '#b45309',
    bgColor: '#fef9c3',
    borderColor: '#a16207',
    variant: 'royal-treasury-boxes',
  },
  {
    id: 10,
    category: 'royal',
    name: 'Royal 10 (₹49)',
    subtitle: 'Banarasi Crimson & Zari Gold Pillar',
    isFree: false,
    price: 49,
    primaryColor: '#881337',
    secondaryColor: '#fbbf24',
    bgColor: '#fffbeb',
    borderColor: '#9f1239',
    variant: 'royal-left-pillar',
  },
  {
    id: 11,
    category: 'royal',
    name: 'Royal 11 (₹49)',
    subtitle: 'Shahi Velvet Maroon & Gold Zari',
    isFree: false,
    price: 49,
    primaryColor: '#450a0a',
    secondaryColor: '#d97706',
    bgColor: '#450a0a',
    borderColor: '#f59e0b',
    variant: 'royal-velvet-zari',
  },
  {
    id: 12,
    category: 'royal',
    name: 'Royal 12 (₹49)',
    subtitle: 'Padmavati Wine & Gold Palace Cards',
    isFree: false,
    price: 49,
    primaryColor: '#701a75',
    secondaryColor: '#d97706',
    bgColor: '#fdf4ff',
    borderColor: '#b45309',
    variant: 'royal-palace-cards',
  },
  {
    id: 13,
    category: 'royal',
    name: 'Royal 13 (₹49)',
    subtitle: 'Nawabi Olive & Antique Gold Frame',
    isFree: false,
    price: 49,
    primaryColor: '#365314',
    secondaryColor: '#a16207',
    bgColor: '#fefce8',
    borderColor: '#a16207',
    variant: 'royal-ornate-frame',
  },
  {
    id: 14,
    category: 'royal',
    name: 'Royal 14 (₹49)',
    subtitle: 'Ruby Crown & Gold Royal Spine',
    isFree: false,
    price: 49,
    primaryColor: '#9f1239',
    secondaryColor: '#b45309',
    bgColor: '#fff1f2',
    borderColor: '#b45309',
    variant: 'royal-timeline',
  },
  {
    id: 15,
    category: 'royal',
    name: 'Royal 15 (₹49)',
    subtitle: 'Midnight Durbar Indigo & Gold',
    isFree: false,
    price: 49,
    primaryColor: '#1e1b4b',
    secondaryColor: '#d97706',
    bgColor: '#1e1b4b',
    borderColor: '#f59e0b',
    variant: 'royal-velvet-zari',
  },
  {
    id: 16,
    category: 'royal',
    name: 'Royal 16 (₹49)',
    subtitle: 'Kesar Terracotta & Gold Palace',
    isFree: false,
    price: 49,
    primaryColor: '#9a3412',
    secondaryColor: '#b45309',
    bgColor: '#fff7ed',
    borderColor: '#c2410c',
    variant: 'royal-palace-cards',
  },
  {
    id: 17,
    category: 'royal',
    name: 'Royal 17 (₹49)',
    subtitle: 'Chittor Crimson Treasury Grid',
    isFree: false,
    price: 49,
    primaryColor: '#991b1b',
    secondaryColor: '#b45309',
    bgColor: '#fef2f2',
    borderColor: '#b45309',
    variant: 'royal-treasury-boxes',
  },
  {
    id: 18,
    category: 'royal',
    name: 'Royal 18 (₹49)',
    subtitle: 'Firozi Turquoise & Gold Medallion',
    isFree: false,
    price: 49,
    primaryColor: '#155e75',
    secondaryColor: '#b45309',
    bgColor: '#ecfeff',
    borderColor: '#b45309',
    variant: 'royal-medallion',
  },
  {
    id: 19,
    category: 'royal',
    name: 'Royal 19 (₹49)',
    subtitle: 'Imperial Plum & Gold Right Pillar',
    isFree: false,
    price: 49,
    primaryColor: '#581c87',
    secondaryColor: '#fbbf24',
    bgColor: '#faf5ff',
    borderColor: '#b45309',
    variant: 'royal-right-pillar',
  },
  {
    id: 20,
    category: 'royal',
    name: 'Royal 20 (₹49)',
    subtitle: 'Mughal Shahi Ivory & Ruby Mehrab',
    isFree: false,
    price: 49,
    primaryColor: '#7f1d1d',
    secondaryColor: '#b45309',
    bgColor: '#fefce8',
    borderColor: '#b45309',
    variant: 'royal-mehrab-arch',
  },

  // ================= 20 OLD CLASSIC COLORFUL THEMES =================
  {
    id: 21,
    category: 'classic',
    name: 'Old Classic 1 (₹49)',
    subtitle: 'Simple Black & White Classic Border',
    isFree: false,
    price: 49,
    primaryColor: '#111827',
    secondaryColor: '#4b5563',
    bgColor: '#ffffff',
    borderColor: '#111827',
    variant: 'classic-frame',
  },
  {
    id: 22,
    category: 'classic',
    name: 'Old Classic 2 (₹49)',
    subtitle: 'Classic Crimson & Amber Border',
    isFree: false,
    price: 49,
    primaryColor: '#991b1b',
    secondaryColor: '#d97706',
    bgColor: '#fffdf9',
    borderColor: '#991b1b',
    variant: 'classic-frame',
  },
  {
    id: 23,
    category: 'classic',
    name: 'Old Classic 3 (₹49)',
    subtitle: 'Classic Royal Blue Left Sidebar',
    isFree: false,
    price: 49,
    primaryColor: '#1d4ed8',
    secondaryColor: '#2563eb',
    bgColor: '#f8fafc',
    borderColor: '#1d4ed8',
    variant: 'classic-left-sidebar',
  },
  {
    id: 24,
    category: 'classic',
    name: 'Old Classic 4 (₹49)',
    subtitle: 'Classic Emerald Green Right Sidebar',
    isFree: false,
    price: 49,
    primaryColor: '#047857',
    secondaryColor: '#059669',
    bgColor: '#f0fdf4',
    borderColor: '#047857',
    variant: 'classic-right-sidebar',
  },
  {
    id: 25,
    category: 'classic',
    name: 'Old Classic 5 (₹49)',
    subtitle: 'Classic Magenta Top Banner',
    isFree: false,
    price: 49,
    primaryColor: '#9d174d',
    secondaryColor: '#db2777',
    bgColor: '#fdf2f8',
    borderColor: '#9d174d',
    variant: 'classic-top-banner',
  },
  {
    id: 26,
    category: 'classic',
    name: 'Old Classic 6 (₹49)',
    subtitle: 'Classic Saffron Centered Card',
    isFree: false,
    price: 49,
    primaryColor: '#c2410c',
    secondaryColor: '#ea580c',
    bgColor: '#fff7ed',
    borderColor: '#c2410c',
    variant: 'classic-centered',
  },
  {
    id: 27,
    category: 'classic',
    name: 'Old Classic 7 (₹49)',
    subtitle: 'Classic Deep Purple Frame',
    isFree: false,
    price: 49,
    primaryColor: '#6d28d9',
    secondaryColor: '#7c3aed',
    bgColor: '#f5f3ff',
    borderColor: '#6d28d9',
    variant: 'classic-frame',
  },
  {
    id: 28,
    category: 'classic',
    name: 'Old Classic 8 (₹49)',
    subtitle: 'Classic Teal Modern Sidebar',
    isFree: false,
    price: 49,
    primaryColor: '#0f766e',
    secondaryColor: '#14b8a6',
    bgColor: '#f0fdfa',
    borderColor: '#0f766e',
    variant: 'classic-left-sidebar',
  },
  {
    id: 29,
    category: 'classic',
    name: 'Old Classic 9 (₹49)',
    subtitle: 'Classic Golden Brown Frame',
    isFree: false,
    price: 49,
    primaryColor: '#854d0e',
    secondaryColor: '#ca8a04',
    bgColor: '#fefce8',
    borderColor: '#854d0e',
    variant: 'classic-frame',
  },
  {
    id: 30,
    category: 'classic',
    name: 'Old Classic 10 (₹49)',
    subtitle: 'Classic Rose Pink Top Banner',
    isFree: false,
    price: 49,
    primaryColor: '#be123c',
    secondaryColor: '#e11d48',
    bgColor: '#fff1f2',
    borderColor: '#be123c',
    variant: 'classic-top-banner',
  },
  {
    id: 31,
    category: 'classic',
    name: 'Old Classic 11 (₹49)',
    subtitle: 'Classic Indigo Right Sidebar',
    isFree: false,
    price: 49,
    primaryColor: '#3730a3',
    secondaryColor: '#4f46e5',
    bgColor: '#eef2ff',
    borderColor: '#3730a3',
    variant: 'classic-right-sidebar',
  },
  {
    id: 32,
    category: 'classic',
    name: 'Old Classic 12 (₹49)',
    subtitle: 'Classic Wine Centered Portrait',
    isFree: false,
    price: 49,
    primaryColor: '#831843',
    secondaryColor: '#be185d',
    bgColor: '#fdf2f8',
    borderColor: '#831843',
    variant: 'classic-centered',
  },
  {
    id: 33,
    category: 'classic',
    name: 'Old Classic 13 (₹49)',
    subtitle: 'Classic Forest Olive Frame',
    isFree: false,
    price: 49,
    primaryColor: '#3f6212',
    secondaryColor: '#65a30d',
    bgColor: '#f7fee7',
    borderColor: '#3f6212',
    variant: 'classic-frame',
  },
  {
    id: 34,
    category: 'classic',
    name: 'Old Classic 14 (₹49)',
    subtitle: 'Classic Cyan Blue Top Banner',
    isFree: false,
    price: 49,
    primaryColor: '#0369a1',
    secondaryColor: '#0284c7',
    bgColor: '#f0f9ff',
    borderColor: '#0369a1',
    variant: 'classic-top-banner',
  },
  {
    id: 35,
    category: 'classic',
    name: 'Old Classic 15 (₹49)',
    subtitle: 'Classic Burgundy Left Sidebar',
    isFree: false,
    price: 49,
    primaryColor: '#7f1d1d',
    secondaryColor: '#b91c1c',
    bgColor: '#fef2f2',
    borderColor: '#7f1d1d',
    variant: 'classic-left-sidebar',
  },
  {
    id: 36,
    category: 'classic',
    name: 'Old Classic 16 (₹49)',
    subtitle: 'Classic Bronze Right Sidebar',
    isFree: false,
    price: 49,
    primaryColor: '#78350f',
    secondaryColor: '#b45309',
    bgColor: '#fffbeb',
    borderColor: '#78350f',
    variant: 'classic-right-sidebar',
  },
  {
    id: 37,
    category: 'classic',
    name: 'Old Classic 17 (₹49)',
    subtitle: 'Classic Violet Centered Card',
    isFree: false,
    price: 49,
    primaryColor: '#5b21b6',
    secondaryColor: '#7c3aed',
    bgColor: '#f5f3ff',
    borderColor: '#5b21b6',
    variant: 'classic-centered',
  },
  {
    id: 38,
    category: 'classic',
    name: 'Old Classic 18 (₹49)',
    subtitle: 'Classic Coral Red Frame',
    isFree: false,
    price: 49,
    primaryColor: '#b91c1c',
    secondaryColor: '#ef4444',
    bgColor: '#fef2f2',
    borderColor: '#b91c1c',
    variant: 'classic-frame',
  },
  {
    id: 39,
    category: 'classic',
    name: 'Old Classic 19 (₹49)',
    subtitle: 'Classic Slate Executive Banner',
    isFree: false,
    price: 49,
    primaryColor: '#1e293b',
    secondaryColor: '#475569',
    bgColor: '#f8fafc',
    borderColor: '#1e293b',
    variant: 'classic-top-banner',
  },
  {
    id: 40,
    category: 'classic',
    name: 'Old Classic 20 (₹49)',
    subtitle: 'Classic Marigold Festive Frame',
    isFree: false,
    price: 49,
    primaryColor: '#b45309',
    secondaryColor: '#f59e0b',
    bgColor: '#fffbeb',
    borderColor: '#b45309',
    variant: 'classic-frame',
  },
];

export default function ShaadiBiodata({ onBack }: ShaadiBiodataProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<number>(1);
  const [themeTab, setThemeTab] = useState<'royal' | 'classic'>('royal');
  const [unlockedTemplates, setUnlockedTemplates] = useState<number[]>([]);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [paymentError, setPaymentError] = useState<string>('');
  const [paymentReceipt, setPaymentReceipt] = useState<RazorpayPaymentReceipt | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [previewScale, setPreviewScale] = useState<number>(1);
  const [sheetHeight, setSheetHeight] = useState<number>(1123);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [photoStyleOverride, setPhotoStyleOverride] = useState<string>('auto');
  const [emblemOverride, setEmblemOverride] = useState<string>('auto');

  const previewContainerRef = useRef<HTMLDivElement>(null);
  const scaleWrapperRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const checkoutAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const updateScaleAndHeight = () => {
      if (previewContainerRef.current) {
        const w = previewContainerRef.current.clientWidth;
        if (w > 0 && w < 794) {
          setPreviewScale(w / 794);
        } else {
          setPreviewScale(1);
        }
      }
      if (sheetRef.current) {
        setSheetHeight(Math.max(1123, sheetRef.current.scrollHeight || 1123));
      }
    };
    updateScaleAndHeight();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateScaleAndHeight);
      if (previewContainerRef.current) ro.observe(previewContainerRef.current);
      if (sheetRef.current) ro.observe(sheetRef.current);
    }
    window.addEventListener('resize', updateScaleAndHeight);
    return () => {
      window.removeEventListener('resize', updateScaleAndHeight);
      ro?.disconnect();
    };
  }, [selectedTemplateId, mobileTab, photoStyleOverride, emblemOverride]);

  // Marriage Biodata Fields (Pure English)
  const [topHeaderInvocation, setTopHeaderInvocation] = useState('|| Shree Ganeshaya Namah ||');
  const [fullName, setFullName] = useState('Kunwar Aarav Singhania');
  const [gender, setGender] = useState('Male');
  const [dob, setDob] = useState('15 May 1998');
  const [birthTime, setBirthTime] = useState('08:45 AM');
  const [birthPlace, setBirthPlace] = useState('Jaipur, Rajasthan');
  const [height, setHeight] = useState('5 ft 10 in (178 cm)');
  const [weight, setWeight] = useState('70 kg');
  const [complexion, setComplexion] = useState('Fair');
  const [bloodGroup, setBloodGroup] = useState('B+');
  const [religion, setReligion] = useState('Hindu');
  const [caste, setCaste] = useState('Rajput / Kshatriya');
  const [gotraLabel, setGotraLabel] = useState<string>('Gotra');
  const [gotra, setGotra] = useState('Bharadwaj');
  const [manglik, setManglik] = useState('No (Non-Manglik)');
  const [diet, setDiet] = useState('Vegetarian');
  const [hobbies, setHobbies] = useState('Classical Music, Polo, Traveling, Reading');

  // Education & Profession
  const [education, setEducation] = useState('B.Tech in Computer Science, MBA (Finance)');
  const [occupation, setOccupation] = useState('Senior Software Architect');
  const [companyName, setCompanyName] = useState('Infosys Technologies Ltd., Bengaluru');
  const [annualIncome, setAnnualIncome] = useState('₹24,00,000 Per Annum');

  // Family Details
  const [fatherName, setFatherName] = useState('Thakur Rajeshwar Singhania');
  const [fatherOccupation, setFatherOccupation] = useState('Retired Chief Bank Commissioner');
  const [motherName, setMotherName] = useState('Smt. Sunita Devi Singhania');
  const [motherOccupation, setMotherOccupation] = useState('Homemaker');
  const [brothers, setBrothers] = useState('1 Younger Brother (Chartered Accountant)');
  const [sisters, setSisters] = useState('1 Elder Sister (Married, Doctor)');
  const [familyType, setFamilyType] = useState('Traditional Royal & Cultured Joint Family');
  const [nativePlace, setNativePlace] = useState('Udaipur & Jaipur, Rajasthan');

  // Contact Details
  const [contactPerson, setContactPerson] = useState('Thakur Rajeshwar Singhania (Father)');
  const [contactPhone, setContactPhone] = useState('+91 98765 43210, +91 91234 56789');
  const [contactEmail, setContactEmail] = useState('singhania.royal@example.com');
  const [residentialAddress, setResidentialAddress] = useState(
    '42, Rajmahal Enclave, Civil Lines, Jaipur, Rajasthan - 302006'
  );
  const [partnerExpectations, setPartnerExpectations] = useState(
    'Seeking a well-educated, graceful, and cultured life partner who respects royal family traditions along with progressive modern values.'
  );
  const [photoDataUrl, setPhotoDataUrl] = useState<string>('');

  const activeTemplate =
    BIODATA_TEMPLATES.find((t) => t.id === selectedTemplateId) || BIODATA_TEMPLATES[0];

  const isUnlocked = activeTemplate.isFree || unlockedTemplates.includes(activeTemplate.id);

  const filteredTemplates = BIODATA_TEMPLATES.filter((t) => t.category === themeTab);

  const handleSelectTemplate = (id: number) => {
    setSelectedTemplateId(id);
    const found = BIODATA_TEMPLATES.find((t) => t.id === id);
    if (found && found.category !== themeTab) {
      setThemeTab(found.category);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setPhotoDataUrl(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const downloadRoyalPDF = async () => {
    if (!sheetRef.current) return;
    setIsGeneratingPdf(true);

    try {
      const safeName =
        (fullName || 'marriage-biodata')
          .toLowerCase()
          .replace(/[^a-z0-9-_]+/g, '-')
          .replace(/^-|-$/g, '') || 'marriage-biodata';

      await exportHighResolutionPdf({
        element: sheetRef.current,
        fileName: `${safeName}-biodata-${selectedTemplateId}.pdf`,
        backgroundColor: activeTemplate.bgColor,
        targetWidthPx: 794,
        fitSinglePageA4: true,
      });
    } catch {
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadClick = () => {
    if (isUnlocked) {
      downloadRoyalPDF();
      return;
    }
    setPaymentError('');
    setPaymentReceipt(null);
    setShowPaymentModal(true);
  };

  const handleClosePaymentModal = () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
      checkoutAbortRef.current = null;
    }
    setIsProcessingPayment(false);
    setPaymentError('');
    setShowPaymentModal(false);
    if (paymentReceipt) {
      setPaymentReceipt(null);
    }
  };

  const handleConfirmPayment = async () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
    }
    const controller = new AbortController();
    checkoutAbortRef.current = controller;

    setPaymentError('');
    setIsProcessingPayment(true);

    await startRazorpayCheckout({
      amountInr: 49,
      productName: `Marriage Bio-Data PDF — ${activeTemplate.name}`,
      description: 'Marriage Bio-Data High-Resolution Watermark-Free A4 PDF',
      signal: controller.signal,
      onSuccess: (receipt) => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
        setPaymentReceipt(receipt);
        setUnlockedTemplates((prev) =>
          prev.includes(selectedTemplateId) ? prev : [...prev, selectedTemplateId]
        );
        setMobileTab('preview');
        setTimeout(() => {
          downloadRoyalPDF();
        }, 250);
      },
      onDismiss: () => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
      },
      onError: (message) => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
        setPaymentError(message);
      },
    });
  };

  const handleClear = () => {
    setFullName('');
    setDob('');
    setBirthTime('');
    setBirthPlace('');
    setHeight('');
    setWeight('');
    setComplexion('');
    setBloodGroup('');
    setReligion('');
    setCaste('');
    setGotra('');
    setManglik('');
    setEducation('');
    setOccupation('');
    setCompanyName('');
    setAnnualIncome('');
    setFatherName('');
    setFatherOccupation('');
    setMotherName('');
    setMotherOccupation('');
    setBrothers('');
    setSisters('');
    setContactPhone('');
    setContactEmail('');
    setResidentialAddress('');
    setPartnerExpectations('');
    setPhotoDataUrl('');
  };

  const GROOM_SAMPLE = {
    fullName: 'Kunwar Aarav Singhania',
    height: '5 ft 10 in (178 cm)',
    weight: '70 kg',
    partnerExpectations:
      'Seeking a well-educated, graceful, and cultured life partner who respects royal family traditions along with progressive modern values.',
  };

  const BRIDE_SAMPLE = {
    fullName: 'Ananya Singhania',
    height: '5 ft 4 in (163 cm)',
    weight: '54 kg',
    partnerExpectations:
      'Seeking a well-educated, caring, and settled life partner from a cultured family who values mutual respect, family traditions, and modern outlook.',
  };

  const handleGenderChange = (nextGender: 'Male' | 'Female') => {
    setGender(nextGender);
    const target = nextGender === 'Female' ? BRIDE_SAMPLE : GROOM_SAMPLE;

    if (fullName === GROOM_SAMPLE.fullName || fullName === BRIDE_SAMPLE.fullName) {
      setFullName(target.fullName);
    }
    if (height === GROOM_SAMPLE.height || height === BRIDE_SAMPLE.height) {
      setHeight(target.height);
    }
    if (weight === GROOM_SAMPLE.weight || weight === BRIDE_SAMPLE.weight) {
      setWeight(target.weight);
    }
    if (
      partnerExpectations === GROOM_SAMPLE.partnerExpectations ||
      partnerExpectations === BRIDE_SAMPLE.partnerExpectations
    ) {
      setPartnerExpectations(target.partnerExpectations);
    }
  };

  const applyCommunityPreset = (preset: 'hindu' | 'muslim' | 'christian' | 'sikh' | 'jain') => {
    if (preset === 'hindu') {
      setTopHeaderInvocation('|| Shree Ganeshaya Namah ||');
      setEmblemOverride('ganesh');
      setReligion('Hindu');
      setGotraLabel('Gotra');
      setCaste('Rajput / Kshatriya');
      setGotra('Bharadwaj');
      setManglik('No (Non-Manglik)');
    } else if (preset === 'muslim') {
      setTopHeaderInvocation('Bismillah-ir-Rahman-ir-Rahim');
      setEmblemOverride('crescent');
      setReligion('Muslim (Islam)');
      setGotraLabel('Maslak / Sect');
      setCaste('Sunni');
      setGotra('Hanafi');
      setManglik('');
    } else if (preset === 'christian') {
      setTopHeaderInvocation('With the Blessings of Almighty God');
      setEmblemOverride('crown');
      setReligion('Christian');
      setGotraLabel('Denomination / Church');
      setCaste('Roman Catholic');
      setGotra('Roman Catholic');
      setManglik('');
    } else if (preset === 'sikh') {
      setTopHeaderInvocation('|| Ik Onkar Satnam ||');
      setEmblemOverride('ekonkar');
      setReligion('Sikh');
      setGotraLabel('Gotra');
      setCaste('Jat Sikh');
      setGotra('Sandhu');
      setManglik('');
    } else if (preset === 'jain') {
      setTopHeaderInvocation('|| Jai Jinendra ||');
      setEmblemOverride('om');
      setReligion('Jain');
      setGotraLabel('Gotra');
      setCaste('Digambar Jain');
      setGotra('Garg');
      setManglik('No (Non-Manglik)');
    }
  };

  const religionLower = religion.toLowerCase();
  const casteSuggestions =
    religionLower.includes('muslim') || religionLower.includes('islam')
      ? ['Sunni', 'Sheikh', 'Syed', 'Pathan', 'Ansari', 'Qureshi']
      : religionLower.includes('christian') || religionLower.includes('catholic') || religionLower.includes('protestant')
      ? ['Roman Catholic', 'Syrian Christian', 'Protestant', 'CSI', 'Pentecostal']
      : religionLower.includes('sikh')
      ? ['Jat Sikh', 'Khatri', 'Arora', 'Ramgarhia']
      : religionLower.includes('jain')
      ? ['Digambar', 'Shwetambar', 'Agarwal', 'Oswal']
      : ['Rajput', 'Brahmin', 'Agarwal', 'Kayastha', 'Yadav', 'Kurmi'];

  const gotraSuggestions =
    gotraLabel === 'Maslak / Sect'
      ? ['Sunni', 'Shia', 'Hanafi', 'Deobandi', 'Barelvi', 'Ahle Hadith']
      : gotraLabel === 'Denomination / Church'
      ? ['Roman Catholic', 'Protestant', 'CSI', 'Pentecostal', 'Orthodox']
      : gotraLabel === 'Sub-Caste / Community'
      ? ['General', 'Syed', 'Sheikh', 'Catholic', 'Rajput']
      : ['Bharadwaj', 'Kashyap', 'Vashishtha', 'Garg', 'Gautam', 'Shandilya'];

  const showGotraField = gotraLabel !== 'hide' && gotra.trim().length > 0;

  const personalRows = [
    { label: 'Full Name', value: fullName },
    { label: 'Gender', value: gender },
    { label: 'Date of Birth', value: dob },
    { label: 'Time of Birth', value: birthTime },
    { label: 'Place of Birth', value: birthPlace },
    { label: 'Height & Weight', value: [height, weight].filter(Boolean).join(' / ') },
    { label: 'Complexion', value: complexion },
    { label: 'Blood Group', value: bloodGroup },
    {
      label: caste.trim() ? 'Religion / Caste' : 'Religion',
      value: [religion, caste].filter((v) => v.trim()).join(' — '),
    },
    { label: gotraLabel, value: showGotraField ? gotra : '' },
    { label: 'Manglik Status', value: manglik },
    { label: 'Diet & Lifestyle', value: diet },
    { label: 'Hobbies & Interests', value: hobbies },
  ].filter((r) => r.value);

  const careerRows = [
    { label: 'Highest Qualification', value: education },
    { label: 'Occupation / Designation', value: occupation },
    { label: 'Organization / Workplace', value: companyName },
    { label: 'Annual Income', value: annualIncome },
  ].filter((r) => r.value);

  const familyRows = [
    { label: "Father's Name", value: fatherName },
    { label: "Father's Occupation", value: fatherOccupation },
    { label: "Mother's Name", value: motherName },
    { label: "Mother's Occupation", value: motherOccupation },
    { label: 'Brothers', value: brothers },
    { label: 'Sisters', value: sisters },
    { label: 'Family Heritage', value: familyType },
    { label: 'Native Place', value: nativePlace },
  ].filter((r) => r.value);

  const contactRows = [
    { label: 'Contact Person', value: contactPerson },
    { label: 'Contact Number', value: contactPhone },
    { label: 'Email ID', value: contactEmail },
    { label: 'Residence Address', value: residentialAddress },
  ].filter((r) => r.value);

  // Ornamental Royal SVG Corner Filigree
  const renderCornerOrnaments = (color: string) => {
    const CornerSvg = ({ style }: { style: React.CSSProperties }) => (
      <svg
        width="54"
        height="54"
        viewBox="0 0 64 64"
        fill="none"
        style={{ position: 'absolute', pointerEvents: 'none', ...style }}
      >
        <path
          d="M2 2 H46 C32 8 22 18 16 32 C12 22 8 14 2 14 Z"
          fill={color}
          fillOpacity="0.18"
        />
        <path
          d="M2 2 H56 M2 2 V56 M8 8 H40 M8 8 V40"
          stroke={color}
          strokeWidth="2.2"
        />
        <circle cx="14" cy="14" r="3.5" fill={color} />
        <circle cx="28" cy="8" r="2" fill={color} />
        <circle cx="8" cy="28" r="2" fill={color} />
        <path
          d="M14 14 Q28 14 28 28 Q14 28 14 14 Z"
          stroke={color}
          strokeWidth="1.5"
          fill={color}
          fillOpacity="0.25"
        />
      </svg>
    );

    return (
      <>
        <CornerSvg style={{ top: '6px', left: '6px' }} />
        <CornerSvg style={{ top: '6px', right: '6px', transform: 'scaleX(-1)' }} />
        <CornerSvg style={{ bottom: '6px', left: '6px', transform: 'scaleY(-1)' }} />
        <CornerSvg style={{ bottom: '6px', right: '6px', transform: 'scale(-1, -1)' }} />
      </>
    );
  };

  // Determine distinct Top Sacred/Royal Emblem per template (or user override)
  const EMBLEM_ROTATION = [
    'ganesh',
    'kalash',
    'om',
    'lotus',
    'swastik',
    'crown',
    'crescent',
    'ekonkar',
  ] as const;

  const activeEmblemType =
    emblemOverride !== 'auto'
      ? emblemOverride
      : EMBLEM_ROTATION[(activeTemplate.id - 1) % EMBLEM_ROTATION.length];

  // Determine distinct Photo Frame Shape (including No-Photo on selected templates) or user override
  const PHOTO_STYLE_ROTATION = [
    'jharokha',      // Tpl 1
    'medallion',     // Tpl 2
    'oval',          // Tpl 3
    'double-gold',   // Tpl 4
    'none',          // Tpl 5 (No Photo - Traditional Text Only)
    'octagon',       // Tpl 6
    'shield',        // Tpl 7
    'polaroid',      // Tpl 8
    'none',          // Tpl 9 (No Photo - Traditional Text Only)
    'jharokha',      // Tpl 10
    'oval',          // Tpl 11
    'medallion',     // Tpl 12
    'none',          // Tpl 13 (No Photo - Traditional Text Only)
    'shield',        // Tpl 14
    'double-gold',   // Tpl 15
    'octagon',       // Tpl 16
    'none',          // Tpl 17 (No Photo - Traditional Text Only)
    'medallion',     // Tpl 18
    'polaroid',      // Tpl 19
    'oval',          // Tpl 20
  ] as const;

  const activePhotoStyle =
    photoStyleOverride !== 'auto'
      ? photoStyleOverride
      : PHOTO_STYLE_ROTATION[(activeTemplate.id - 1) % PHOTO_STYLE_ROTATION.length];

  // 8 Distinct Sacred & Royal Emblem SVGs
  const renderRoyalCrest = (color: string, accentColor: string) => {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '4px' }}>
        {activeEmblemType === 'ganesh' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M12 34 C42 34 58 14 90 14 C122 14 138 34 168 34" stroke={accentColor} strokeWidth="1.6" />
            {/* Ganesh Ji Crown & Trunk Emblem */}
            <path d="M82 14 L90 3 L98 14 Z" fill={accentColor} />
            <circle cx="90" cy="21" r="7" fill={color} />
            <path d="M90 21 Q90 33 98 31 Q101 30 99 27" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M78 18 Q71 22 77 28" stroke={color} strokeWidth="2.2" fill="none" />
            <path d="M102 18 Q109 22 103 28" stroke={color} strokeWidth="2.2" fill="none" />
            <text x="45" y="27" fill={color} fontSize="13" fontWeight="900">卐</text>
            <text x="125" y="27" fill={color} fontSize="13" fontWeight="900">卐</text>
          </svg>
        )}

        {activeEmblemType === 'kalash' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M16 34 H70 M110 34 H164" stroke={accentColor} strokeWidth="1.6" />
            {/* Mangal Kalash with Coconut & Mango Leaves */}
            <ellipse cx="90" cy="12" rx="6" ry="7" fill={color} />
            <path d="M84 16 Q75 12 72 20 Q80 19 85 18" fill={accentColor} />
            <path d="M96 16 Q105 12 108 20 Q100 19 95 18" fill={accentColor} />
            <path d="M81 19 H99 L103 29 Q90 38 77 29 Z" fill={accentColor} stroke={color} strokeWidth="1.5" />
            <rect x="82" y="34" width="16" height="4" rx="2" fill={color} />
            <circle cx="54" cy="28" r="3" fill={color} />
            <circle cx="126" cy="28" r="3" fill={color} />
          </svg>
        )}

        {activeEmblemType === 'om' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M15 26 C45 26 60 10 90 10 C120 10 135 26 165 26" stroke={accentColor} strokeWidth="1.5" />
            <circle cx="90" cy="23" r="15" fill={accentColor} fillOpacity="0.16" stroke={color} strokeWidth="1.8" />
            <text x="90" y="29" textAnchor="middle" fill={color} fontSize="18" fontWeight="900">ॐ</text>
            <circle cx="62" cy="23" r="3" fill={accentColor} />
            <circle cx="118" cy="23" r="3" fill={accentColor} />
          </svg>
        )}

        {activeEmblemType === 'swastik' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M20 24 H68 M112 24 H160" stroke={accentColor} strokeWidth="1.8" strokeDasharray="4 2" />
            <rect x="75" y="9" width="30" height="30" rx="6" transform="rotate(45 90 24)" fill={accentColor} fillOpacity="0.18" stroke={color} strokeWidth="1.8" />
            <text x="90" y="30" textAnchor="middle" fill={color} fontSize="18" fontWeight="900">卐</text>
          </svg>
        )}

        {activeEmblemType === 'lotus' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M18 32 H65 M115 32 H162" stroke={accentColor} strokeWidth="1.5" />
            {/* Royal Lotus Petals */}
            <path d="M90 6 C84 16 84 26 90 34 C96 26 96 16 90 6 Z" fill={color} />
            <path d="M90 34 C78 28 74 18 80 12 C84 18 85 26 90 34 Z" fill={accentColor} />
            <path d="M90 34 C102 28 106 18 100 12 C96 18 95 26 90 34 Z" fill={accentColor} />
            <path d="M72 34 Q90 40 108 34" stroke={color} strokeWidth="2" fill="none" />
          </svg>
        )}

        {activeEmblemType === 'crescent' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M20 32 H68 M112 32 H160" stroke={accentColor} strokeWidth="1.6" />
            <circle cx="90" cy="22" r="14" fill={accentColor} fillOpacity="0.15" stroke={color} strokeWidth="1.6" />
            <text x="90" y="28" textAnchor="middle" fill={color} fontSize="18" fontWeight="900">☪</text>
          </svg>
        )}

        {activeEmblemType === 'ekonkar' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M20 26 H66 M114 26 H160" stroke={accentColor} strokeWidth="1.6" />
            <circle cx="90" cy="23" r="15" fill={accentColor} fillOpacity="0.15" stroke={color} strokeWidth="1.8" />
            <text x="90" y="29" textAnchor="middle" fill={color} fontSize="17" fontWeight="900">ੴ</text>
          </svg>
        )}

        {activeEmblemType === 'crown' && (
          <svg width="160" height="42" viewBox="0 0 180 46" fill="none">
            <path d="M12 32 C42 32 58 14 90 14 C122 14 138 32 168 32" stroke={accentColor} strokeWidth="1.8" />
            <path d="M74 30 L78 14 L85 22 L90 10 L95 22 L102 14 L106 30 Z" fill={accentColor} stroke={color} strokeWidth="1.4" />
            <circle cx="90" cy="8" r="2.5" fill={color} />
          </svg>
        )}
      </div>
    );
  };

  // Ornamental Divider under Main Title (Varied by Emblem / Template)
  const renderRoyalDivider = (color: string) => {
    const symbolMap: Record<string, string> = {
      ganesh: '❖ 卐 ❖',
      kalash: '❖ 🏺 ❖',
      om: '❖ ॐ ❖',
      swastik: '卐 ❖ 卐',
      lotus: '✿ ❖ ✿',
      crescent: '✧ ☪ ✧',
      ekonkar: '❖ ੴ ❖',
      crown: '❖ 👑 ❖',
    };
    const centerSym = symbolMap[activeEmblemType] || '❖ ✦ ❖';
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '4px' }}>
        <div style={{ height: '1.5px', width: '90px', background: `linear-gradient(to right, transparent, ${color})` }} />
        <span style={{ color, fontSize: '13px', fontWeight: 800, lineHeight: 1 }}>{centerSym}</span>
        <div style={{ height: '1.5px', width: '90px', background: `linear-gradient(to left, transparent, ${color})` }} />
      </div>
    );
  };

  // Royal Section Banner (Shahi Scroll Ribbon)
  const renderRoyalSectionBanner = (title: string, bg: string, borderCol: string, textColor = '#ffffff') => (
    <div
      style={{
        background: `linear-gradient(90deg, ${bg} 0%, ${borderCol} 50%, ${bg} 100%)`,
        color: textColor,
        padding: '4px 14px',
        borderRadius: '5px',
        border: `1.5px solid ${borderCol}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '6px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
      }}
    >
      <span style={{ fontSize: '10px', color: '#fde68a' }}>❖</span>
      <span
        style={{
          fontFamily: "'Cinzel', Georgia, serif",
          fontSize: '11.8px',
          fontWeight: 800,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
        }}
      >
        {title}
      </span>
      <span style={{ fontSize: '10px', color: '#fde68a' }}>❖</span>
    </div>
  );

  // Classic Simple Section Header (for Old Classic Themes 21–40)
  const renderClassicSectionBar = (title: string, color: string) => (
    <div
      style={{
        backgroundColor: color,
        color: '#ffffff',
        padding: '4px 12px',
        borderRadius: '4px',
        fontSize: '11.8px',
        fontWeight: 800,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        marginBottom: '6px',
      }}
    >
      {title}
    </div>
  );

  // Distinct SVG Portrait Silhouette / Avatar Placeholder per template
  const renderDistinctPortraitPlaceholder = (borderCol: string, accentCol: string) => {
    const variantIdx = (activeTemplate.id - 1) % 6;
    return (
      <div
        onClick={() => photoInputRef.current?.click()}
        title="Click to Upload Portrait Photo"
        style={{
          textAlign: 'center',
          padding: '8px',
          color: borderCol,
          fontFamily: "'Cinzel', Georgia, serif",
          fontSize: '10px',
          fontWeight: 800,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at 50% 35%, ${accentCol}18, transparent 75%)`,
        }}
      >
        {/* 6 Distinct Portrait Avatar SVGs */}
        {variantIdx === 0 && (
          /* Royal Groom / Bride Bust with Pagdi/Crown Silhouette */
          <svg width="56" height="58" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '4px' }}>
            <circle cx="32" cy="24" r="11" fill={accentCol} fillOpacity="0.3" stroke={borderCol} strokeWidth="2" />
            <path d="M21 20 Q32 8 43 20 Q38 14 32 15 Q26 14 21 20 Z" fill={borderCol} />
            <path d="M12 56 C14 40 22 37 32 37 C42 37 50 40 52 56" fill={accentCol} fillOpacity="0.22" stroke={borderCol} strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        {variantIdx === 1 && (
          /* Floral Garland Cameo Portrait Silhouette */
          <svg width="56" height="58" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '4px' }}>
            <circle cx="32" cy="32" r="26" stroke={accentCol} strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="32" cy="23" r="9.5" fill={borderCol} fillOpacity="0.8" />
            <path d="M16 52 C18 39 46 39 48 52" fill={borderCol} fillOpacity="0.75" />
          </svg>
        )}
        {variantIdx === 2 && (
          /* Ornate Archway Portrait Bust */
          <svg width="56" height="58" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '4px' }}>
            <path d="M10 56 V26 C10 12 32 6 32 6 C32 6 54 12 54 26 V56" stroke={accentCol} strokeWidth="2" />
            <circle cx="32" cy="25" r="9" stroke={borderCol} strokeWidth="2" fill={accentCol} fillOpacity="0.25" />
            <path d="M17 54 C19 41 45 41 47 54" stroke={borderCol} strokeWidth="2" fill={accentCol} fillOpacity="0.25" />
          </svg>
        )}
        {variantIdx === 3 && (
          /* Studio Camera & Portrait Frame Emblem */
          <svg width="54" height="54" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '4px' }}>
            <rect x="10" y="16" width="44" height="34" rx="6" stroke={borderCol} strokeWidth="2.2" fill={accentCol} fillOpacity="0.15" />
            <path d="M23 16 L27 10 H37 L41 16" stroke={borderCol} strokeWidth="2" />
            <circle cx="32" cy="33" r="9" stroke={borderCol} strokeWidth="2.2" fill={accentCol} fillOpacity="0.3" />
          </svg>
        )}
        {variantIdx === 4 && (
          /* Royal Diamond Crest Portrait Silhouette */
          <svg width="56" height="58" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '4px' }}>
            <polygon points="32,4 58,32 32,60 6,32" stroke={accentCol} strokeWidth="1.8" fill={accentCol} fillOpacity="0.12" />
            <circle cx="32" cy="25" r="8.5" fill={borderCol} />
            <path d="M19 48 C21 37 43 37 45 48" fill={borderCol} />
          </svg>
        )}
        {variantIdx === 5 && (
          /* Traditional Dual-Ring Portrait Silhouette */
          <svg width="56" height="58" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '4px' }}>
            <rect x="8" y="8" width="48" height="48" rx="12" stroke={borderCol} strokeWidth="2" strokeDasharray="5 3" />
            <circle cx="32" cy="24" r="9" fill={accentCol} stroke={borderCol} strokeWidth="1.8" />
            <path d="M16 50 C19 38 45 38 48 50" fill={accentCol} stroke={borderCol} strokeWidth="1.8" />
          </svg>
        )}

        <span style={{ lineHeight: 1.2, display: 'block' }}>{fullName || 'Candidate Photo'}</span>
        <span style={{ fontSize: '8.5px', color: accentCol, marginTop: '2px', fontFamily: 'sans-serif', fontWeight: 700 }}>
          + Click to Add Photo
        </span>
      </div>
    );
  };

  // Multi-Style Photo Frame Box (Supports Jharokha, Circle Medallion, Oval, Octagon, Shield, Double-Gold, Polaroid, and No-Photo!)
  const renderRoyalPhotoBox = (
    width = 136,
    heightPx = 170,
    _defaultShape: 'jharokha' | 'medallion' | 'royal-rect' = 'jharokha',
    borderCol = activeTemplate.borderColor,
    accentCol = activeTemplate.secondaryColor
  ) => {
    // If this template (or user override) is set to 'none' (No Photo), render nothing so layout is 100% text-only!
    if (activePhotoStyle === 'none') {
      return null;
    }

    const effectiveW = activePhotoStyle === 'medallion' ? Math.min(width, 134) : width;
    const effectiveH = activePhotoStyle === 'medallion' ? Math.min(width, 134) : heightPx;

    let borderRadius = '8px';
    let clipPath: string | undefined = undefined;
    let outerBorder = `2px solid ${accentCol}`;
    let innerBorder = `2.5px solid ${borderCol}`;

    if (activePhotoStyle === 'jharokha') {
      borderRadius = '68px 68px 8px 8px';
    } else if (activePhotoStyle === 'medallion') {
      borderRadius = '999px';
      outerBorder = `3px double ${accentCol}`;
    } else if (activePhotoStyle === 'oval') {
      borderRadius = '50%';
      outerBorder = `2.5px dashed ${accentCol}`;
    } else if (activePhotoStyle === 'shield') {
      borderRadius = '10px 10px 72px 72px';
    } else if (activePhotoStyle === 'octagon') {
      borderRadius = '12px';
      clipPath = 'polygon(18% 0%, 82% 0%, 100% 18%, 100% 82%, 82% 100%, 18% 100%, 0% 82%, 0% 18%)';
    } else if (activePhotoStyle === 'double-gold') {
      borderRadius = '4px';
      outerBorder = `4px double ${accentCol}`;
      innerBorder = `2px solid ${borderCol}`;
    } else if (activePhotoStyle === 'polaroid') {
      borderRadius = '10px';
    }

    return (
      <div
        style={{
          padding: activePhotoStyle === 'polaroid' ? '6px 6px 22px 6px' : '4px',
          borderRadius,
          clipPath,
          border: outerBorder,
          background:
            activePhotoStyle === 'polaroid'
              ? '#ffffff'
              : `linear-gradient(135deg, ${accentCol}22, #ffffff)`,
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: `${effectiveW}px`,
            height: `${effectiveH}px`,
            borderRadius,
            clipPath,
            border: innerBorder,
            backgroundColor: '#ffffff',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {photoDataUrl ? (
            <img
              src={photoDataUrl}
              alt={fullName}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            renderDistinctPortraitPlaceholder(borderCol, accentCol)
          )}
        </div>
        {activePhotoStyle === 'polaroid' && (
          <div
            style={{
              position: 'absolute',
              bottom: '4px',
              left: 0,
              right: 0,
              textAlign: 'center',
              fontSize: '9.5px',
              fontWeight: 800,
              color: borderCol,
              fontFamily: "'Cinzel', Georgia, serif",
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              padding: '0 6px',
            }}
          >
            {fullName || 'Biodata Profile'}
          </div>
        )}
      </div>
    );
  };

  const renderKeyValueGrid = (
    rows: { label: string; value: string }[],
    labelWidth = 155,
    columns: 1 | 2 = 1
  ) => {
    if (columns === 2) {
      return (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            columnGap: '16px',
            rowGap: '3.2px',
            fontSize: '11.5px',
            lineHeight: 1.35,
          }}
        >
          {rows.map((row, idx) => (
            <div
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: `${labelWidth}px 1fr`,
                alignItems: 'baseline',
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  color: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ color: activeTemplate.secondaryColor, fontSize: '8px' }}>
                  {activeTemplate.category === 'royal' ? '◆' : '•'}
                </span>
                {row.label}
              </div>
              <div style={{ fontWeight: 700, color: '#0f172a', wordBreak: 'break-word' }}>
                : &nbsp;{row.value}
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `${labelWidth}px 1fr`,
          rowGap: '3.2px',
          fontSize: '11.5px',
          lineHeight: 1.35,
        }}
      >
        {rows.map((row, idx) => (
          <React.Fragment key={idx}>
            <div
              style={{
                fontWeight: 700,
                color: '#475569',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ color: activeTemplate.secondaryColor, fontSize: '8px' }}>
                {activeTemplate.category === 'royal' ? '◆' : '•'}
              </span>
              {row.label}
            </div>
            <div style={{ fontWeight: 700, color: '#0f172a', wordBreak: 'break-word' }}>
              : &nbsp;{row.value}
            </div>
          </React.Fragment>
        ))}
      </div>
    );
  };

  const renderBiodataSheetContent = () => {
    const { variant, primaryColor, secondaryColor, bgColor, borderColor } = activeTemplate;

    // ================= 100% FREE MINIMAL WORD-DOC STYLE TEMPLATE (Template 1) =================
    if (activeTemplate.isFree || variant === 'free-minimal-word') {
      const renderFreeSectionHeader = (title: string) => (
        <div
          style={{
            marginTop: '10px',
            marginBottom: '6px',
            borderBottom: '1px solid #333333',
            paddingBottom: '3px',
          }}
        >
          <span
            style={{
              fontSize: '11.5px',
              fontWeight: 800,
              color: '#111827',
              textTransform: 'uppercase',
              letterSpacing: '0.8px',
            }}
          >
            {title}
          </span>
        </div>
      );

      const hasPhoto = Boolean(photoDataUrl) && photoStyleOverride !== 'none';

      return (
        <div
          style={{
            minHeight: '1123px',
            backgroundColor: '#ffffff',
            padding: '24px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            fontFamily: "'Segoe UI', Arial, sans-serif",
          }}
        >
          <div
            style={{
              border: '1px solid #333333',
              padding: '22px 26px 14px 26px',
              minHeight: '1075px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              backgroundColor: '#ffffff',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Simple Title Header — No Crest, No Floral Frame */}
              <div
                style={{
                  textAlign: 'center',
                  borderBottom: '1px solid #333333',
                  paddingBottom: '8px',
                  marginBottom: '4px',
                }}
              >
                {topHeaderInvocation && (
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#374151',
                      marginBottom: '2px',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {topHeaderInvocation}
                  </div>
                )}
                <div
                  role="heading"
                  aria-level={2}
                  style={{
                    fontSize: '22px',
                    fontWeight: 900,
                    color: '#111827',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    fontFamily: "'Segoe UI', Arial, sans-serif",
                  }}
                >
                  MARRIAGE BIO-DATA
                </div>
              </div>

              {/* 1. PERSONAL DETAILS with Plain Square Photo Box */}
              <div>
                {renderFreeSectionHeader('PERSONAL DETAILS')}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '16px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '140px 1fr',
                        rowGap: '3.5px',
                        fontSize: '11.5px',
                        lineHeight: 1.35,
                      }}
                    >
                      {personalRows.map((row, idx) => (
                        <React.Fragment key={idx}>
                          <div style={{ fontWeight: 700, color: '#374151' }}>{row.label}</div>
                          <div style={{ fontWeight: 600, color: '#111827', wordBreak: 'break-word' }}>
                            : &nbsp;{row.value}
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {hasPhoto && (
                    <div
                      style={{
                        width: '125px',
                        height: '155px',
                        border: '1px solid #333333',
                        padding: '2px',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        overflow: 'hidden',
                        boxSizing: 'border-box',
                      }}
                    >
                      <img
                        src={photoDataUrl}
                        alt={fullName || 'Candidate Photo'}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* 2. EDUCATION & CAREER */}
              <div>
                {renderFreeSectionHeader('EDUCATION & CAREER')}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    columnGap: '20px',
                    rowGap: '3.5px',
                    fontSize: '11.5px',
                    lineHeight: 1.35,
                  }}
                >
                  {careerRows.map((row, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '135px 1fr' }}>
                      <div style={{ fontWeight: 700, color: '#374151' }}>{row.label}</div>
                      <div style={{ fontWeight: 600, color: '#111827', wordBreak: 'break-word' }}>
                        : &nbsp;{row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. FAMILY DETAILS */}
              <div>
                {renderFreeSectionHeader('FAMILY DETAILS')}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    columnGap: '20px',
                    rowGap: '3.5px',
                    fontSize: '11.5px',
                    lineHeight: 1.35,
                  }}
                >
                  {familyRows.map((row, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '135px 1fr' }}>
                      <div style={{ fontWeight: 700, color: '#374151' }}>{row.label}</div>
                      <div style={{ fontWeight: 600, color: '#111827', wordBreak: 'break-word' }}>
                        : &nbsp;{row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner Expectations (if any) */}
              {partnerExpectations && (
                <div>
                  {renderFreeSectionHeader('PARTNER EXPECTATIONS')}
                  <p
                    style={{
                      fontSize: '11px',
                      color: '#1f2937',
                      lineHeight: 1.45,
                      fontWeight: 500,
                      margin: '2px 0 0 0',
                    }}
                  >
                    {partnerExpectations}
                  </p>
                </div>
              )}

              {/* 4. CONTACT DETAILS */}
              <div>
                {renderFreeSectionHeader('CONTACT DETAILS')}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    columnGap: '20px',
                    rowGap: '3.5px',
                    fontSize: '11.5px',
                    lineHeight: 1.35,
                  }}
                >
                  {contactRows.map((row, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '135px 1fr' }}>
                      <div style={{ fontWeight: 700, color: '#374151' }}>{row.label}</div>
                      <div style={{ fontWeight: 600, color: '#111827', wordBreak: 'break-word' }}>
                        : &nbsp;{row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Tiny, Light-Grey Footer Line ONLY for Free PDF */}
            <div
              style={{
                textAlign: 'center',
                marginTop: 'auto',
                paddingTop: '8px',
                borderTop: '1px solid #e5e7eb',
              }}
            >
              <span
                style={{
                  fontSize: '9px',
                  color: '#9ca3af',
                  letterSpacing: '0.4px',
                  fontWeight: 500,
                }}
              >
                Created with viralclipai.in
              </span>
            </div>
          </div>
        </div>
      );
    }

    // ================= OLD CLASSIC THEMES (21–40) =================
    if (variant === 'classic-frame') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, padding: '16px 20px', boxSizing: 'border-box' }}>
          <div
            style={{
              border: `3px solid ${borderColor}`,
              borderRadius: '8px',
              padding: '16px 22px',
              minHeight: '1088px',
              backgroundColor: '#ffffff',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
            }}
          >
            <div style={{ textAlign: 'center', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2px' }}>
                {renderRoyalCrest(primaryColor, secondaryColor)}
              </div>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: secondaryColor }}>{topHeaderInvocation}</div>
              <div role="heading" aria-level={2} style={{ fontSize: '23px', fontWeight: 900, color: primaryColor, textTransform: 'uppercase', letterSpacing: '1.5px', marginTop: '2px' }}>
                Marriage Bio-Data
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                {renderClassicSectionBar('Personal Details', primaryColor)}
                {renderKeyValueGrid(personalRows, 140)}
              </div>
              {renderRoyalPhotoBox(136, 170, 'royal-rect', primaryColor, secondaryColor)}
            </div>

            <div>
              {renderClassicSectionBar('Education & Career Details', primaryColor)}
              {renderKeyValueGrid(careerRows, 140, 2)}
            </div>

            <div>
              {renderClassicSectionBar('Family Background', primaryColor)}
              {renderKeyValueGrid(familyRows, 140, 2)}
            </div>

            {partnerExpectations && (
              <div>
                {renderClassicSectionBar('Partner Expectations', primaryColor)}
                <p style={{ fontSize: '11px', color: '#1f2937', lineHeight: 1.4, fontWeight: 600 }}>{partnerExpectations}</p>
              </div>
            )}

            <div>
              {renderClassicSectionBar('Contact Details', primaryColor)}
              {renderKeyValueGrid(contactRows, 140, 2)}
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'classic-left-sidebar') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '250px 544px', minHeight: '1123px', backgroundColor: bgColor }}>
          <div style={{ backgroundColor: primaryColor, color: '#ffffff', padding: '26px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            {renderRoyalCrest('#ffffff', secondaryColor)}
            <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#e2e8f0', textAlign: 'center' }}>{topHeaderInvocation}</div>
            {renderRoyalPhotoBox(140, 174, 'royal-rect', '#ffffff', secondaryColor)}
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '19px', fontWeight: 900 }}>{fullName}</h2>
              <div style={{ fontSize: '12px', opacity: 0.9, marginTop: '4px' }}>{occupation}</div>
            </div>
            <div style={{ width: '100%', borderTop: '1px solid rgba(255,255,255,0.25)', paddingTop: '12px', fontSize: '11.5px', lineHeight: 1.6 }}>
              <div style={{ fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>Contact Details</div>
              {contactRows.map((r, i) => (
                <div key={i} style={{ marginBottom: '6px' }}>
                  <div style={{ opacity: 0.8, fontSize: '10.5px', fontWeight: 700 }}>{r.label}</div>
                  <div>{r.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: '26px 28px', display: 'flex', flexDirection: 'column', gap: '14px', backgroundColor: '#ffffff' }}>
            <div style={{ borderBottom: `2px solid ${primaryColor}`, paddingBottom: '8px' }}>
              <div role="heading" aria-level={2} style={{ fontSize: '23px', fontWeight: 900, color: primaryColor, textTransform: 'uppercase' }}>Marriage Bio-Data</div>
            </div>
            <div>
              {renderClassicSectionBar('Personal Profile', primaryColor)}
              {renderKeyValueGrid(personalRows, 165)}
            </div>
            <div>
              {renderClassicSectionBar('Education & Occupation', primaryColor)}
              {renderKeyValueGrid(careerRows, 165)}
            </div>
            <div>
              {renderClassicSectionBar('Family Details', primaryColor)}
              {renderKeyValueGrid(familyRows, 165)}
            </div>
            {partnerExpectations && (
              <div>
                {renderClassicSectionBar('Partner Expectations', primaryColor)}
                <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.5, fontWeight: 600 }}>{partnerExpectations}</p>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (variant === 'classic-right-sidebar') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '544px 250px', minHeight: '1123px', backgroundColor: '#ffffff' }}>
          <div style={{ padding: '26px 28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ borderBottom: `2px solid ${primaryColor}`, paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              {renderRoyalCrest(primaryColor, secondaryColor)}
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: secondaryColor }}>{topHeaderInvocation}</div>
                <div role="heading" aria-level={2} style={{ fontSize: '23px', fontWeight: 900, color: primaryColor, textTransform: 'uppercase' }}>{fullName || 'Marriage Bio-Data'}</div>
              </div>
            </div>
            <div>
              {renderClassicSectionBar('Personal Details', primaryColor)}
              {renderKeyValueGrid(personalRows, 165)}
            </div>
            <div>
              {renderClassicSectionBar('Education & Career', primaryColor)}
              {renderKeyValueGrid(careerRows, 165)}
            </div>
            <div>
              {renderClassicSectionBar('Family Details', primaryColor)}
              {renderKeyValueGrid(familyRows, 165)}
            </div>
            {partnerExpectations && (
              <div>
                {renderClassicSectionBar('Partner Expectations', primaryColor)}
                <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.5, fontWeight: 600 }}>{partnerExpectations}</p>
              </div>
            )}
          </div>
          <div style={{ backgroundColor: primaryColor, color: '#ffffff', padding: '26px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            {renderRoyalPhotoBox(140, 174, 'royal-rect', '#ffffff', secondaryColor)}
            <div style={{ width: '100%', borderTop: '1px solid rgba(255,255,255,0.25)', paddingTop: '12px', fontSize: '11.5px', lineHeight: 1.6 }}>
              <div style={{ fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>Contact Address</div>
              {contactRows.map((r, i) => (
                <div key={i} style={{ marginBottom: '6px' }}>
                  <div style={{ opacity: 0.8, fontSize: '10.5px', fontWeight: 700 }}>{r.label}</div>
                  <div>{r.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'classic-top-banner') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, display: 'flex', flexDirection: 'column' }}>
          <div style={{ backgroundColor: primaryColor, color: '#ffffff', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              {renderRoyalCrest('#ffffff', secondaryColor)}
              <div>
                <div style={{ fontSize: '11.5px', opacity: 0.9, fontWeight: 700 }}>{topHeaderInvocation}</div>
                <div role="heading" aria-level={2} style={{ fontSize: '23px', fontWeight: 900, textTransform: 'uppercase', marginTop: '2px' }}>{fullName || 'Marriage Bio-Data'}</div>
                <div style={{ fontSize: '12px', opacity: 0.95, marginTop: '2px', fontWeight: 600 }}>{occupation} • {education}</div>
              </div>
            </div>
            {renderRoyalPhotoBox(126, 156, 'royal-rect', '#ffffff', secondaryColor)}
          </div>
          <div style={{ padding: '14px 22px', display: 'flex', flexDirection: 'column', gap: '7px', flex: 1 }}>
            <div style={{ backgroundColor: '#ffffff', padding: '10px 16px', borderRadius: '8px', border: `1px solid ${borderColor}` }}>
              {renderClassicSectionBar('Personal Details', primaryColor)}
              {renderKeyValueGrid(personalRows, 145)}
            </div>
            <div style={{ backgroundColor: '#ffffff', padding: '10px 16px', borderRadius: '8px', border: `1px solid ${borderColor}` }}>
              {renderClassicSectionBar('Education & Career', primaryColor)}
              {renderKeyValueGrid(careerRows, 140, 2)}
            </div>
            <div style={{ backgroundColor: '#ffffff', padding: '10px 16px', borderRadius: '8px', border: `1px solid ${borderColor}` }}>
              {renderClassicSectionBar('Family Background', primaryColor)}
              {renderKeyValueGrid(familyRows, 140, 2)}
            </div>
            <div style={{ backgroundColor: '#ffffff', padding: '10px 16px', borderRadius: '8px', border: `1px solid ${borderColor}` }}>
              {renderClassicSectionBar('Contact Details', primaryColor)}
              {renderKeyValueGrid(contactRows, 140, 2)}
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'classic-centered') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, padding: '16px', boxSizing: 'border-box' }}>
          <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '12px', padding: '16px 22px', minHeight: '1088px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '6px' }}>
              {renderRoyalCrest(primaryColor, secondaryColor)}
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: secondaryColor, marginBottom: '3px' }}>{topHeaderInvocation}</div>
              {renderRoyalPhotoBox(116, 116, 'medallion', primaryColor, secondaryColor)}
              <div role="heading" aria-level={2} style={{ fontSize: '22px', fontWeight: 900, color: primaryColor, marginTop: '4px' }}>{fullName || 'Marriage Bio-Data'}</div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: secondaryColor }}>{occupation} • {annualIncome}</div>
            </div>
            <div>
              {renderClassicSectionBar('Personal Details', primaryColor)}
              {renderKeyValueGrid(personalRows, 145)}
            </div>
            <div>
              {renderClassicSectionBar('Education & Career', primaryColor)}
              {renderKeyValueGrid(careerRows, 140, 2)}
            </div>
            <div>
              {renderClassicSectionBar('Family Details', primaryColor)}
              {renderKeyValueGrid(familyRows, 140, 2)}
            </div>
            <div>
              {renderClassicSectionBar('Contact Details', primaryColor)}
              {renderKeyValueGrid(contactRows, 140, 2)}
            </div>
          </div>
        </div>
      );
    }

    // ================= ROYAL SHAHI PALACE THEMES (1–20) =================
    // 1. SHAHI VELVET & GOLD ZARI DARK ROYAL FRAME (Templates 11, 15)
    if (variant === 'royal-velvet-zari') {
      return (
        <div
          style={{
            minHeight: '1123px',
            backgroundColor: primaryColor,
            padding: '16px 18px',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              position: 'relative',
              border: `3px solid ${borderColor}`,
              padding: '6px',
              minHeight: '1088px',
              boxSizing: 'border-box',
            }}
          >
            {renderCornerOrnaments('#fbbf24')}
            <div
              style={{
                backgroundColor: '#fffbeb',
                border: `2px solid ${borderColor}`,
                borderRadius: '8px',
                padding: '16px 22px',
                minHeight: '1072px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
              }}
            >
              <div style={{ textAlign: 'center', borderBottom: `2px solid ${borderColor}`, paddingBottom: '6px' }}>
                {renderRoyalCrest(primaryColor, secondaryColor)}
                <div style={{ fontSize: '11.5px', fontWeight: 800, color: secondaryColor, letterSpacing: '1.5px' }}>
                  {topHeaderInvocation}
                </div>
                <div
                  role="heading"
                  aria-level={2}
                  style={{
                    fontFamily: "'Cinzel', Georgia, serif",
                    fontSize: '23px',
                    fontWeight: 900,
                    color: primaryColor,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                  }}
                >
                  Shahi Matrimonial Biodata
                </div>
                {renderRoyalDivider(secondaryColor)}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  {renderRoyalSectionBanner('Personal & Horoscope Details', primaryColor, secondaryColor)}
                  {renderKeyValueGrid(personalRows, 140)}
                </div>
                {renderRoyalPhotoBox(136, 170, 'jharokha', primaryColor, borderColor)}
              </div>

              <div>
                {renderRoyalSectionBanner('Education & Royal Career', primaryColor, secondaryColor)}
                {renderKeyValueGrid(careerRows, 140, 2)}
              </div>

              <div>
                {renderRoyalSectionBanner('Family Lineage & Background', primaryColor, secondaryColor)}
                {renderKeyValueGrid(familyRows, 140, 2)}
              </div>

              {partnerExpectations && (
                <div>
                  {renderRoyalSectionBanner('Partner Expectations', primaryColor, secondaryColor)}
                  <p style={{ fontSize: '11px', color: '#1f2937', lineHeight: 1.4, fontWeight: 600 }}>
                    {partnerExpectations}
                  </p>
                </div>
              )}

              <div>
                {renderRoyalSectionBanner('Royal Residence & Contact', primaryColor, secondaryColor)}
                {renderKeyValueGrid(contactRows, 140, 2)}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 2. ROYAL LEFT SHAHI PILLAR (Templates 3, 10)
    if (variant === 'royal-left-pillar') {
      return (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '260px 534px',
            minHeight: '1123px',
            backgroundColor: bgColor,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              backgroundColor: primaryColor,
              color: '#ffffff',
              padding: '26px 20px',
              borderRight: `5px double ${secondaryColor}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '15px',
            }}
          >
            {renderRoyalCrest('#fde68a', '#fbbf24')}
            <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#fde68a', letterSpacing: '1px' }}>
              {topHeaderInvocation}
            </div>
            {renderRoyalPhotoBox(145, 182, 'jharokha', '#fde68a', '#fbbf24')}

            <div>
              <div
                role="heading"
                aria-level={2}
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: '20px',
                  fontWeight: 900,
                  color: '#ffffff',
                }}
              >
                {fullName || 'Full Name'}
              </div>
              <div style={{ fontSize: '12px', color: '#fde68a', marginTop: '4px', fontWeight: 700 }}>
                {occupation}
              </div>
            </div>

            <div
              style={{
                width: '100%',
                backgroundColor: 'rgba(0,0,0,0.22)',
                border: '1px solid rgba(253,230,138,0.45)',
                borderRadius: '8px',
                padding: '12px',
                textAlign: 'left',
                fontSize: '11.5px',
                lineHeight: 1.65,
              }}
            >
              <div
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontWeight: 800,
                  color: '#fde68a',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                  borderBottom: '1px solid rgba(253,230,138,0.3)',
                  paddingBottom: '4px',
                }}
              >
                ❖ Horoscope Highlights
              </div>
              <div><strong>DOB:</strong> {dob}</div>
              <div><strong>Time:</strong> {birthTime}</div>
              <div><strong>Place:</strong> {birthPlace}</div>
              <div><strong>Height:</strong> {height}</div>
              {showGotraField && (
                <div><strong>{gotraLabel}:</strong> {gotra}</div>
              )}
              {manglik.trim() && (
                <div><strong>Manglik:</strong> {manglik}</div>
              )}
            </div>

            <div
              style={{
                width: '100%',
                borderTop: '1px solid rgba(253,230,138,0.35)',
                paddingTop: '12px',
                textAlign: 'left',
                fontSize: '11.5px',
                lineHeight: 1.6,
              }}
            >
              <div
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontWeight: 800,
                  color: '#fde68a',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}
              >
                ❖ Royal Contact
              </div>
              {contactRows.map((r, i) => (
                <div key={i} style={{ marginBottom: '6px' }}>
                  <div style={{ color: '#fde68a', fontSize: '10.5px', fontWeight: 700 }}>{r.label}</div>
                  <div style={{ color: '#ffffff' }}>{r.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              padding: '26px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
            }}
          >
            {renderCornerOrnaments(borderColor)}
            <div style={{ textAlign: 'center', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '10px' }}>
              <h2
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: '23px',
                  fontWeight: 900,
                  color: primaryColor,
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                }}
              >
                Royal Marriage Biodata
              </h2>
              {renderRoyalDivider(secondaryColor)}
            </div>

            <div>
              {renderRoyalSectionBanner('Personal Details', primaryColor, secondaryColor)}
              {renderKeyValueGrid(personalRows, 165)}
            </div>

            <div>
              {renderRoyalSectionBanner('Education & Career', primaryColor, secondaryColor)}
              {renderKeyValueGrid(careerRows, 165)}
            </div>

            <div>
              {renderRoyalSectionBanner('Family Lineage', primaryColor, secondaryColor)}
              {renderKeyValueGrid(familyRows, 165)}
            </div>

            {partnerExpectations && (
              <div>
                {renderRoyalSectionBanner('Partner Expectations', primaryColor, secondaryColor)}
                <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.55, fontWeight: 600 }}>
                  {partnerExpectations}
                </p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // 3. ROYAL RIGHT SHAHI PILLAR (Templates 4, 19)
    if (variant === 'royal-right-pillar') {
      return (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '534px 260px',
            minHeight: '1123px',
            backgroundColor: bgColor,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              position: 'relative',
              padding: '26px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
            }}
          >
            {renderCornerOrnaments(borderColor)}
            <div style={{ textAlign: 'center', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '10px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: secondaryColor }}>{topHeaderInvocation}</div>
              <div
                role="heading"
                aria-level={2}
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: '23px',
                  fontWeight: 900,
                  color: primaryColor,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                }}
              >
                {fullName || 'Royal Biodata'}
              </div>
              {renderRoyalDivider(secondaryColor)}
            </div>

            <div>
              {renderRoyalSectionBanner('Personal & Horoscope Profile', primaryColor, secondaryColor)}
              {renderKeyValueGrid(personalRows, 165)}
            </div>

            <div>
              {renderRoyalSectionBanner('Education & Professional Stature', primaryColor, secondaryColor)}
              {renderKeyValueGrid(careerRows, 165)}
            </div>

            <div>
              {renderRoyalSectionBanner('Royal Family Details', primaryColor, secondaryColor)}
              {renderKeyValueGrid(familyRows, 165)}
            </div>

            {partnerExpectations && (
              <div>
                {renderRoyalSectionBanner('Partner Preferences', primaryColor, secondaryColor)}
                <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.55, fontWeight: 600 }}>
                  {partnerExpectations}
                </p>
              </div>
            )}
          </div>

          <div
            style={{
              backgroundColor: primaryColor,
              color: '#ffffff',
              padding: '26px 20px',
              borderLeft: `5px double ${secondaryColor}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            {renderRoyalCrest('#fde68a', '#fbbf24')}
            <div
              style={{
                fontFamily: "'Cinzel', Georgia, serif",
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '1.8px',
                textTransform: 'uppercase',
                color: '#fde68a',
              }}
            >
              Shahi Profile
            </div>
            {renderRoyalPhotoBox(148, 186, 'jharokha', '#fde68a', '#fbbf24')}

            <div
              style={{
                width: '100%',
                backgroundColor: 'rgba(0,0,0,0.22)',
                border: '1px solid rgba(253,230,138,0.4)',
                borderRadius: '10px',
                padding: '12px',
                fontSize: '11.5px',
                lineHeight: 1.65,
              }}
            >
              <div
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontWeight: 800,
                  color: '#fde68a',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}
              >
                ❖ Key Highlights
              </div>
              <div>❖ {height}</div>
              {[religion, caste].filter(Boolean).length > 0 && (
                <div>❖ {[religion, caste].filter(Boolean).join(', ')}</div>
              )}
              {showGotraField && (
                <div>❖ {gotraLabel}: {gotra}</div>
              )}
              <div>❖ {annualIncome}</div>
            </div>

            <div style={{ width: '100%', borderTop: '1px solid rgba(253,230,138,0.35)', paddingTop: '12px', fontSize: '11.5px', lineHeight: 1.6 }}>
              <div
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontWeight: 800,
                  color: '#fde68a',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                ❖ Contact Residence
              </div>
              {contactRows.map((r, i) => (
                <div key={i} style={{ marginBottom: '8px' }}>
                  <div style={{ color: '#fde68a', fontSize: '10.5px', fontWeight: 700 }}>{r.label}</div>
                  <div style={{ color: '#ffffff', fontWeight: 600 }}>{r.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 4. ROYAL SHAHI BANNER + PALACE GRID (Template 5)
    if (variant === 'royal-shahi-banner') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', border: `4px double ${borderColor}` }}>
          <div
            style={{
              backgroundColor: primaryColor,
              color: '#ffffff',
              padding: '22px 30px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '20px',
              borderBottom: `5px double ${secondaryColor}`,
            }}
          >
            <div>
              <div style={{ fontSize: '12px', color: '#fde68a', fontWeight: 800, marginBottom: '4px' }}>
                {topHeaderInvocation}
              </div>
              <div
                role="heading"
                aria-level={2}
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: '26px',
                  fontWeight: 900,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                }}
              >
                {fullName || 'Marriage Biodata'}
              </div>
              <div style={{ fontSize: '13px', color: '#fde68a', fontWeight: 700, marginTop: '4px' }}>
                {occupation} • {education}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                <span style={{ backgroundColor: 'rgba(253,230,138,0.18)', border: '1px solid #fde68a', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, color: '#fde68a' }}>
                  ❖ DOB: {dob}
                </span>
                <span style={{ backgroundColor: 'rgba(253,230,138,0.18)', border: '1px solid #fde68a', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, color: '#fde68a' }}>
                  ❖ Height: {height}
                </span>
                {(religion.trim() || caste.trim()) && (
                  <span style={{ backgroundColor: 'rgba(253,230,138,0.18)', border: '1px solid #fde68a', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, color: '#fde68a' }}>
                    ❖ {religion.trim() && caste.trim() ? `${religion} (${caste})` : religion.trim() || caste.trim()}
                  </span>
                )}
              </div>
            </div>
            {renderRoyalPhotoBox(135, 168, 'jharokha', '#fde68a', '#fbbf24')}
          </div>

          <div style={{ position: 'relative', padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: '7px', flex: 1 }}>
            {renderCornerOrnaments(borderColor)}
            <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '8px', padding: '10px 16px' }}>
              {renderRoyalSectionBanner('Personal & Horoscope Details', primaryColor, secondaryColor)}
              {renderKeyValueGrid(personalRows, 145)}
            </div>

            <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '8px', padding: '10px 16px' }}>
              {renderRoyalSectionBanner('Education & Career', primaryColor, secondaryColor)}
              {renderKeyValueGrid(careerRows, 140, 2)}
            </div>

            <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '8px', padding: '10px 16px' }}>
              {renderRoyalSectionBanner('Family Lineage', primaryColor, secondaryColor)}
              {renderKeyValueGrid(familyRows, 140, 2)}
            </div>

            <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '8px', padding: '10px 16px' }}>
              {renderRoyalSectionBanner('Royal Residence & Contact', primaryColor, secondaryColor)}
              {renderKeyValueGrid(contactRows, 140, 2)}
            </div>
          </div>
        </div>
      );
    }

    // 5. ROYAL MEDALLION PAMPHLET (Templates 6, 18)
    if (variant === 'royal-medallion') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, padding: '16px', boxSizing: 'border-box' }}>
          <div
            style={{
              position: 'relative',
              border: `3px double ${borderColor}`,
              borderRadius: '16px',
              padding: '16px 22px',
              minHeight: '1088px',
              backgroundColor: '#ffffff',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
            }}
          >
            {renderCornerOrnaments(borderColor)}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', borderBottom: `2px solid ${borderColor}`, paddingBottom: '8px' }}>
              {renderRoyalCrest(primaryColor, secondaryColor)}
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: secondaryColor, marginBottom: '3px' }}>{topHeaderInvocation}</div>
              {renderRoyalPhotoBox(116, 116, 'medallion', primaryColor, secondaryColor)}
              <div
                role="heading"
                aria-level={2}
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: '22px',
                  fontWeight: 900,
                  color: primaryColor,
                  marginTop: '4px',
                }}
              >
                {fullName || 'Royal Marriage Biodata'}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: secondaryColor }}>{occupation} • {annualIncome}</div>
            </div>

            <div>
              {renderRoyalSectionBanner('Personal & Horoscope Details', primaryColor, secondaryColor)}
              {renderKeyValueGrid(personalRows, 145)}
            </div>

            <div>
              {renderRoyalSectionBanner('Education & Career', primaryColor, secondaryColor)}
              {renderKeyValueGrid(careerRows, 140, 2)}
            </div>

            <div>
              {renderRoyalSectionBanner('Family Details', primaryColor, secondaryColor)}
              {renderKeyValueGrid(familyRows, 140, 2)}
            </div>

            <div>
              {renderRoyalSectionBanner('Contact Details', primaryColor, secondaryColor)}
              {renderKeyValueGrid(contactRows, 140, 2)}
            </div>
          </div>
        </div>
      );
    }

    // 6. ROYAL MEHRAB ARCHWAY PAMPHLET (Templates 7, 20)
    if (variant === 'royal-mehrab-arch') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, padding: '16px', boxSizing: 'border-box' }}>
          <div
            style={{
              position: 'relative',
              border: `4px double ${borderColor}`,
              borderRadius: '130px 130px 14px 14px',
              padding: '20px 24px 16px 24px',
              minHeight: '1088px',
              boxSizing: 'border-box',
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
            }}
          >
            <div style={{ textAlign: 'center', paddingTop: '2px' }}>
              {renderRoyalCrest(primaryColor, secondaryColor)}
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: secondaryColor }}>{topHeaderInvocation}</div>
              <div
                role="heading"
                aria-level={2}
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: '22px',
                  fontWeight: 900,
                  color: primaryColor,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  marginTop: '1px',
                }}
              >
                Shahi Mehrab Biodata
              </div>
              {renderRoyalDivider(secondaryColor)}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'center', backgroundColor: bgColor, padding: '10px 14px', borderRadius: '10px', border: `1.5px solid ${borderColor}` }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: '18px', fontWeight: 900, color: primaryColor }}>{fullName}</div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: secondaryColor, marginBottom: '4px' }}>{occupation} ({companyName})</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', fontSize: '11px' }}>
                  <div><strong>❖ DOB:</strong> {dob}</div>
                  <div><strong>❖ Height:</strong> {height}</div>
                  {[religion, caste].filter(Boolean).length > 0 && (
                    <div><strong>❖ Community:</strong> {[religion, caste].filter(Boolean).join(', ')}</div>
                  )}
                  {showGotraField && (
                    <div><strong>❖ {gotraLabel}:</strong> {gotra}</div>
                  )}
                </div>
              </div>
              {renderRoyalPhotoBox(116, 142, 'jharokha', primaryColor, secondaryColor)}
            </div>

            <div>
              {renderRoyalSectionBanner('Personal & Astrological Details', primaryColor, secondaryColor)}
              {renderKeyValueGrid(personalRows, 145)}
            </div>

            <div>
              {renderRoyalSectionBanner('Education & Professional Career', primaryColor, secondaryColor)}
              {renderKeyValueGrid(careerRows, 140, 2)}
            </div>

            <div>
              {renderRoyalSectionBanner('Royal Family Lineage', primaryColor, secondaryColor)}
              {renderKeyValueGrid(familyRows, 140, 2)}
            </div>

            <div>
              {renderRoyalSectionBanner('Contact & Residence', primaryColor, secondaryColor)}
              {renderKeyValueGrid(contactRows, 140, 2)}
            </div>
          </div>
        </div>
      );
    }

    // 7. ROYAL 50/50 DARBAR SPLIT (Template 8)
    if (variant === 'royal-darbar-split') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, padding: '22px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '16px', border: `4px double ${borderColor}` }}>
          <div style={{ backgroundColor: primaryColor, color: '#ffffff', border: `2px solid ${secondaryColor}`, borderRadius: '14px', padding: '18px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#fde68a', textTransform: 'uppercase' }}>{topHeaderInvocation}</span>
              <div role="heading" aria-level={2} style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: '25px', fontWeight: 900, color: '#ffffff', marginTop: '4px' }}>
                {fullName || 'Royal Marriage Biodata'}
              </div>
              <p style={{ fontSize: '13px', fontWeight: 700, color: '#fde68a' }}>{occupation} • {education}</p>
            </div>
            {renderRoyalPhotoBox(122, 150, 'jharokha', '#fde68a', '#fbbf24')}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', flex: 1 }}>
            <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {renderRoyalSectionBanner('Personal & Horoscope', primaryColor, secondaryColor)}
              {renderKeyValueGrid(personalRows, 130)}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '12px', padding: '16px' }}>
                {renderRoyalSectionBanner('Education & Career', primaryColor, secondaryColor)}
                {renderKeyValueGrid(careerRows, 130)}
              </div>

              <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '12px', padding: '16px' }}>
                {renderRoyalSectionBanner('Family Lineage', primaryColor, secondaryColor)}
                {renderKeyValueGrid(familyRows, 130)}
              </div>

              <div style={{ backgroundColor: '#ffffff', border: `2px solid ${borderColor}`, borderRadius: '12px', padding: '16px', flex: 1 }}>
                {renderRoyalSectionBanner('Contact & Residence', primaryColor, secondaryColor)}
                {renderKeyValueGrid(contactRows, 125)}
                {partnerExpectations && (
                  <p style={{ fontSize: '11.5px', color: '#334155', marginTop: '8px', borderTop: `1px dashed ${borderColor}`, paddingTop: '6px', fontWeight: 600 }}>
                    <strong>Expectations:</strong> {partnerExpectations}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 8. ROYAL TIMELINE SPINE (Template 14)
    if (variant === 'royal-timeline') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, padding: '22px', boxSizing: 'border-box' }}>
          <div style={{ position: 'relative', backgroundColor: '#ffffff', border: `3px double ${borderColor}`, borderRadius: '14px', padding: '24px 28px', minHeight: '1075px', boxSizing: 'border-box' }}>
            {renderCornerOrnaments(borderColor)}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `3px double ${primaryColor}`, paddingBottom: '14px', marginBottom: '18px' }}>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 800, color: secondaryColor }}>{topHeaderInvocation}</div>
                <div role="heading" aria-level={2} style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: '25px', fontWeight: 900, color: primaryColor, textTransform: 'uppercase' }}>{fullName}</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: secondaryColor }}>{occupation} | {annualIncome}</div>
              </div>
              {renderRoyalPhotoBox(132, 162, 'jharokha', primaryColor, secondaryColor)}
            </div>

            <div style={{ borderLeft: `3px solid ${secondaryColor}`, paddingLeft: '20px', marginLeft: '10px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-29px', top: '4px', width: '16px', height: '16px', borderRadius: '999px', backgroundColor: primaryColor, border: `3px solid ${secondaryColor}` }} />
                {renderRoyalSectionBanner('Personal & Birth Horoscope', primaryColor, secondaryColor)}
                {renderKeyValueGrid(personalRows, 175)}
              </div>

              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-29px', top: '4px', width: '16px', height: '16px', borderRadius: '999px', backgroundColor: primaryColor, border: `3px solid ${secondaryColor}` }} />
                {renderRoyalSectionBanner('Education & Royal Stature', primaryColor, secondaryColor)}
                {renderKeyValueGrid(careerRows, 175)}
              </div>

              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-29px', top: '4px', width: '16px', height: '16px', borderRadius: '999px', backgroundColor: primaryColor, border: `3px solid ${secondaryColor}` }} />
                {renderRoyalSectionBanner('Family Heritage', primaryColor, secondaryColor)}
                {renderKeyValueGrid(familyRows, 175)}
              </div>

              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-29px', top: '4px', width: '16px', height: '16px', borderRadius: '999px', backgroundColor: primaryColor, border: `3px solid ${secondaryColor}` }} />
                {renderRoyalSectionBanner('Contact & Residence', primaryColor, secondaryColor)}
                {renderKeyValueGrid(contactRows, 175)}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 9. ROYAL PALACE CARDS (Templates 12, 16)
    if (variant === 'royal-palace-cards') {
      return (
        <div style={{ minHeight: '1123px', backgroundColor: bgColor, padding: '16px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '7px', border: `3px double ${borderColor}` }}>
          <div style={{ backgroundColor: primaryColor, color: '#ffffff', borderRadius: '12px', border: `2px solid ${secondaryColor}`, padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#fde68a' }}>{topHeaderInvocation}</div>
              <div role="heading" aria-level={2} style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: '23px', fontWeight: 900, marginTop: '2px' }}>{fullName || 'Royal Marriage Biodata'}</div>
              <div style={{ fontSize: '12px', color: '#fde68a', fontWeight: 700, marginTop: '2px' }}>{occupation} • {companyName}</div>
            </div>
            {renderRoyalPhotoBox(116, 142, 'jharokha', '#fde68a', '#fbbf24')}
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '10px 16px', border: `1.5px solid ${borderColor}` }}>
            {renderRoyalSectionBanner('Personal & Horoscope Profile', primaryColor, secondaryColor)}
            {renderKeyValueGrid(personalRows, 145)}
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '10px 16px', border: `1.5px solid ${borderColor}` }}>
            {renderRoyalSectionBanner('Education & Career', primaryColor, secondaryColor)}
            {renderKeyValueGrid(careerRows, 140, 2)}
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '10px 16px', border: `1.5px solid ${borderColor}` }}>
            {renderRoyalSectionBanner('Royal Family Details', primaryColor, secondaryColor)}
            {renderKeyValueGrid(familyRows, 140, 2)}
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '10px 16px', border: `1.5px solid ${borderColor}` }}>
            {renderRoyalSectionBanner('Contact & Partner Expectations', primaryColor, secondaryColor)}
            {renderKeyValueGrid(contactRows, 140, 2)}
          </div>
        </div>
      );
    }

    // 10. DEFAULT / ROYAL ORNATE PALACE FRAME & TREASURY BOXES (Templates 1, 2, 9, 13, 17)
    return (
      <div
        style={{
          minHeight: '1123px',
          backgroundColor: bgColor,
          padding: '16px 18px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'relative',
            border: `3px double ${borderColor}`,
            padding: '6px',
            minHeight: '1088px',
            boxSizing: 'border-box',
          }}
        >
          {renderCornerOrnaments(borderColor)}
          <div
            style={{
              border: `1.5px solid ${borderColor}`,
              padding: '16px 22px',
              minHeight: '1072px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
              backgroundColor: 'rgba(255,255,255,0.7)',
            }}
          >
            <div
              style={{
                textAlign: 'center',
                borderBottom: `2px solid ${borderColor}`,
                paddingBottom: '6px',
              }}
            >
              {renderRoyalCrest(primaryColor, secondaryColor)}
              <div
                style={{
                  fontSize: '11.5px',
                  fontWeight: 800,
                  color: secondaryColor,
                  letterSpacing: '1.5px',
                  marginBottom: '2px',
                }}
              >
                {topHeaderInvocation}
              </div>
              <div
                role="heading"
                aria-level={2}
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: '23px',
                  fontWeight: 900,
                  color: primaryColor,
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                }}
              >
                Royal Marriage Biodata
              </div>
              {renderRoyalDivider(secondaryColor)}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                {renderRoyalSectionBanner('Personal & Horoscope Details', primaryColor, secondaryColor)}
                {renderKeyValueGrid(personalRows, 140)}
              </div>

              {renderRoyalPhotoBox(136, 170, 'jharokha', primaryColor, secondaryColor)}
            </div>

            <div>
              {renderRoyalSectionBanner('Education & Professional Stature', primaryColor, secondaryColor)}
              {renderKeyValueGrid(careerRows, 140, 2)}
            </div>

            <div>
              {renderRoyalSectionBanner('Royal Family Lineage', primaryColor, secondaryColor)}
              {renderKeyValueGrid(familyRows, 140, 2)}
            </div>

            {partnerExpectations && (
              <div>
                {renderRoyalSectionBanner('Partner Expectations', primaryColor, secondaryColor)}
                <p style={{ fontSize: '11px', color: '#1f2937', lineHeight: 1.4, fontWeight: 600 }}>
                  {partnerExpectations}
                </p>
              </div>
            )}

            <div>
              {renderRoyalSectionBanner('Royal Residence & Contact', primaryColor, secondaryColor)}
              {renderKeyValueGrid(contactRows, 140, 2)}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', padding: '14px', color: '#334155' }}>
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        style={{ display: 'none' }}
      />

      {/* Razorpay Standard Checkout Modal for ₹49 Marriage Bio-Data */}
      {showPaymentModal && (
        <div
          onClick={handleClosePaymentModal}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            backgroundColor: 'rgba(15, 23, 42, 0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              maxWidth: '420px',
              width: '100%',
              padding: '24px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Crown className="w-5 h-5 text-amber-500" />
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  {paymentReceipt ? 'Payment Successful!' : 'Unlock Marriage Biodata — ₹49'}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                title="Close"
                onClick={handleClosePaymentModal}
                style={{
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '6px',
                  cursor: 'pointer',
                  color: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {paymentReceipt ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    backgroundColor: '#ecfdf5',
                    border: '1px solid #6ee7b7',
                    borderRadius: '12px',
                    padding: '14px',
                    fontSize: '12.5px',
                    color: '#065f46',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '6px' }}>
                    ✓ Payment Verified — PDF Download Started
                  </div>
                  <div>
                    <strong>Payment ID:</strong>{' '}
                    <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>
                      {paymentReceipt.paymentId}
                    </span>
                  </div>
                  {paymentReceipt.orderId && (
                    <div>
                      <strong>Order ID:</strong>{' '}
                      <span style={{ fontFamily: 'monospace' }}>{paymentReceipt.orderId}</span>
                    </div>
                  )}
                  <div>
                    <strong>Amount Paid:</strong> ₹{paymentReceipt.amountInr} INR
                  </div>
                  <div>
                    <strong>Date:</strong> {paymentReceipt.paidAt}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isGeneratingPdf}
                  onClick={downloadRoyalPDF}
                  style={{
                    width: '100%',
                    padding: '11px',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: isGeneratingPdf ? 'not-allowed' : 'pointer',
                    opacity: isGeneratingPdf ? 0.7 : 1,
                  }}
                >
                  {isGeneratingPdf ? 'Preparing PDF...' : 'Download Clean Biodata PDF Again'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPaymentModal(false);
                    setPaymentReceipt(null);
                  }}
                  style={{
                    width: '100%',
                    padding: '11px',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div
                  style={{
                    backgroundColor: '#fffbeb',
                    border: '1px solid #fde68a',
                    borderRadius: '10px',
                    padding: '12px',
                    marginBottom: '14px',
                    fontSize: '12.5px',
                    color: '#78350f',
                  }}
                >
                  <strong>Selected Theme:</strong> {activeTemplate.name} — {activeTemplate.subtitle}
                  <div style={{ marginTop: '4px' }}>
                    • <strong>Basic Clean Format</strong> is <strong>100% Free</strong>. <strong>Royal Shahi Palace Themes</strong> are <strong>₹49 Only</strong>.
                    <br />• Pay ₹49 via Razorpay (UPI, Cards, NetBanking) with no login required to instantly download your royal watermark-free A4 PDF.
                  </div>
                </div>

                {paymentError && (
                  <div
                    style={{
                      backgroundColor: '#fef2f2',
                      border: '1px solid #fecaca',
                      borderRadius: '10px',
                      padding: '10px 12px',
                      marginBottom: '12px',
                      fontSize: '12px',
                      color: '#b91c1c',
                      fontWeight: 600,
                    }}
                  >
                    {paymentError}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    type="button"
                    disabled={isProcessingPayment}
                    onClick={handleConfirmPayment}
                    style={{
                      width: '100%',
                      padding: '12px',
                      backgroundColor: isProcessingPayment ? '#64748b' : '#16a34a',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '14px',
                      fontWeight: 800,
                      cursor: isProcessingPayment ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {isProcessingPayment
                      ? 'Opening Razorpay Checkout...'
                      : 'Pay ₹49 & Download Clean PDF Now'}
                  </button>
                  <button
                    type="button"
                    onClick={handleClosePaymentModal}
                    style={{
                      width: '100%',
                      padding: '10px',
                      backgroundColor: '#f1f5f9',
                      color: '#0f172a',
                      border: '1px solid #cbd5e1',
                      borderRadius: '10px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Close / Continue Editing
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Top Navigation */}
      <div
        className="no-print"
        style={{
          maxWidth: '1360px',
          margin: '0 auto 14px auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: '#1e293b',
          padding: '10px 16px',
          borderRadius: '12px',
          border: '1px solid #b45309',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 14px',
              backgroundColor: '#0f172a',
              color: '#fde68a',
              border: '1px solid #b45309',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </button>
          <div>
            <h1 style={{ fontSize: '16px', fontWeight: 800, color: '#fde68a', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Crown className="w-4 h-4 text-amber-400" />
              Free Marriage Biodata Maker — 100% Free Basic &amp; 40 Royal Shahi Themes
            </h1>
            <p style={{ fontSize: '11.5px', color: '#cbd5e1' }}>
              Free Online Shadi Biodata Maker • Basic Format 100% Free (No Watermark) • Premium Royal Palace Themes @ ₹49
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClear}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 12px',
            backgroundColor: '#334155',
            color: '#f8fafc',
            border: 'none',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear All
        </button>
      </div>

      {/* Mobile Sticky View Switcher (Edit Details vs Live A4 Preview & PDF) */}
      <div className="lg:hidden sticky top-16 z-30 no-print max-w-[1360px] mx-auto mb-3">
        <div className="grid grid-cols-2 gap-1.5 bg-slate-900/95 backdrop-blur-md p-1.5 rounded-xl border border-amber-500/60 shadow-lg">
          <button
            type="button"
            onClick={() => setMobileTab('edit')}
            className={`py-2.5 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              mobileTab === 'edit'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            ✏️ Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`py-2.5 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            👁️ Live Preview &amp; PDF
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[410px_1fr] gap-5 max-w-[1360px] mx-auto items-start">
        {/* Left Form */}
        <div
          className={`no-print lg:max-h-[90vh] lg:overflow-y-auto ${
            mobileTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
          }}
        >
          <TrustBadge className="mb-3" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#991b1b', textTransform: 'uppercase' }}>
              1. Personal Details
            </span>
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                backgroundColor: '#fffbeb',
                color: '#9a3412',
                border: '1px solid #fde68a',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              <Upload className="w-3.5 h-3.5" />
              {photoDataUrl ? 'Change Portrait' : 'Upload Portrait'}
            </button>
          </div>

          {/* 1-Tap Religion & Community Quick Setup */}
          <div
            style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '8px 10px',
              marginBottom: '10px',
            }}
          >
            <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#334155', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              1-Tap Community Setup (Heading, Symbol &amp; Fields):
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {[
                { id: 'hindu' as const, label: 'Hindu', match: religionLower.includes('hindu') },
                { id: 'muslim' as const, label: 'Muslim', match: religionLower.includes('muslim') || religionLower.includes('islam') },
                { id: 'christian' as const, label: 'Christian', match: religionLower.includes('christian') || religionLower.includes('catholic') },
                { id: 'sikh' as const, label: 'Sikh', match: religionLower.includes('sikh') },
                { id: 'jain' as const, label: 'Jain', match: religionLower.includes('jain') },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyCommunityPreset(item.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: item.match ? '1.5px solid #991b1b' : '1px solid #cbd5e1',
                    backgroundColor: item.match ? '#991b1b' : '#ffffff',
                    color: item.match ? '#ffffff' : '#334155',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Auspicious Heading</label>
              <input type="text" value={topHeaderInvocation} onChange={(e) => setTopHeaderInvocation(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                {[
                  { label: 'Shree Ganesh', val: '|| Shree Ganeshaya Namah ||' },
                  { label: 'Bismillah', val: 'Bismillah-ir-Rahman-ir-Rahim' },
                  { label: 'God Blessings', val: 'With the Blessings of Almighty God' },
                  { label: 'Ik Onkar', val: '|| Ik Onkar Satnam ||' },
                  { label: 'Jai Jinendra', val: '|| Jai Jinendra ||' },
                  { label: 'Hide', val: '' },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setTopHeaderInvocation(opt.val)}
                    style={{
                      padding: '2px 7px',
                      fontSize: '10px',
                      fontWeight: 600,
                      borderRadius: '5px',
                      border: '1px solid #e2e8f0',
                      backgroundColor: topHeaderInvocation === opt.val ? '#fef3c7' : '#f8fafc',
                      color: topHeaderInvocation === opt.val ? '#92400e' : '#475569',
                      cursor: 'pointer',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.9fr', gap: '8px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Full Name</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12.5px', fontWeight: 600 }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Gender</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                  {(['Male', 'Female'] as const).map((option) => {
                    const isSelected = gender.toLowerCase() === option.toLowerCase();
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleGenderChange(option)}
                        style={{
                          padding: '6px 4px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: isSelected ? '1.5px solid #991b1b' : '1px solid #cbd5e1',
                          backgroundColor: isSelected ? '#991b1b' : '#ffffff',
                          color: isSelected ? '#ffffff' : '#334155',
                        }}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Date of Birth</label>
                <input type="text" value={dob} onChange={(e) => setDob(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Time of Birth</label>
                <input type="text" value={birthTime} onChange={(e) => setBirthTime(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Place of Birth</label>
                <input type="text" value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Height</label>
                <input type="text" value={height} onChange={(e) => setHeight(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Complexion</label>
                <input type="text" value={complexion} onChange={(e) => setComplexion(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Blood Group</label>
                <input type="text" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Religion</label>
                <input
                  type="text"
                  value={religion}
                  placeholder="Hindu / Muslim / Christian / Sikh"
                  onChange={(e) => {
                    const val = e.target.value;
                    setReligion(val);
                    const lower = val.toLowerCase();
                    if (gotraLabel !== 'hide') {
                      if (lower.includes('muslim') || lower.includes('islam')) {
                        setGotraLabel('Maslak / Sect');
                      } else if (
                        lower.includes('christian') ||
                        lower.includes('catholic') ||
                        lower.includes('protestant')
                      ) {
                        setGotraLabel('Denomination / Church');
                      } else if (lower.includes('hindu') || lower.includes('jain') || lower.includes('sikh')) {
                        setGotraLabel('Gotra');
                      }
                    }
                  }}
                  style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Caste / Community</label>
                <input type="text" value={caste} placeholder="e.g. Sunni / Catholic / Rajput" onChange={(e) => setCaste(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px', marginTop: '4px' }}>
                  {casteSuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCaste(item)}
                      style={{
                        padding: '1.5px 6px',
                        fontSize: '10px',
                        fontWeight: 600,
                        borderRadius: '4px',
                        border: '1px solid #e2e8f0',
                        backgroundColor: caste === item ? '#fef3c7' : '#f8fafc',
                        color: caste === item ? '#92400e' : '#475569',
                        cursor: 'pointer',
                      }}
                    >
                      {item}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setCaste('')}
                    style={{
                      padding: '1.5px 6px',
                      fontSize: '10px',
                      fontWeight: 600,
                      borderRadius: '4px',
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#b91c1c',
                      cursor: 'pointer',
                    }}
                  >
                    Clear / Hide
                  </button>
                </div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', marginBottom: '2px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569' }}>
                    {gotraLabel === 'hide' ? 'Gotra / Sect (Hidden)' : gotraLabel}
                  </label>
                  <select
                    aria-label="Choose Gotra, Maslak/Sect, or Denomination label"
                    value={gotraLabel}
                    onChange={(e) => setGotraLabel(e.target.value)}
                    style={{
                      fontSize: '10.5px',
                      fontWeight: 700,
                      color: '#0f172a',
                      backgroundColor: '#f1f5f9',
                      border: '1px solid #cbd5e1',
                      borderRadius: '5px',
                      padding: '2px 6px',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="Gotra">Gotra (Hindu)</option>
                    <option value="Maslak / Sect">Maslak / Sect (Muslim)</option>
                    <option value="Denomination / Church">Denomination (Christian)</option>
                    <option value="Sub-Caste / Community">Sub-Caste / Community</option>
                    <option value="hide">Hide Field</option>
                  </select>
                </div>
                {gotraLabel !== 'hide' && (
                  <>
                    <input
                      type="text"
                      value={gotra}
                      placeholder={
                        gotraLabel === 'Maslak / Sect'
                          ? 'e.g. Sunni / Shia / Hanafi (or leave blank)'
                          : gotraLabel === 'Denomination / Church'
                          ? 'e.g. Roman Catholic / CSI / Protestant'
                          : gotraLabel === 'Sub-Caste / Community'
                          ? 'Optional (leave blank to hide)'
                          : 'e.g. Bharadwaj (leave blank to hide)'
                      }
                      onChange={(e) => setGotra(e.target.value)}
                      style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }}
                    />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                      {gotraSuggestions.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setGotra(item)}
                          style={{
                            padding: '2px 7px',
                            fontSize: '10px',
                            fontWeight: 600,
                            borderRadius: '5px',
                            border: '1px solid #e2e8f0',
                            backgroundColor: gotra === item ? '#fef3c7' : '#f8fafc',
                            color: gotra === item ? '#92400e' : '#475569',
                            cursor: 'pointer',
                          }}
                        >
                          {item}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setGotra('')}
                        style={{
                          padding: '2px 7px',
                          fontSize: '10px',
                          fontWeight: 600,
                          borderRadius: '5px',
                          border: '1px solid #fecaca',
                          backgroundColor: '#fef2f2',
                          color: '#b91c1c',
                          cursor: 'pointer',
                        }}
                      >
                        Clear / Hide
                      </button>
                    </div>
                  </>
                )}
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Manglik Status (Optional)</label>
                <input type="text" value={manglik} placeholder="Leave blank to hide" onChange={(e) => setManglik(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                  {[
                    { label: 'Non-Manglik', val: 'No (Non-Manglik)' },
                    { label: 'Anshik Manglik', val: 'Anshik Manglik' },
                    { label: 'Manglik', val: 'Yes (Manglik)' },
                    { label: 'Hide / Clear', val: '' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setManglik(opt.val)}
                      style={{
                        padding: '2px 7px',
                        fontSize: '10px',
                        fontWeight: 600,
                        borderRadius: '5px',
                        border: opt.val === '' ? '1px solid #fecaca' : '1px solid #e2e8f0',
                        backgroundColor:
                          opt.val === ''
                            ? '#fef2f2'
                            : manglik === opt.val
                            ? '#fef3c7'
                            : '#f8fafc',
                        color:
                          opt.val === ''
                            ? '#b91c1c'
                            : manglik === opt.val
                            ? '#92400e'
                            : '#475569',
                        cursor: 'pointer',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ margin: '14px 0 8px 0', fontSize: '13px', fontWeight: 800, color: '#991b1b', textTransform: 'uppercase' }}>
            2. Education & Career
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Qualification</label>
              <input type="text" value={education} onChange={(e) => setEducation(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Occupation / Designation</label>
              <input type="text" value={occupation} onChange={(e) => setOccupation(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Company / Workplace</label>
                <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Annual Income</label>
                <input type="text" value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
            </div>
          </div>

          <div style={{ margin: '14px 0 8px 0', fontSize: '13px', fontWeight: 800, color: '#991b1b', textTransform: 'uppercase' }}>
            3. Family Details
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Father's Name</label>
                <input type="text" value={fatherName} onChange={(e) => setFatherName(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Father's Occupation</label>
                <input type="text" value={fatherOccupation} onChange={(e) => setFatherOccupation(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Mother's Name</label>
                <input type="text" value={motherName} onChange={(e) => setMotherName(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Mother's Occupation</label>
                <input type="text" value={motherOccupation} onChange={(e) => setMotherOccupation(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Brothers</label>
              <input type="text" value={brothers} onChange={(e) => setBrothers(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Sisters</label>
              <input type="text" value={sisters} onChange={(e) => setSisters(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
            </div>
          </div>

          <div style={{ margin: '14px 0 8px 0', fontSize: '13px', fontWeight: 800, color: '#991b1b', textTransform: 'uppercase' }}>
            4. Contact & Expectations
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Contact Number</label>
              <input type="text" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Residential Address</label>
              <textarea value={residentialAddress} onChange={(e) => setResidentialAddress(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px', height: '48px' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '2px' }}>Partner Expectations</label>
              <textarea value={partnerExpectations} onChange={(e) => setPartnerExpectations(e.target.value)} style={{ width: '100%', padding: '6px 9px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px', height: '48px' }} />
            </div>
          </div>
        </div>

        {/* Right Preview Pane */}
        <div
          className={`flex-col items-center w-full ${
            mobileTab === 'edit' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Unified Preview Control Bar with Both Royal (1–20) & Old Classic (21–40) Themes */}
          <div
            className="no-print"
            style={{
              width: '100%',
              maxWidth: '794px',
              backgroundColor: '#1e293b',
              border: '2px solid #f59e0b',
              borderRadius: '14px',
              padding: '12px 16px',
              marginBottom: '12px',
              color: '#ffffff',
            }}
          >
            {/* Category Switcher Tabs: Royal Themes vs Old Classic Themes */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  setThemeTab('royal');
                  if (selectedTemplateId > 20) setSelectedTemplateId(2);
                }}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: themeTab === 'royal' ? '2px solid #fbbf24' : '1px solid #475569',
                  backgroundColor: themeTab === 'royal' ? '#7f1d1d' : '#0f172a',
                  color: '#fde68a',
                }}
              >
                👑 20 Royal Shahi Themes (B&amp;W + Color • ₹49)
              </button>
              <button
                type="button"
                onClick={() => {
                  setThemeTab('classic');
                  if (selectedTemplateId <= 20) setSelectedTemplateId(21);
                }}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: themeTab === 'classic' ? '2px solid #fbbf24' : '1px solid #475569',
                  backgroundColor: themeTab === 'classic' ? '#1d4ed8' : '#0f172a',
                  color: '#ffffff',
                }}
              >
                📜 20 Old Classic Themes (B&amp;W + Color • ₹49)
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectTemplate(selectedTemplateId <= 1 ? BIODATA_TEMPLATES.length : selectedTemplateId - 1)
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '7px 12px',
                    backgroundColor: '#0f172a',
                    color: '#fde68a',
                    border: '1px solid #f59e0b',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>

                <div
                  style={{
                    backgroundColor: activeTemplate.primaryColor,
                    color: '#ffffff',
                    border: '1px solid #fbbf24',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {activeTemplate.category === 'royal' ? (
                    <Crown className="w-4 h-4 text-amber-300" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  )}
                  <span>
                    {activeTemplate.name} — {activeTemplate.subtitle}
                  </span>
                  {isUnlocked ? (
                    <span style={{ backgroundColor: '#16a34a', padding: '1.5px 8px', borderRadius: '6px', fontSize: '10.5px', fontWeight: 800 }}>
                      {activeTemplate.isFree ? '100% FREE' : 'UNLOCKED'}
                    </span>
                  ) : (
                    <span style={{ backgroundColor: '#d97706', padding: '1.5px 8px', borderRadius: '6px', fontSize: '10.5px', fontWeight: 800 }}>₹49</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectTemplate(selectedTemplateId >= BIODATA_TEMPLATES.length ? 1 : selectedTemplateId + 1)
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '7px 12px',
                    backgroundColor: '#0f172a',
                    color: '#fde68a',
                    border: '1px solid #f59e0b',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  disabled={isGeneratingPdf}
                  onClick={handleDownloadClick}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 16px',
                    backgroundColor: isUnlocked ? '#16a34a' : '#d97706',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '9px',
                    fontSize: '13px',
                    fontWeight: 900,
                    cursor: 'pointer',
                  }}
                >
                  {isUnlocked ? <Download className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  {isGeneratingPdf
                    ? 'Downloading...'
                    : activeTemplate.isFree
                    ? 'Free PDF Download (No Watermark)'
                    : isUnlocked
                    ? 'Download Clean PDF'
                    : 'Unlock Royal PDF (₹49)'}
                </button>

                {isUnlocked && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '9px 12px',
                      backgroundColor: '#334155',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '9px',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Printer className="w-4 h-4" /> Print
                  </button>
                )}
              </div>
            </div>

            {/* Slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#fde68a', whiteSpace: 'nowrap' }}>
                Slide All 40 Themes:
              </span>
              <input
                type="range"
                min={1}
                max={BIODATA_TEMPLATES.length}
                value={selectedTemplateId}
                onChange={(e) => handleSelectTemplate(Number(e.target.value))}
                style={{ width: '100%', cursor: 'pointer', accentColor: '#f59e0b' }}
              />
            </div>

            {/* 20 Quick Theme Pills for Active Tab — Responsive 5 cols on mobile, 10 on desktop */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 mb-2.5">
              {filteredTemplates.map((tpl, index) => {
                const active = tpl.id === selectedTemplateId;
                const displayNum = index + 1;
                const noPhotoAuto = tpl.id % 5 === 0;
                const pillIcons = ['🕉️', '🏺', '🪔', '🪷', '卐', '👑', '☪️', 'ੴ'];
                const iconChar = pillIcons[(tpl.id - 1) % pillIcons.length];
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.id)}
                    style={{
                      padding: '4px 2px',
                      borderRadius: '6px',
                      fontSize: '10.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      border: active
                        ? '2px solid #fde68a'
                        : tpl.isFree
                        ? '1.5px solid #22c55e'
                        : '1px solid #475569',
                      backgroundColor: active ? tpl.primaryColor : '#0f172a',
                      color: active ? '#fde68a' : tpl.isFree ? '#4ade80' : '#ffffff',
                      textAlign: 'center',
                    }}
                    title={`${tpl.name}: ${tpl.subtitle}${tpl.isFree ? ' (100% Free Download)' : ''}${noPhotoAuto ? ' (Traditional No-Photo Default)' : ''}`}
                  >
                    {tpl.isFree ? `🆓 ${displayNum}` : noPhotoAuto ? `📄 ${displayNum}` : `${iconChar} ${displayNum}`}
                  </button>
                );
              })}
            </div>

            {/* Quick Customizers: Photo Frame Style (including No Photo) & Top Sacred/Royal Icon */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '8px',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '8px 10px',
              }}
            >
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#fde68a', marginBottom: '5px' }}>
                  🖼️ Photo Frame Style (या बिना फोटो के):
                  {activeTemplate.isFree && (
                    <span style={{ fontSize: '9.5px', color: '#94a3b8', fontWeight: 600, marginLeft: '6px' }}>
                      (Free me Square Box / No Photo)
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {[
                    { id: 'auto', label: activeTemplate.isFree ? '🔲 Square Box' : '✨ Auto (Theme)' },
                    { id: 'none', label: '🚫 No Photo (बिना फोटो)' },
                    { id: 'jharokha', label: '🕌 Jharokha Arch', paidOnly: true },
                    { id: 'medallion', label: '⭕ Royal Circle', paidOnly: true },
                    { id: 'oval', label: '🪞 Oval Cameo', paidOnly: true },
                    { id: 'octagon', label: '💎 Octagon Gem', paidOnly: true },
                    { id: 'shield', label: '🛡️ Royal Shield', paidOnly: true },
                    { id: 'double-gold', label: '🖼️ Double Gold', paidOnly: true },
                    { id: 'polaroid', label: '📸 Classic Card', paidOnly: true },
                  ].map((opt) => {
                    const isLocked = activeTemplate.isFree && opt.paidOnly;
                    const active = !isLocked && photoStyleOverride === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (isLocked) {
                            setShowPaymentModal(true);
                            setPaymentError('Decorative photo frames are exclusive to ₹49 Royal Themes. Choose a Royal theme to unlock!');
                            return;
                          }
                          setPhotoStyleOverride(opt.id as typeof photoStyleOverride);
                        }}
                        style={{
                          padding: '3px 7px',
                          borderRadius: '5px',
                          fontSize: '10px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          opacity: isLocked ? 0.6 : 1,
                          border: active
                            ? '1.5px solid #f59e0b'
                            : isLocked
                            ? '1px dashed #64748b'
                            : '1px solid #334155',
                          backgroundColor: active ? '#78350f' : isLocked ? '#0f172a' : '#1e293b',
                          color: active ? '#fde68a' : isLocked ? '#94a3b8' : '#cbd5e1',
                        }}
                        title={isLocked ? '₹49 Royal Themes me available hai' : opt.label}
                      >
                        {isLocked ? `🔒 ${opt.label}` : opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#fde68a', marginBottom: '5px' }}>
                  🕉️ Top Sacred / Royal Icon (ऊपर का चिन्ह बदलें):
                  {activeTemplate.isFree && (
                    <span style={{ fontSize: '9.5px', color: '#94a3b8', fontWeight: 600, marginLeft: '6px' }}>
                      (Free me Simple Text Title)
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {[
                    { id: 'auto', label: activeTemplate.isFree ? '✨ Simple Title' : '✨ Auto (Theme)' },
                    { id: 'ganesh', label: '🐘 Ganesh Ji', paidOnly: true },
                    { id: 'kalash', label: '🏺 Mangal Kalash', paidOnly: true },
                    { id: 'om', label: '🕉️ Sacred Om', paidOnly: true },
                    { id: 'swastik', label: '卐 Shubh Swastik', paidOnly: true },
                    { id: 'lotus', label: '🪷 Kamal Lotus', paidOnly: true },
                    { id: 'crescent', label: '☪️ Crescent Star', paidOnly: true },
                    { id: 'ekonkar', label: 'ੴ Ek Onkar', paidOnly: true },
                    { id: 'crown', label: '👑 Shahi Taj', paidOnly: true },
                  ].map((opt) => {
                    const isLocked = activeTemplate.isFree && opt.paidOnly;
                    const active = !isLocked && emblemOverride === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (isLocked) {
                            setShowPaymentModal(true);
                            setPaymentError('Custom Sacred and Royal icons are exclusive to ₹49 Royal Themes. Choose a Royal theme to unlock!');
                            return;
                          }
                          setEmblemOverride(opt.id as typeof emblemOverride);
                        }}
                        style={{
                          padding: '3px 7px',
                          borderRadius: '5px',
                          fontSize: '10px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          opacity: isLocked ? 0.6 : 1,
                          border: active
                            ? '1.5px solid #f59e0b'
                            : isLocked
                            ? '1px dashed #64748b'
                            : '1px solid #334155',
                          backgroundColor: active ? '#78350f' : isLocked ? '#0f172a' : '#1e293b',
                          color: active ? '#fde68a' : isLocked ? '#94a3b8' : '#cbd5e1',
                        }}
                        title={isLocked ? '₹49 Royal Themes me available hai' : opt.label}
                      >
                        {isLocked ? `🔒 ${opt.label}` : opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Uncut Exact A4 Sheet (794px x 1123px) with Exact Mobile Fit & Zero Horizontal Overflow */}
          <div
            ref={previewContainerRef}
            className="a4-preview-outer w-full max-w-[794px] overflow-hidden flex justify-center"
            onContextMenu={(e) => e.preventDefault()}
            onCopy={(e) => e.preventDefault()}
            onCut={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          >
            <div
              style={{
                width: `${Math.floor(794 * previewScale)}px`,
                height: `${Math.ceil(Math.max(1123, sheetHeight) * previewScale)}px`,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                ref={scaleWrapperRef}
                className="a4-preview-scaler"
                style={{
                  width: '794px',
                  minWidth: '794px',
                  transform: previewScale < 1 ? `scale(${previewScale})` : 'none',
                  transformOrigin: 'top left',
                }}
              >
                <div
                  ref={sheetRef}
                  className="a4-print-sheet"
                  onContextMenu={(e) => e.preventDefault()}
                  onCopy={(e) => e.preventDefault()}
                  onCut={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                  style={{
                    position: 'relative',
                    width: '794px',
                    minWidth: '794px',
                    minHeight: '1123px',
                    backgroundColor: activeTemplate.bgColor,
                    boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                  }}
                >
                  {/* Diagonal Semi-Transparent Preview Watermark Overlay */}
                  {!isUnlocked && (
                    <div
                      ref={watermarkRef}
                      data-watermark="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 30,
                        pointerEvents: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                        overflow: 'hidden',
                        userSelect: 'none',
                        WebkitUserSelect: 'none',
                      }}
                    >
                      {[0, 1, 2].map((idx) => (
                        <div
                          key={idx}
                          style={{
                            transform: 'rotate(-35deg)',
                            color: 'rgba(180, 83, 9, 0.16)',
                            fontFamily: "'Cinzel', Georgia, serif",
                          fontSize: '34px',
                          fontWeight: 900,
                          letterSpacing: '3px',
                          whiteSpace: 'nowrap',
                          textTransform: 'uppercase',
                          pointerEvents: 'none',
                          textAlign: 'center',
                        }}
                      >
                          ROYAL PREVIEW ONLY • UNLOCK FOR ₹49
                        </div>
                      ))}
                    </div>
                  )}

                  {renderBiodataSheetContent()}
                </div>
              </div>
            </div>
          </div>

          <div className="no-print w-full max-w-[794px] mt-3 space-y-2.5">
            <button
              type="button"
              disabled={isGeneratingPdf}
              onClick={handleDownloadClick}
              className={`w-full py-3 px-4 rounded-xl font-extrabold text-sm text-white flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition cursor-pointer disabled:opacity-60 ${
                isUnlocked
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {isUnlocked ? <Download className="w-4 h-4 shrink-0" /> : <Lock className="w-4 h-4 shrink-0" />}
              <span>
                {isGeneratingPdf
                  ? 'Downloading...'
                  : isUnlocked
                  ? 'Download Clean PDF'
                  : 'Unlock & Download PDF (₹49)'}
              </span>
            </button>

            <WhatsAppShareButton fullWidth />
          </div>
        </div>
      </div>
      {/* Dedicated 50 Blogs, FAQs & AdSense for Marriage Biodata */}
      <div className="max-w-6xl mx-auto px-4 pb-12 w-full">
        <SeoSection data={BIODATA_SEO_DATA} />
      </div>
    </div>
  );
}
