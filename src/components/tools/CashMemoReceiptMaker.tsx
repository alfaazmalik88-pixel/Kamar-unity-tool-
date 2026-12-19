import React, { useState, useRef, useEffect, useCallback } from 'react';
import { jsPDF } from 'jspdf';
import { exportHighResolutionPdf } from '../../utils/pdfExportEngine';
import {
  Receipt,
  Plus,
  Trash2,
  Printer,
  Download,
  Share2,
  RotateCcw,
  Sparkles,
  Store,
  User,
  IndianRupee,
  Calendar,
  CheckCircle,
} from 'lucide-react';
import SeoSection, { SeoSectionData } from '../common/SeoSection';
import AdSlot from '../common/AdSlot';
import WhatsAppShareButton from '../common/WhatsAppShareButton';
import DateInputDDMMYYYY from '../common/DateInputDDMMYYYY';
import { PageRoute } from '../../App';

const SEO_DATA: SeoSectionData = {
  toolId: 'cashmemo',
  title: 'Free Cash Memo & Kacha Bill Maker (A4 aur 80mm Thermal Print)',
  subtitle:
    'Kirana dukan, mobile repair, retail stores aur chhote vyapariyon ke lye bina GST number ke professional cash memo, estimate receipt aur thermal bill banayein.',
  howToSteps: [
    {
      step: 1,
      title: 'Dukan Aur Vyapar Ki Details Dalein',
      desc: 'Apni dukan ka naam, pata, contact phone number aur bill serial number set karein.',
    },
    {
      step: 2,
      title: 'Customer Name & Items Add Karein',
      desc: 'Grahak ka naam dalein aur saman ki list, quantity aur rate enter karein. Total apne aap judta hai.',
    },
    {
      step: 3,
      title: 'Format Chunein (A4 vs 80mm Thermal)',
      desc: 'Normal computer printer ke lye A4 mode ya dukan ke Bluetooth POS printer ke lye 80mm Thermal mode toggle karein.',
    },
    {
      step: 4,
      title: 'Clean PDF Download Ya WhatsApp Share Karein',
      desc: '"Download Clean PDF" se printable slip lein ya 1-click me customer ke WhatsApp par bill bhejein.',
    },
  ],
  keyBenefits: [
    {
      title: 'GST Number Ki Zaroorat Nahi',
      desc: 'Turnover limit 40 lakh se kam hone par bina GST ke legally valid cash memo aur estimate bill banayein.',
    },
    {
      title: 'Automatic Hisab & Rupees In Words',
      desc: 'Subtotal, discount aur grand total automatically Indian Currency words (Rupees) me convert hota hai.',
    },
    {
      title: '80mm POS Thermal Printer Support',
      desc: 'Dukan ke thermal paper roll ke hisab se exact width aur zero margin waste ke sath direct print.',
    },
    {
      title: 'Customer Ke WhatsApp Par Instant Bill',
      desc: 'Bina paper kharch kiye direct customer ke WhatsApp par items aur total amount ka polite message bhejein.',
    },
  ],
  specifications: [
    { label: 'Supported Layouts', value: 'Standard A4 Document & 80mm Thermal Roll' },
    { label: 'Currency Standard', value: 'Indian Rupee (INR ₹) with Paisa format' },
    { label: 'Calculations', value: 'Subtotal, Discount %, Grand Total, Words' },
    { label: 'Export Options', value: 'Clean Vector PDF, Browser Print, WhatsApp API' },
    { label: 'Data Retention', value: '100% Offline LocalStorage Auto-Saved' },
    { label: 'Target Businesses', value: 'Kirana Store, Repair Shop, Freelancers, Clinics' },
  ],
  faqs: [
    {
      question: 'Kya bina GST number ke Cash Memo dena legal hai?',
      answer:
        'Haan. Bharat ke tax kanoon ke mutabik jin dukaandaron ka annual turnover 40 lakh (goods) ya 20 lakh (services) se kam hai, unhe GST number lene ki zaroorat nahi hoti aur wo valid cash memo de sakte hain.',
    },
    {
      question: 'Kya is receipt ko 80mm Bluetooth thermal printer se print kar sakte hain?',
      answer:
        'Haan. "80mm Thermal Receipt" button par click karein. Layout automatically 72mm printable width aur POS printer ke font me badal jata hai.',
    },
    {
      question: 'WhatsApp Share button kaise kaam karta hai?',
      answer:
        'Share on WhatsApp button click karte hi customer ka number aur bill ki puri summary (dukan ka naam, bill number, items, total amount) WhatsApp me open ho jati hai.',
    },
    {
      question: 'Agar page reload ho jaye to kya mere items delete ho jayenge?',
      answer:
        'Bilkul nahi. Dukan ka naam, address, phone number aur item rows aapke browser ke local storage me auto-save rehte hain.',
    },
  ],
};

interface CashMemoItem {
  id: string;
  name: string;
  qty: number | string;
  rate: number | string;
}

