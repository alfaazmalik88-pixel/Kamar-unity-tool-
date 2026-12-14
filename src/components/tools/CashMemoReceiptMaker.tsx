import React, { useState, useRef, useEffect, useCallback } from 'react';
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
  qty: number;
  rate: number;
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

  // Receipt Meta
  const [receiptNo, setReceiptNo] = useState<string>(() => {
    return localStorage.getItem('smart_hub_memo_no') || 'CM-2026-1042';
  });
  const [receiptDate, setReceiptDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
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
  const [discountAmount, setDiscountAmount] = useState<number>(() => {
    return Number(localStorage.getItem('smart_hub_memo_discount')) || 50;
  });

  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const printAreaRef = useRef<HTMLDivElement | null>(null);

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
  const subtotal = items.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const grandTotal = Math.max(0, subtotal - discountAmount);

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
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // WhatsApp Share Generator
  const handleShareWhatsApp = () => {
    let msg = `*CASH MEMO / BILL ESTIMATE*\n`;
    msg += `*${shopName}*\n`;
    msg += `Bill No: ${receiptNo} | Date: ${receiptDate}\n`;
    msg += `Customer: ${customerName}\n`;
    msg += `--------------------------------\n`;
    items.forEach((item, index) => {
      msg += `${index + 1}. ${item.name} (${item.qty} x ₹${item.rate}) = ₹${item.qty * item.rate}\n`;
    });
    msg += `--------------------------------\n`;
    msg += `Subtotal: ₹${subtotal}\n`;
    if (discountAmount > 0) {
      msg += `Discount: -₹${discountAmount}\n`;
    }
    msg += `*Net Grand Total: ₹${grandTotal}*\n`;
    msg += `(${numberToWordsINR(grandTotal)})\n`;
    msg += `Payment Mode: ${paymentMode}\n`;
    msg += `Thank you for your business!`;

    const encoded = encodeURIComponent(msg);
    const url = customerPhone
      ? `https://api.whatsapp.com/send?phone=${customerPhone.replace(/[^0-9]/g, '')}&text=${encoded}`
      : `https://api.whatsapp.com/send?text=${encoded}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-8">
      {/* Tool Header Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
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
        <AdSlot format="horizontal" slotId="memo-top-banner" />

        {/* Main 2-Column Interface: Left Form Controls, Right Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          {/* Left Column: Form Details & Items */}
          <div className="lg:col-span-6 space-y-4">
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
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Date</label>
                  <input
                    type="date"
                    value={receiptDate}
                    onChange={(e) => setReceiptDate(e.target.value)}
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
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs"
                  >
                    <span className="font-mono text-slate-500 font-bold w-4 text-center">
                      {index + 1}
                    </span>
                    <input
                      type="text"
                      placeholder="Item Description"
                      value={item.name}
                      onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                      className="flex-1 px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-medium"
                    />
                    <div className="flex items-center gap-1 w-20">
                      <input
                        type="number"
                        min={1}
                        value={item.qty}
                        onChange={(e) => handleUpdateItem(item.id, 'qty', Math.max(1, Number(e.target.value)))}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-center"
                      />
                    </div>
                    <div className="flex items-center gap-1 w-24">
                      <span className="text-slate-500">₹</span>
                      <input
                        type="number"
                        min={0}
                        value={item.rate}
                        onChange={(e) => handleUpdateItem(item.id, 'rate', Number(e.target.value))}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono"
                      />
                    </div>
                    <span className="w-20 text-right font-mono font-bold text-emerald-400">
                      ₹{item.qty * item.rate}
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
                ))}
              </div>

              {/* Discount Input */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400">Special Discount (₹):</span>
                <div className="flex items-center gap-1 w-28">
                  <span className="text-slate-500">₹</span>
                  <input
                    type="number"
                    min={0}
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white font-mono text-right"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Printable Preview (A4 or Thermal) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Live Document Preview Card */}
            <div className="w-full flex justify-center overflow-x-auto p-2.5 sm:p-4 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner">
              <div
                ref={printAreaRef}
                className={`bg-white text-slate-900 shadow-2xl transition-all a4-print-sheet ${
                  layoutMode === 'thermal'
                    ? 'w-full max-w-[320px] p-4 sm:p-5 font-mono text-[11px] border border-slate-300'
                    : 'w-full max-w-[480px] p-4 sm:p-6 text-xs border border-slate-300 rounded-lg'
                }`}
              >
                {/* Header */}
                <div className="text-center pb-3 border-b-2 border-slate-800 mb-3">
                  <h2 className="font-black text-base uppercase tracking-tight text-slate-950">
                    {shopName || 'CASH MEMO / BILL'}
                  </h2>
                  {shopTagline && <p className="text-[10px] text-slate-600 font-medium">{shopTagline}</p>}
                  <p className="text-[10px] text-slate-700 mt-0.5">{shopAddress}</p>
                  <p className="text-[10px] text-slate-900 font-bold font-mono">Ph: {shopPhone}</p>
                  <div className="inline-block mt-1 px-2 py-0.5 bg-slate-900 text-white text-[9px] font-bold tracking-widest uppercase">
                    ESTIMATE / CASH MEMO
                  </div>
                </div>

                {/* Meta details */}
                <div className="flex justify-between border-b border-dashed border-slate-400 pb-2 mb-2 text-[10px]">
                  <div>
                    <div>
                      <strong>Bill No:</strong> {receiptNo}
                    </div>
                    <div>
                      <strong>Customer:</strong> {customerName || 'Walk-in Cash Customer'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div>
                      <strong>Date:</strong> {receiptDate}
                    </div>
                    <div>
                      <strong>Mode:</strong> {paymentMode}
                    </div>
                  </div>
                </div>

                {/* Items Table */}
                <table className="w-full text-left my-2 border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-[10px] font-bold uppercase">
                      <th className="py-1">Item</th>
                      <th className="text-center py-1">Qty</th>
                      <th className="text-right py-1">Rate</th>
                      <th className="text-right py-1">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {items.map((item, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="py-1.5 pr-1 font-medium">{item.name}</td>
                        <td className="text-center py-1.5">{item.qty}</td>
                        <td className="text-right py-1.5 font-mono">₹{item.rate}</td>
                        <td className="text-right py-1.5 font-mono font-bold">
                          ₹{item.qty * item.rate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Totals Section */}
                <div className="border-t-2 border-slate-800 pt-2 space-y-1 text-[11px]">
                  <div className="flex justify-between text-slate-700">
                    <span>Subtotal:</span>
                    <span className="font-mono font-bold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Discount Deduction:</span>
                      <span className="font-mono">-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-slate-950 border-t border-dashed border-slate-400 pt-1">
                    <span>GRAND TOTAL:</span>
                    <span className="font-mono">₹{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Amount in Words */}
                <div className="mt-2 p-2 bg-slate-50 border border-slate-200 rounded text-[9.5px] italic text-slate-700">
                  <strong>In Words:</strong> {numberToWordsINR(grandTotal)}
                </div>

                {/* Footer Signature */}
                <div className="mt-4 pt-3 border-t border-slate-300 flex justify-between items-end text-[9px] text-slate-500">
                  <span>Goods once sold cannot be returned</span>
                  <div className="text-center font-bold text-slate-800">
                    <div className="h-6" />
                    Authorized Signatory
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="w-full mt-4 space-y-2">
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

                <button
                  type="button"
                  onClick={() => onOpenRazorpay && onOpenRazorpay(19, 'Custom Logo Letterhead Bill Template')}
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Custom Watermark-Free Template (₹19)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rich SEO Landing Section Below Tool */}
      <SeoSection data={SEO_DATA} onNavigate={onNavigate} />
    </div>
  );
}