interface CashMemoReceiptMakerProps {
  onNavigate?: (page: PageRoute) => void;
  onOpenRazorpay?: (tier: 19 | 49, title: string) => void;
}

export default function CashMemoReceiptMaker({ onNavigate, onOpenRazorpay }: CashMemoReceiptMakerProps) {
  // Format: 'a4' | 'thermal'
  const [layoutMode, setLayoutMode] = useState<'a4' | 'thermal'>(() => {
    return (localStorage.getItem('smart_hub_memo_mode') as 'a4' | 'thermal') || 'a4';
  });

  // Shop Details
  const [shopName, setShopName] = useState<string>(() => {
    return localStorage.getItem('smart_hub_memo_shop_name') || 'SHARMA GENERAL & PROVISION STORE';
  });
  const [shopAddress, setShopAddress] = useState<string>(() => {
    return (
      localStorage.getItem('smart_hub_memo_shop_address') ||
      'Shop No. 12, Main Market, Sector 62, Noida, UP - 201309'
    );
  });
  const [shopPhone, setShopPhone] = useState<string>(() => {
    return localStorage.getItem('smart_hub_memo_shop_phone') || '+91 98765 43210';
  });
  const [shopTagline, setShopTagline] = useState<string>(() => {
    return localStorage.getItem('smart_hub_memo_shop_tagline') || 'Wholesale & Retail • Quality Guaranteed';
  });

  const getTodayLocalIso = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const formatDateDDMMYYYY = (dateStr: string) => {
    if (!dateStr) return '';
    const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
    if (isoMatch) {
      return `${isoMatch[3]}-${isoMatch[2]}-${isoMatch[1]}`;
    }
    return dateStr;
  };

  // Receipt Meta
  const [receiptNo, setReceiptNo] = useState<string>(() => {
    return localStorage.getItem('smart_hub_memo_no') || 'CM-2026-1042';
  });
  const [receiptDate, setReceiptDate] = useState<string>(() => {
    return getTodayLocalIso();
  });
  const [paymentMode, setPaymentMode] = useState<string>('Cash');

  // Customer Details
  const [customerName, setCustomerName] = useState<string>(() => {
    return localStorage.getItem('smart_hub_memo_cust_name') || 'Rajesh Verma';
  });
  const [customerPhone, setCustomerPhone] = useState<string>(() => {
    return localStorage.getItem('smart_hub_memo_cust_phone') || '+91 98111 22334';
  });

  // Item List
  const [items, setItems] = useState<CashMemoItem[]>(() => {
    const saved = localStorage.getItem('smart_hub_memo_items');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return [
      { id: '1', name: 'Basmati Rice (Premium)', qty: 5, rate: 110 },
      { id: '2', name: 'Mustard Oil (1L Pouch)', qty: 2, rate: 145 },
      { id: '3', name: 'Tata Tea Gold (500g)', qty: 1, rate: 260 },
      { id: '4', name: 'Aashirvaad Atta (10Kg)', qty: 1, rate: 420 },
    ];
  });

  // Discount
  const [discountAmount, setDiscountAmount] = useState<number | string>(() => {
    const savedDiscount = localStorage.getItem('smart_hub_memo_discount');
    return savedDiscount !== null ? savedDiscount : 50;
  });

  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const printAreaRef = useRef<HTMLDivElement | null>(null);
  const previewOuterRef = useRef<HTMLDivElement | null>(null);
  const [previewScale, setPreviewScale] = useState<number>(1);
  const [sheetHeight, setSheetHeight] = useState<number>(1123);

  const updatePreviewScale = useCallback(() => {
    if (!previewOuterRef.current || layoutMode !== 'a4') {
      setPreviewScale(1);
      return;
    }
    const available = Math.max(240, previewOuterRef.current.clientWidth - 20);
    setPreviewScale(available < 794 ? available / 794 : 1);
    if (printAreaRef.current) {
      setSheetHeight(Math.max(1123, printAreaRef.current.scrollHeight || 1123));
    }
  }, [layoutMode]);

  useEffect(() => {
    updatePreviewScale();
    window.addEventListener('resize', updatePreviewScale);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => updatePreviewScale());
      if (previewOuterRef.current) ro.observe(previewOuterRef.current);
      if (printAreaRef.current) ro.observe(printAreaRef.current);
    }
    return () => {
      window.removeEventListener('resize', updatePreviewScale);
      if (ro) ro.disconnect();
    };
  }, [
    updatePreviewScale,
    items,
    shopName,
    shopAddress,
    shopPhone,
    shopTagline,
    discountAmount,
    receiptNo,
    customerName,
    customerPhone,
    paymentMode,
    receiptDate,
  ]);

  // Persistence
  useEffect(() => {
    localStorage.setItem('smart_hub_memo_mode', layoutMode);
    localStorage.setItem('smart_hub_memo_shop_name', shopName);
    localStorage.setItem('smart_hub_memo_shop_address', shopAddress);
    localStorage.setItem('smart_hub_memo_shop_phone', shopPhone);
    localStorage.setItem('smart_hub_memo_shop_tagline', shopTagline);
    localStorage.setItem('smart_hub_memo_no', receiptNo);
    localStorage.setItem('smart_hub_memo_cust_name', customerName);
    localStorage.setItem('smart_hub_memo_cust_phone', customerPhone);
    localStorage.setItem('smart_hub_memo_items', JSON.stringify(items));
    localStorage.setItem('smart_hub_memo_discount', String(discountAmount));
  }, [
    layoutMode,
    shopName,
    shopAddress,
    shopPhone,
    shopTagline,
    receiptNo,
    customerName,
    customerPhone,
    items,
    discountAmount,
  ]);

  // Calculations
  const numericDiscount = Math.max(0, Number(discountAmount) || 0);
  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.rate) || 0),
    0
  );
  const grandTotal = Math.max(0, subtotal - numericDiscount);

  // Helper: Numbers to Words (Indian Numbering Format)
  function numberToWordsINR(num: number): string {
    if (num === 0) return 'Zero Rupees Only';
    const a = [
      '',
      'One',
      'Two',
      'Three',
      'Four',
      'Five',
      'Six',
      'Seven',
      'Eight',
      'Nine',
      'Ten',
      'Eleven',
      'Twelve',
      'Thirteen',
      'Fourteen',
      'Fifteen',
      'Sixteen',
      'Seventeen',
      'Eighteen',
      'Nineteen',
    ];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    function inWords(n: number): string {
      let str = '';
      if (n > 99) {
        str += a[Math.floor(n / 100)] + ' Hundred ';
        n %= 100;
      }
      if (n > 19) {
        str += b[Math.floor(n / 10)] + ' ' + a[n % 10];
      } else {
        str += a[n];
      }
      return str.trim();
    }

    let n = Math.floor(num);
    const crore = Math.floor(n / 10000000);
    n %= 10000000;
    const lakh = Math.floor(n / 100000);
    n %= 100000;
    const thousand = Math.floor(n / 1000);
    n %= 1000;
    const remainder = n;

    let res = '';
    if (crore > 0) res += inWords(crore) + ' Crore ';
    if (lakh > 0) res += inWords(lakh) + ' Lakh ';
    if (thousand > 0) res += inWords(thousand) + ' Thousand ';
    if (remainder > 0) res += inWords(remainder);

    return res.trim() + ' Rupees Only';
  }

  // Item Management
  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: 'New Product Item',
        qty: 1,
        rate: 100,
      },
    ]);
  };

  const handleUpdateItem = (id: string, field: keyof CashMemoItem, value: any) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Clean white-page vector PDF fallback if canvas export fails on any device
  const downloadCleanWhiteVectorPdf = () => {
    const isThermal = layoutMode === 'thermal';
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: isThermal ? [80, 200] : 'a4',
      compress: true,
    });
    const pageW = isThermal ? 80 : 210;
    const margin = isThermal ? 5 : 14;
    const usableW = pageW - margin * 2;
    let y = isThermal ? 8 : 16;

    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, 0, pageW, isThermal ? 200 : 297, 'F');

    pdf.setTextColor(15, 23, 42);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isThermal ? 11 : 16);
    pdf.text((shopName || 'CASH MEMO / BILL').toUpperCase(), pageW / 2, y, { align: 'center' });
    y += isThermal ? 4.5 : 6;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isThermal ? 7.5 : 9.5);
    pdf.setTextColor(71, 85, 105);
    if (shopTagline) {
      pdf.text(shopTagline, pageW / 2, y, { align: 'center' });
      y += 4;
    }
    if (shopAddress) {
      const addrLines = pdf.splitTextToSize(shopAddress, usableW);
      pdf.text(addrLines, pageW / 2, y, { align: 'center' });
      y += addrLines.length * 4;
    }
    pdf.setTextColor(15, 23, 42);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Ph: ${shopPhone}`, pageW / 2, y, { align: 'center' });
    y += 5;

    pdf.setDrawColor(30, 41, 59);
    pdf.setLineWidth(0.5);
    pdf.line(margin, y, pageW - margin, y);
    y += 5;

    pdf.setFontSize(isThermal ? 7.5 : 9.5);
    pdf.text(`Bill No: ${receiptNo}`, margin, y);
    pdf.text(`Date: ${formatDateDDMMYYYY(receiptDate)}`, pageW - margin, y, { align: 'right' });
    y += 4.5;
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Customer: ${customerName || 'Walk-in Cash Customer'}`, margin, y);
    pdf.text(`Mode: ${paymentMode}`, pageW - margin, y, { align: 'right' });
    y += 4.5;

    pdf.setDrawColor(148, 163, 184);
    pdf.line(margin, y, pageW - margin, y);
    y += 5;

    pdf.setFont('helvetica', 'bold');
    pdf.text('Item', margin, y);
    pdf.text('Qty', margin + usableW * 0.56, y, { align: 'center' });
    pdf.text('Rate', margin + usableW * 0.76, y, { align: 'right' });
    pdf.text('Total', pageW - margin, y, { align: 'right' });
    y += 3;
    pdf.line(margin, y, pageW - margin, y);
    y += 4.5;

    pdf.setFont('helvetica', 'normal');
    items.forEach((item) => {
      const q = Number(item.qty) || 0;
      const r = Number(item.rate) || 0;
      const lineName = (item.name || 'Item').slice(0, isThermal ? 22 : 42);
      pdf.text(lineName, margin, y);
      pdf.text(String(q), margin + usableW * 0.56, y, { align: 'center' });
      pdf.text(`Rs.${r}`, margin + usableW * 0.76, y, { align: 'right' });
      pdf.text(`Rs.${q * r}`, pageW - margin, y, { align: 'right' });
      y += 5;
    });

    y += 1;
    pdf.setDrawColor(30, 41, 59);
    pdf.line(margin, y, pageW - margin, y);
    y += 5;

    pdf.text('Subtotal:', margin, y);
    pdf.text(`Rs.${subtotal.toFixed(2)}`, pageW - margin, y, { align: 'right' });
    y += 4.5;

    if (numericDiscount > 0) {
      pdf.text('Discount:', margin, y);
      pdf.text(`-Rs.${numericDiscount.toFixed(2)}`, pageW - margin, y, { align: 'right' });
      y += 4.5;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isThermal ? 9.5 : 12);
    pdf.text('GRAND TOTAL:', margin, y);
    pdf.text(`Rs.${grandTotal.toFixed(2)}`, pageW - margin, y, { align: 'right' });
    y += 6;

    pdf.setFont('helvetica', 'italic');
    pdf.setFontSize(isThermal ? 7 : 8.5);
    const wordsLines = pdf.splitTextToSize(`In Words: ${numberToWordsINR(grandTotal)}`, usableW);
    pdf.text(wordsLines, margin, y);

    pdf.save(`cash-memo-${receiptNo || 'receipt'}.pdf`);
  };

  // Download PDF via Ultra-HD Lossless PDF Engine
  const handleDownloadPdf = async () => {
    if (!printAreaRef.current) return;
    setIsGeneratingPdf(true);

    try {
      const isThermal = layoutMode === 'thermal';
      await exportHighResolutionPdf({
        element: printAreaRef.current,
        fileName: `cash-memo-${receiptNo}.pdf`,
        backgroundColor: '#ffffff',
        targetWidthPx: isThermal ? 320 : 794,
        isThermal80mm: isThermal,
        fitSinglePageA4: !isThermal,
      });
    } catch {
      downloadCleanWhiteVectorPdf();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // WhatsApp Share Generator
  const handleShareWhatsApp = () => {
    let msg = `*CASH MEMO / BILL ESTIMATE*\n`;
    msg += `*${shopName}*\n`;
    msg += `Bill No: ${receiptNo} | Date: ${formatDateDDMMYYYY(receiptDate)}\n`;
    msg += `Customer: ${customerName}\n`;
    msg += `--------------------------------\n`;
    items.forEach((item, index) => {
      const q = Number(item.qty) || 0;
      const r = Number(item.rate) || 0;
      msg += `${index + 1}. ${item.name} (${q} x ₹${r}) = ₹${q * r}\n`;
    });
    msg += `--------------------------------\n`;
    msg += `Subtotal: ₹${subtotal}\n`;
    if (numericDiscount > 0) {
      msg += `Discount: -₹${numericDiscount}\n`;
    }
    msg += `*Net Grand Total: ₹${grandTotal}*\n`;
    msg += `(${numberToWordsINR(grandTotal)})\n`;
    msg += `Payment Mode: ${paymentMode}\n`;
    msg += `Thank you for your business!`;

    const encoded = encodeURIComponent(msg);
    const url = customerPhone
      ? `https://api.whatsapp.com/send?phone=${customerPhone.replace(/[^0-9]/g, '')}&text=${encoded}`
      : `https://api.whatsapp.com/send?text=${encoded}`;
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Tool Header Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-2xl print:!bg-white print:!border-0 print:!p-0 print:!shadow-none">
        <div className="no-print flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Receipt className="w-5 h-5" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Cash Memo &amp; Non-GST Receipt Maker
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Create instant retail cash memos, estimate slips, and 80mm thermal roll receipts with auto-calculating totals and WhatsApp sharing.
            </p>
          </div>

          {/* Layout Mode Switcher */}
          <div className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setLayoutMode('a4')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                layoutMode === 'a4'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Standard A4 Memo
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('thermal')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                layoutMode === 'thermal'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              80mm Thermal Receipt
            </button>
          </div>
        </div>

        {/* Top Ad Slot */}
        <div className="no-print">
          <AdSlot format="horizontal" slotId="memo-top-banner" />
        </div>

        {/* Main 2-Column Interface: Left Form Controls, Right Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 print:!block print:!mt-0">
          {/* Left Column: Form Details & Items */}
          <div className="no-print lg:col-span-6 space-y-4">
            {/* Shop Details */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Store className="w-4 h-4" /> Shop &amp; Business Information
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Shop / Business Name *
                </label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Tagline / Subtitle
                  </label>
                  <input
                    type="text"
                    value={shopTagline}
                    onChange={(e) => setShopTagline(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Contact Phone *
                  </label>
                  <input
                    type="text"
                    value={shopPhone}
                    onChange={(e) => setShopPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Full Shop Address
                </label>
                <input
                  type="text"
                  value={shopAddress}
                  onChange={(e) => setShopAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Receipt Meta & Customer */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                <User className="w-4 h-4" /> Customer &amp; Receipt Meta
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Receipt No.
                  </label>
                  <input
                    type="text"
                    value={receiptNo}
                    onChange={(e) => setReceiptNo(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Date (DD-MM-YYYY)
                  </label>
                  <DateInputDDMMYYYY
                    value={receiptDate}
                    onChange={setReceiptDate}
                    iconClassName="text-slate-400"
                    ariaLabel="Receipt Date in DD-MM-YYYY format"
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Payment Mode
                  </label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                  >
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI / GPay / PhonePe</option>
                    <option value="Card">Debit / Credit Card</option>
                    <option value="Net Banking">Net Banking</option>
                    <option value="Pending">Pending / Khata</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    placeholder="Customer Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Customer Mobile
                  </label>
                  <input
                    type="text"
                    placeholder="WhatsApp Mobile (+91)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                  />
                </div>
              </div>
            </div>

            {/* Dynamic Items Table Input */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Bill Line Items ({items.length})
                </span>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Item</span>
                </button>
              </div>

              <div className="space-y-2">
                {items.map((item, index) => {
                  const rowQty = Number(item.qty) || 0;
                  const rowRate = Number(item.rate) || 0;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap sm:flex-nowrap items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs"
                    >
                      <span className="font-mono text-slate-500 font-bold w-4 text-center">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        placeholder="Item Description"
                        value={item.name}
                        onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                        className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-medium"
                      />
                      <div className="flex items-center gap-1 w-16 sm:w-20">
                        <input
                          type="text"
                          inputMode="decimal"
                          placeholder="Qty"
                          value={item.qty}
                          onChange={(e) => {
                            const raw = e.target.value
                              .replace(/[^0-9.]/g, '')
                              .replace(/(\..*)\./g, '$1')
                              .replace(/^0+(?=\d)/, '');
                            handleUpdateItem(item.id, 'qty', raw);
                          }}
                          onBlur={() => {
                            const parsed = Number(item.qty);
                            handleUpdateItem(
                              item.id,
                              'qty',
                              !Number.isFinite(parsed) || parsed <= 0 ? 1 : parsed
                            );
                          }}
                          className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-center"
                        />
                      </div>
                      <div className="flex items-center gap-1 w-24">
                        <span className="text-slate-500">₹</span>
                        <input
                          type="text"
                          inputMode="decimal"
                          placeholder="0"
                          value={item.rate}
                          onFocus={() => {
                            if (item.rate === 0 || item.rate === '0') {
                              handleUpdateItem(item.id, 'rate', '');
                            }
                          }}
                          onChange={(e) => {
                            const raw = e.target.value
                              .replace(/[^0-9.]/g, '')
                              .replace(/(\..*)\./g, '$1')
                              .replace(/^0+(?=\d)/, '');
                            handleUpdateItem(item.id, 'rate', raw);
                          }}
                          onBlur={() => {
                            const parsed = Number(item.rate);
                            handleUpdateItem(
                              item.id,
                              'rate',
                              !Number.isFinite(parsed) || parsed < 0 ? 0 : parsed
                            );
                          }}
                          className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono"
                        />
                      </div>
                      <span className="w-20 text-right font-mono font-bold text-emerald-400">
                        ₹{rowQty * rowRate}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-1 rounded text-slate-500 hover:text-rose-400 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Discount Input */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400">Special Discount (₹):</span>
                <div className="flex items-center gap-1 w-28">
                  <span className="text-slate-500">₹</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={discountAmount}
                    onFocus={() => {
                      if (discountAmount === 0 || discountAmount === '0') {
                        setDiscountAmount('');
                      }
                    }}
                    onChange={(e) => {
                      const raw = e.target.value
                        .replace(/[^0-9.]/g, '')
                        .replace(/(\..*)\./g, '$1')
                        .replace(/^0+(?=\d)/, '');
                      setDiscountAmount(raw);
                    }}
                    onBlur={() => {
                      const parsed = Number(discountAmount);
                      setDiscountAmount(!Number.isFinite(parsed) || parsed < 0 ? 0 : parsed);
                    }}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white font-mono text-right"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Printable Preview (A4 or Thermal) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Live Document Preview Card */}
            <div
              ref={previewOuterRef}
              className="w-full flex justify-center overflow-hidden p-2.5 sm:p-4 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner print:!bg-white print:!border-0 print:!p-0 print:!shadow-none a4-preview-outer"
            >
              {layoutMode === 'a4' ? (
                <div
                  style={{
                    width: `${Math.round(794 * previewScale)}px`,
                    height: `${Math.round(sheetHeight * previewScale)}px`,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    className="a4-preview-scaler"
                    style={{
                      width: '794px',
                      minWidth: '794px',
                      transform: previewScale < 1 ? `scale(${previewScale})` : 'none',
                      transformOrigin: 'top left',
                    }}
                  >
                    <div
                      ref={printAreaRef}
                      className="a4-print-sheet"
                      style={{
                        width: '794px',
                        minWidth: '794px',
                        minHeight: '1123px',
                        padding: '44px 48px',
                        backgroundColor: '#ffffff',
                        color: '#0f172a',
                        border: '1px solid #cbd5e1',
                        boxSizing: 'border-box',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        {/* Header */}
                        <div
                          style={{
                            borderBottom: '2px solid #0f172a',
                            paddingBottom: '18px',
                            marginBottom: '18px',
                            textAlign: 'center',
                          }}
                        >
                          <h2
                            style={{
                              color: '#020617',
                              fontSize: '24px',
                              fontWeight: 800,
                              lineHeight: 1.25,
                              textTransform: 'uppercase',
                              margin: 0,
                              overflowWrap: 'anywhere',
                            }}
                          >
                            {shopName || 'CASH MEMO / BILL'}
                          </h2>
                          {shopTagline && (
                            <p
                              style={{
                                color: '#475569',
                                fontSize: '13px',
                                fontWeight: 500,
                                lineHeight: 1.4,
                                marginTop: '5px',
                                marginBottom: 0,
                              }}
                            >
                              {shopTagline}
                            </p>
                          )}
                          {shopAddress && (
                            <p
                              style={{
                                color: '#334155',
                                fontSize: '12.5px',
                                lineHeight: 1.45,
                                marginTop: '4px',
                                marginBottom: 0,
                              }}
                            >
                              {shopAddress}
                            </p>
                          )}
                          <p
                            className="font-mono"
                            style={{
                              color: '#0f172a',
                              fontSize: '13px',
                              fontWeight: 700,
                              lineHeight: 1.4,
                              marginTop: '6px',
                              marginBottom: 0,
                            }}
                          >
                            Ph: {shopPhone}
                          </p>
                          <div
                            style={{
                              marginTop: '10px',
                              textAlign: 'center',
                              color: '#0f172a',
                              fontSize: '12px',
                              fontWeight: 800,
                              letterSpacing: '1px',
                              lineHeight: 1.3,
                              textTransform: 'uppercase',
                            }}
                          >
                            ESTIMATE / CASH MEMO
                          </div>
                        </div>

                        {/* Meta Details */}
                        <div
                          style={{
                            borderBottom: '1.5px dashed #94a3b8',
                            color: '#0f172a',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            gap: '16px',
                            paddingBottom: '14px',
                            marginBottom: '16px',
                            fontSize: '13px',
                            lineHeight: 1.65,
                          }}
                        >
                          <div style={{ flex: 1 }}>
                            <div>
                              <strong>Bill No:</strong> {receiptNo}
                            </div>
                            <div>
                              <strong>Customer:</strong> {customerName || 'Walk-in Cash Customer'}
                            </div>
                            {customerPhone && (
                              <div>
                                <strong>Mobile:</strong> {customerPhone}
                              </div>
                            )}
                          </div>
                          <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                            <div>
                              <strong>Date:</strong> {formatDateDDMMYYYY(receiptDate)}
                            </div>
                            <div>
                              <strong>Mode:</strong> {paymentMode}
                            </div>
                          </div>
                        </div>

                        {/* Items Table */}
                        <table
                          className="w-full text-left border-collapse table-fixed"
                          style={{ color: '#0f172a', marginBottom: '18px' }}
                        >
                          <colgroup>
                            <col style={{ width: '7%' }} />
                            <col style={{ width: '45%' }} />
                            <col style={{ width: '12%' }} />
                            <col style={{ width: '18%' }} />
                            <col style={{ width: '18%' }} />
                          </colgroup>
                          <thead>
                            <tr
                              style={{
                                backgroundColor: '#f1f5f9',
                                borderTop: '1.5px solid #0f172a',
                                borderBottom: '1.5px solid #0f172a',
                                fontSize: '12px',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                              }}
                            >
                              <th style={{ padding: '8px 6px 11px', textAlign: 'center', lineHeight: 1.2 }}>#</th>
                              <th style={{ padding: '8px 8px 11px', lineHeight: 1.2 }}>Item Description</th>
                              <th style={{ padding: '8px 6px 11px', textAlign: 'center', lineHeight: 1.2 }}>Qty</th>
                              <th style={{ padding: '8px 8px 11px', textAlign: 'right', lineHeight: 1.2 }}>Rate</th>
                              <th style={{ padding: '8px 8px 11px', textAlign: 'right', lineHeight: 1.2 }}>Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map((item, idx) => {
                              const rowQty = Number(item.qty) || 0;
                              const rowRate = Number(item.rate) || 0;
                              return (
                                <tr
                                  key={item.id || idx}
                                  style={{
                                    borderBottom: '1px solid #cbd5e1',
                                    fontSize: '13px',
                                    lineHeight: 1.45,
                                  }}
                                >
                                  <td
                                    style={{
                                      padding: '10px 6px',
                                      textAlign: 'center',
                                      color: '#475569',
                                    }}
                                  >
                                    {idx + 1}
                                  </td>
                                  <td
                                    style={{
                                      padding: '10px 8px',
                                      fontWeight: 600,
                                      overflowWrap: 'anywhere',
                                      wordBreak: 'break-word',
                                    }}
                                  >
                                    {item.name || '—'}
                                  </td>
                                  <td
                                    className="font-mono"
                                    style={{ padding: '10px 6px', textAlign: 'center' }}
                                  >
                                    {rowQty}
                                  </td>
                                  <td
                                    className="font-mono"
                                    style={{ padding: '10px 8px', textAlign: 'right' }}
                                  >
                                    ₹{rowRate}
                                  </td>
                                  <td
                                    className="font-mono"
                                    style={{
                                      padding: '10px 8px',
                                      textAlign: 'right',
                                      fontWeight: 700,
                                    }}
                                  >
                                    ₹{rowQty * rowRate}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>

                        {/* Totals Section */}
                        <div
                          style={{
                            borderTop: '2px solid #0f172a',
                            paddingTop: '14px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                            fontSize: '14px',
                          }}
                        >
                          <div
                            style={{
                              color: '#334155',
                              display: 'flex',
                              justifyContent: 'space-between',
                            }}
                          >
                            <span>Subtotal:</span>
                            <span className="font-mono" style={{ fontWeight: 700 }}>
                              ₹{subtotal.toFixed(2)}
                            </span>
                          </div>
                          {numericDiscount > 0 && (
                            <div
                              style={{
                                color: '#047857',
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontWeight: 600,
                              }}
                            >
                              <span>Discount Deduction:</span>
                              <span className="font-mono">-₹{numericDiscount.toFixed(2)}</span>
                            </div>
                          )}
                          <div
                            style={{
                              color: '#020617',
                              borderTop: '1.5px dashed #94a3b8',
                              paddingTop: '10px',
                              marginTop: '4px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '18px',
                              fontWeight: 900,
                            }}
                          >
                            <span>GRAND TOTAL:</span>
                            <span className="font-mono">₹{grandTotal.toFixed(2)}</span>
                          </div>
                        </div>

                        {/* Amount in Words */}
                        <div
                          style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #cbd5e1',
                            color: '#334155',
                            marginTop: '16px',
                            padding: '8px 14px 12px',
                            borderRadius: '6px',
                            fontSize: '12.5px',
                            fontStyle: 'italic',
                            lineHeight: 1.35,
                          }}
                        >
                          <strong>In Words:</strong> {numberToWordsINR(grandTotal)}
                        </div>
                      </div>

                      {/* Footer Signature Anchored at Bottom of A4 */}
                      <div
                        style={{
                          borderTop: '1px solid #cbd5e1',
                          color: '#64748b',
                          marginTop: '36px',
                          paddingTop: '24px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-end',
                          fontSize: '12px',
                        }}
                      >
                        <div>
                          <div>Goods once sold cannot be returned.</div>
                          <div style={{ marginTop: '3px', color: '#475569', fontWeight: 600 }}>
                            Thank you for your business!
                          </div>
                        </div>
                        <div
                          style={{
                            color: '#0f172a',
                            textAlign: 'center',
                            fontWeight: 700,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <div
                            style={{
                              height: '38px',
                              borderBottom: '1px solid #94a3b8',
                              width: '160px',
                              marginBottom: '6px',
                            }}
                          />
                          Authorized Signatory
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  ref={printAreaRef}
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#0f172a',
                    borderColor: '#cbd5e1',
                    width: '100%',
                    maxWidth: '320px',
                    padding: '18px',
                    boxSizing: 'border-box',
                  }}
                  className="shadow-2xl a4-print-sheet font-mono text-[11px] border"
                >
                  {/* Header */}
                  <div
                    style={{ borderBottom: '2px solid #1e293b', paddingBottom: '12px', marginBottom: '10px' }}
                    className="text-center"
                  >
                    <h2
                      style={{ color: '#020617', lineHeight: 1.25 }}
                      className="font-black text-sm uppercase"
                    >
                      {shopName || 'CASH MEMO / BILL'}
                    </h2>
                    {shopTagline && (
                      <p style={{ color: '#475569', marginTop: '3px' }} className="text-[10px] font-medium">
                        {shopTagline}
                      </p>
                    )}
                    <p style={{ color: '#334155', marginTop: '3px', overflowWrap: 'anywhere' }} className="text-[10px] break-words">
                      {shopAddress}
                    </p>
                    <p style={{ color: '#0f172a', marginTop: '4px' }} className="text-[10px] font-bold font-mono">
                      Ph: {shopPhone}
                    </p>
                    <div
                      style={{
                        marginTop: '6px',
                        textAlign: 'center',
                        color: '#0f172a',
                        fontSize: '10px',
                        fontWeight: 800,
                        letterSpacing: '0.8px',
                        lineHeight: 1.3,
                        textTransform: 'uppercase',
                      }}
                    >
                      ESTIMATE / CASH MEMO
                    </div>
                  </div>

                  {/* Meta details */}
                  <div
                    style={{ borderBottom: '1px dashed #94a3b8', color: '#0f172a' }}
                    className="flex justify-between gap-2 pb-2 mb-2 text-[10px]"
                  >
                    <div>
                      <div>
                        <strong>Bill No:</strong> {receiptNo}
                      </div>
                      <div>
                        <strong>Customer:</strong> {customerName || 'Walk-in Cash Customer'}
                      </div>
                    </div>
                    <div className="text-right whitespace-nowrap">
                      <div>
                        <strong>Date:</strong> {formatDateDDMMYYYY(receiptDate)}
                      </div>
                      <div>
                        <strong>Mode:</strong> {paymentMode}
                      </div>
                    </div>
                  </div>

                  {/* Items Table */}
                  <table className="w-full text-left my-2 border-collapse table-fixed" style={{ color: '#0f172a' }}>
                    <colgroup>
                      <col style={{ width: '44%' }} />
                      <col style={{ width: '14%' }} />
                      <col style={{ width: '20%' }} />
                      <col style={{ width: '22%' }} />
                    </colgroup>
                    <thead>
                      <tr
                        style={{ borderBottom: '1px solid #1e293b' }}
                        className="text-[10px] font-bold uppercase"
                      >
                        <th className="py-1">Item</th>
                        <th className="text-center py-1">Qty</th>
                        <th className="text-right py-1">Rate</th>
                        <th className="text-right py-1">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, idx) => {
                        const rowQty = Number(item.qty) || 0;
                        const rowRate = Number(item.rate) || 0;
                        return (
                          <tr
                            key={item.id || idx}
                            style={{ borderBottom: '1px solid #e2e8f0' }}
                            className="text-[10px]"
                          >
                            <td className="py-1.5 pr-1 font-medium break-words">{item.name || '—'}</td>
                            <td className="text-center py-1.5">{rowQty}</td>
                            <td className="text-right py-1.5 font-mono">₹{rowRate}</td>
                            <td className="text-right py-1.5 font-mono font-bold">
                              ₹{rowQty * rowRate}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {/* Totals Section */}
                  <div style={{ borderTop: '2px solid #1e293b' }} className="pt-2 space-y-1 text-[11px]">
                    <div style={{ color: '#334155' }} className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-mono font-bold">₹{subtotal.toFixed(2)}</span>
                    </div>
                    {numericDiscount > 0 && (
                      <div style={{ color: '#047857' }} className="flex justify-between font-semibold">
                        <span>Discount Deduction:</span>
                        <span className="font-mono">-₹{numericDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div
                      style={{ color: '#020617', borderTop: '1px dashed #94a3b8' }}
                      className="flex justify-between text-xs font-black pt-1"
                    >
                      <span>GRAND TOTAL:</span>
                      <span className="font-mono">₹{grandTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Amount in Words */}
                  <div
                    style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      color: '#334155',
                    }}
                    className="mt-2 p-2 rounded text-[9.5px] italic"
                  >
                    <strong>In Words:</strong> {numberToWordsINR(grandTotal)}
                  </div>

                  {/* Footer Signature */}
                  <div
                    style={{ borderTop: '1px solid #cbd5e1', color: '#64748b' }}
                    className="mt-4 pt-3 flex justify-between items-end text-[9px]"
                  >
                    <span>Goods once sold cannot be returned</span>
                    <div style={{ color: '#1e293b' }} className="text-center font-bold whitespace-nowrap">
                      <div className="h-6" />
                      Authorized Signatory
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions Bar */}
            <div className="no-print w-full mt-4 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isGeneratingPdf}
                  onClick={handleDownloadPdf}
                  className="py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isGeneratingPdf ? 'Generating PDF...' : 'Download Clean PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/20 active:scale-95 transition-all cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Direct Print</span>
                </button>
              </div>

              <WhatsAppShareButton fullWidth label="Share Tool on WhatsApp" />
            </div>
          </div>
        </div>
      </div>

      {/* Rich SEO Landing Section Below Tool */}
      <SeoSection data={SEO_DATA} onNavigate={onNavigate} />
    </div>
  );
}
