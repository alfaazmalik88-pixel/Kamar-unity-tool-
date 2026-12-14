import React, { useState, useEffect, useMemo } from 'react';
import type { InvoiceData, InvoiceItem } from '../types/invoice';
import { INDIAN_STATES, extractStateCodeFromGSTIN } from '../data/indianStates';
import { formatINR, numberToIndianWords, round2 } from '../utils/gstCalculations';
import {
  FileText,
  Plus,
  Trash2,
  Printer,
  Download,
  RotateCcw,
  Sparkles,
  Building2,
  User,
  CreditCard,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Eye,
  Edit3,
  Smartphone,
  ChevronRight,
} from 'lucide-react';

const SAMPLE_INVOICE: InvoiceData = {
  invoiceNumber: 'INV-2026-089',
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
  placeOfSupply: 'Maharashtra (27)',
  paymentMode: 'Credit (15 Days / 15 Din Udhar)',
  seller: {
    businessName: 'Shree Krishna Enterprises',
    gstin: '27AABCU9603R1ZM',
    pan: 'AABCU9603R',
    address: 'Plot No. 42, MIDC Industrial Area, Andheri East',
    cityStatePincode: 'Mumbai, Maharashtra - 400093',
    state: 'Maharashtra',
    stateCode: '27',
    phone: '+91 98201 12345',
    email: 'billing@shreekrishna.in',
  },
  buyer: {
    customerName: 'Rameshwar General Store & Traders',
    gstin: '27AAACR1234A1Z1',
    address: 'Shop No. 14, Main Market Road, Near Clock Tower',
    cityStatePincode: 'Pune, Maharashtra - 411001',
    state: 'Maharashtra',
    stateCode: '27',
    phone: '+91 98900 54321',
  },
  items: [
    {
      id: '1',
      name: 'Wireless Barcode Scanner Handheld USB 2.4G',
      hsn: '8471',
      qty: 2,
      unit: 'Pcs',
      price: 2400,
      discountPercent: 5,
      gstRate: 18,
    },
    {
      id: '2',
      name: 'Thermal Receipt Paper Roll 80mm (Pack of 10)',
      hsn: '4811',
      qty: 4,
      unit: 'Box',
      price: 650,
      discountPercent: 0,
      gstRate: 12,
    },
    {
      id: '3',
      name: 'Heavy-Duty Electronic Cash Drawer 24V',
      hsn: '8473',
      qty: 1,
      unit: 'Nos',
      price: 4200,
      discountPercent: 10,
      gstRate: 18,
    },
  ],
  bank: {
    bankName: 'State Bank of India (SBI)',
    accountNo: '309812345678',
    ifsc: 'SBIN0001234',
    branch: 'Andheri East Commercial Branch',
    upiId: 'shreekrishna@sbi',
  },
  notes: 'Payment to be made via Bank Transfer or UPI before due date. Thanks for your business!',
  terms: '1. Goods once sold will not be accepted back.\n2. Interest @ 18% p.a. will be levied on overdue bills beyond credit period.\n3. Subject to local state jurisdiction.',
};

const UNITS = ['Pcs', 'Nos', 'Box', 'Kg', 'Grams', 'Mtr', 'Litre', 'Set', 'Hours', 'Pack'];
const GST_SLABS = [0, 3, 5, 12, 18, 28];
const CREDIT_OPTIONS = [
  'Cash / Nagad (Instant Paid)',
  'UPI / Online (Paid)',
  'Bank Transfer / NEFT / RTGS',
  'Credit (7 Days / 7 Din Udhar)',
  'Credit (15 Days / 15 Din Udhar)',
  'Credit (30 Days / 30 Din Udhar)',
  'Credit (45 Days / 45 Din Udhar)',
  'Custom Credit Period',
];

export const GSTInvoiceGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');
  const [invoice, setInvoice] = useState<InvoiceData>(() => {
    try {
      const saved = localStorage.getItem('gstcalc_user_invoice');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return SAMPLE_INVOICE;
  });

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gstcalc_user_invoice', JSON.stringify(invoice));
    } catch {
      // ignore
    }
  }, [invoice]);

  // Determine whether it's Intra-State or Inter-State based on GSTIN/state
  const isInterState = useMemo(() => {
    const sellerCode = invoice.seller.stateCode || extractStateCodeFromGSTIN(invoice.seller.gstin);
    const buyerCode = invoice.buyer.stateCode || extractStateCodeFromGSTIN(invoice.buyer.gstin);
    if (!sellerCode || !buyerCode) return false;
    return sellerCode !== buyerCode;
  }, [invoice.seller.stateCode, invoice.seller.gstin, invoice.buyer.stateCode, invoice.buyer.gstin]);

  // Compute Item-wise calculations
  const itemCalculations = useMemo(() => {
    return invoice.items.map(item => {
      const gross = (item.qty || 0) * (item.price || 0);
      const discountAmount = gross * ((item.discountPercent || 0) / 100);
      const taxable = Math.max(0, gross - discountAmount);
      const taxRate = item.gstRate || 0;
      const totalTax = (taxable * taxRate) / 100;

      let cgst = 0;
      let sgst = 0;
      let igst = 0;

      if (isInterState) {
        igst = totalTax;
      } else {
        cgst = totalTax / 2;
        sgst = totalTax / 2;
      }

      return {
        gross: round2(gross),
        discountAmount: round2(discountAmount),
        taxable: round2(taxable),
        cgst: round2(cgst),
        sgst: round2(sgst),
        igst: round2(igst),
        totalTax: round2(totalTax),
        lineTotal: round2(taxable + totalTax),
      };
    });
  }, [invoice.items, isInterState]);

  // Total invoice summary calculations
  const totals = useMemo(() => {
    let totalTaxable = 0;
    let totalCGST = 0;
    let totalSGST = 0;
    let totalIGST = 0;

    itemCalculations.forEach(calc => {
      totalTaxable += calc.taxable;
      totalCGST += calc.cgst;
      totalSGST += calc.sgst;
      totalIGST += calc.igst;
    });

    const totalGST = totalCGST + totalSGST + totalIGST;
    const rawGrandTotal = totalTaxable + totalGST;
    const roundedGrandTotal = Math.round(rawGrandTotal);
    const roundOff = round2(roundedGrandTotal - rawGrandTotal);

    return {
      totalTaxable: round2(totalTaxable),
      totalCGST: round2(totalCGST),
      totalSGST: round2(totalSGST),
      totalIGST: round2(totalIGST),
      totalGST: round2(totalGST),
      roundOff,
      grandTotal: roundedGrandTotal,
      words: numberToIndianWords(roundedGrandTotal),
    };
  }, [itemCalculations]);

  // Item list handlers
  const handleAddItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      name: '',
      hsn: '',
      qty: 1,
      unit: 'Pcs',
      price: 0,
      discountPercent: 0,
      gstRate: 18,
    };
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  const handleUpdateItem = (id: string, field: keyof InvoiceItem, val: any) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item => (item.id === id ? { ...item, [field]: val } : item)),
    }));
  };

  const handleDeleteItem = (id: string) => {
    if (invoice.items.length <= 1) {
      alert('Invoice me kam se kam 1 item hona zaroori hai.');
      return;
    }
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }));
  };

  // Handle seller GSTIN changes (Auto extract state code)
  const handleSellerGSTINChange = (gstinVal: string) => {
    const clean = gstinVal.toUpperCase().trim();
    const stateCode = extractStateCodeFromGSTIN(clean);
    const matchedState = INDIAN_STATES.find(s => s.code === stateCode);

    setInvoice(prev => ({
      ...prev,
      seller: {
        ...prev.seller,
        gstin: clean,
        stateCode: stateCode || prev.seller.stateCode,
        state: matchedState ? matchedState.name : prev.seller.state,
      },
    }));
  };

  // Handle buyer GSTIN changes (Auto extract state code)
  const handleBuyerGSTINChange = (gstinVal: string) => {
    const clean = gstinVal.toUpperCase().trim();
    const stateCode = extractStateCodeFromGSTIN(clean);
    const matchedState = INDIAN_STATES.find(s => s.code === stateCode);

    setInvoice(prev => ({
      ...prev,
      buyer: {
        ...prev.buyer,
        gstin: clean,
        stateCode: stateCode || prev.buyer.stateCode,
        state: matchedState ? matchedState.name : prev.buyer.state,
      },
      placeOfSupply: matchedState ? `${matchedState.name} (${matchedState.code})` : prev.placeOfSupply,
    }));
  };

  // Print/Download PDF handler
  const handlePrint = () => {
    window.print();
  };

  const handleResetToSample = () => {
    if (confirm('Kya aap sample demo bill load karna chahte hain?')) {
      setInvoice(SAMPLE_INVOICE);
    }
  };

  const handleClearAll = () => {
    if (confirm('Kya aap naya khali bill banana chahte hain?')) {
      setInvoice({
        ...SAMPLE_INVOICE,
        invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        invoiceDate: new Date().toISOString().split('T')[0],
        dueDate: new Date().toISOString().split('T')[0],
        buyer: {
          customerName: '',
          gstin: '',
          address: '',
          cityStatePincode: '',
          state: 'Maharashtra',
          stateCode: '27',
          phone: '',
        },
        items: [
          {
            id: '1',
            name: '',
            hsn: '',
            qty: 1,
            unit: 'Pcs',
            price: 0,
            discountPercent: 0,
            gstRate: 18,
          },
        ],
      });
    }
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6">
      {/* Top Banner / Action Header (Clean Mobile First) */}
      <div className="no-print bg-white rounded-2xl p-3.5 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                GST Tax Invoice Maker
              </span>
              <span className="text-[11px] text-slate-500">
                Rule 46 (GST INV-01)
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
              GST Bill Generator &amp; PDF Download
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Saman ka naam, GST no, aur credit terms daal kar 1-click A4 PDF bill banayein.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={handleResetToSample}
              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1 transition"
              title="Sample data bharein"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sample Bill</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-lg flex items-center gap-1.5 transition shadow-xs cursor-pointer active:scale-95"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Download PDF / Print</span>
            </button>
          </div>
        </div>

        {/* Form vs Preview Segment Control */}
        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className={`py-2 px-3 rounded-lg transition flex items-center justify-center gap-1.5 ${
              activeTab === 'form'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Bill Details Bharein (Form)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`py-2 px-3 rounded-lg transition flex items-center justify-center gap-1.5 ${
              activeTab === 'preview'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>A4 Bill Preview &amp; Print</span>
          </button>
        </div>
      </div>

      {/* FORM MODE: Manual Entry for Seller, Buyer, Credit Terms, & Items */}
      {activeTab === 'form' && (
        <div className="no-print space-y-4 sm:space-y-6">
          {/* Section 1: Invoice Meta & Credit / Payment Terms */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-3.5">
            <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800">
                1. Bill Number, Date &amp; Credit Terms (उधार की शर्तें)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Invoice No. (बिल नंबर) *
                </label>
                <input
                  type="text"
                  value={invoice.invoiceNumber}
                  onChange={e => setInvoice({ ...invoice, invoiceNumber: e.target.value })}
                  placeholder="e.g. INV-001"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Invoice Date (तारीख) *
                </label>
                <input
                  type="date"
                  value={invoice.invoiceDate}
                  onChange={e => setInvoice({ ...invoice, invoiceDate: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Payment / Credit Term (पेमेंट या उधार) *
                </label>
                <select
                  value={invoice.paymentMode}
                  onChange={e => {
                    const mode = e.target.value;
                    let days = 0;
                    if (mode.includes('7 Days')) days = 7;
                    else if (mode.includes('15 Days')) days = 15;
                    else if (mode.includes('30 Days')) days = 30;
                    else if (mode.includes('45 Days')) days = 45;

                    const newDueDate = new Date(Date.now() + days * 86400000)
                      .toISOString()
                      .split('T')[0];

                    setInvoice({
                      ...invoice,
                      paymentMode: mode,
                      dueDate: newDueDate,
                    });
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:bg-white focus:ring-2 focus:ring-emerald-500"
                >
                  {CREDIT_OPTIONS.map(opt => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Due Date (अंतिम भुगतान तारीख)
                </label>
                <input
                  type="date"
                  value={invoice.dueDate}
                  onChange={e => setInvoice({ ...invoice, dueDate: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Place of Supply Alert */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs bg-slate-50 p-2.5 sm:p-3 rounded-xl border border-slate-200 gap-1.5">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-slate-700">Tax Type:</span>
                {isInterState ? (
                  <span className="bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full text-[11px]">
                    Inter-State (IGST 100%) – Alag State
                  </span>
                ) : (
                  <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[11px]">
                    Intra-State (CGST 50% + SGST 50%) – Same State
                  </span>
                )}
              </div>
              <div className="text-slate-500 text-[11px] sm:text-xs">
                Place of Supply: <span className="font-bold text-slate-700">{invoice.placeOfSupply}</span>
              </div>
            </div>
          </div>

          {/* Section 2: Seller & Buyer Details (2 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Seller Info */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-emerald-800 font-bold text-xs sm:text-sm">
                <Building2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>2. Seller Details (आपकी दुकान / फर्म)</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Business / Shop Name (दुकान का नाम) *
                  </label>
                  <input
                    type="text"
                    value={invoice.seller.businessName}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        seller: { ...invoice.seller, businessName: e.target.value },
                      })
                    }
                    placeholder="e.g. Shree Ram Trading Co."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      GSTIN (15 Digit GST No.) *
                    </label>
                    <input
                      type="text"
                      maxLength={15}
                      value={invoice.seller.gstin}
                      onChange={e => handleSellerGSTINChange(e.target.value)}
                      placeholder="27AABCU9603R1ZM"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers uppercase text-slate-900 font-bold focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      State (राज्य)
                    </label>
                    <select
                      value={invoice.seller.stateCode}
                      onChange={e => {
                        const code = e.target.value;
                        const s = INDIAN_STATES.find(st => st.code === code);
                        setInvoice({
                          ...invoice,
                          seller: {
                            ...invoice.seller,
                            stateCode: code,
                            state: s ? s.name : invoice.seller.state,
                          },
                        });
                      }}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    >
                      {INDIAN_STATES.map(s => (
                        <option key={s.code} value={s.code}>
                          {s.code} - {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Address Line (दुकान का पता)
                  </label>
                  <input
                    type="text"
                    value={invoice.seller.address}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        seller: { ...invoice.seller, address: e.target.value },
                      })
                    }
                    placeholder="Shop No., Street, Area"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      City, State &amp; Pin (शहर व पिनकोड)
                    </label>
                    <input
                      type="text"
                      value={invoice.seller.cityStatePincode}
                      onChange={e =>
                        setInvoice({
                          ...invoice,
                          seller: { ...invoice.seller, cityStatePincode: e.target.value },
                        })
                      }
                      placeholder="Mumbai, MH - 400001"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Phone Number (फ़ोन नंबर)
                    </label>
                    <input
                      type="text"
                      value={invoice.seller.phone}
                      onChange={e =>
                        setInvoice({
                          ...invoice,
                          seller: { ...invoice.seller, phone: e.target.value },
                        })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Buyer Info */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-blue-800 font-bold text-xs sm:text-sm">
                <User className="w-4 h-4 text-blue-600 shrink-0" />
                <span>3. Buyer Details (ग्राहक / पार्टी)</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Customer / Party Name (ग्राहक का नाम) *
                  </label>
                  <input
                    type="text"
                    value={invoice.buyer.customerName}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        buyer: { ...invoice.buyer, customerName: e.target.value },
                      })
                    }
                    placeholder="e.g. Ramesh Bhai Patel / ABC Ltd."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Customer GSTIN (खाली छोड़ें अगर B2C है)
                    </label>
                    <input
                      type="text"
                      maxLength={15}
                      value={invoice.buyer.gstin}
                      onChange={e => handleBuyerGSTINChange(e.target.value)}
                      placeholder="Optional if consumer"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers uppercase text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Buyer State (ग्राहक का राज्य)
                    </label>
                    <select
                      value={invoice.buyer.stateCode}
                      onChange={e => {
                        const code = e.target.value;
                        const s = INDIAN_STATES.find(st => st.code === code);
                        setInvoice({
                          ...invoice,
                          buyer: {
                            ...invoice.buyer,
                            stateCode: code,
                            state: s ? s.name : invoice.buyer.state,
                          },
                          placeOfSupply: s ? `${s.name} (${s.code})` : invoice.placeOfSupply,
                        });
                      }}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                    >
                      {INDIAN_STATES.map(s => (
                        <option key={s.code} value={s.code}>
                          {s.code} - {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Customer Address (पता)
                  </label>
                  <input
                    type="text"
                    value={invoice.buyer.address}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        buyer: { ...invoice.buyer, address: e.target.value },
                      })
                    }
                    placeholder="Shop / House No., Landmark"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      City &amp; Area (शहर)
                    </label>
                    <input
                      type="text"
                      value={invoice.buyer.cityStatePincode}
                      onChange={e =>
                        setInvoice({
                          ...invoice,
                          buyer: { ...invoice.buyer, cityStatePincode: e.target.value },
                        })
                      }
                      placeholder="Pune, MH - 411001"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Phone Number (मोबाइल नंबर)
                    </label>
                    <input
                      type="text"
                      value={invoice.buyer.phone}
                      onChange={e =>
                        setInvoice({
                          ...invoice,
                          buyer: { ...invoice.buyer, phone: e.target.value },
                        })
                      }
                      placeholder="+91 98000 00000"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Manual Item Entry (MOBILE FRIENDLY CARD VIEW + DESKTOP TABLE) */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600 shrink-0" />
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800">
                  4. Saman Ka Naam &amp; Items (सामान की सूची)
                </h3>
              </div>
              <button
                type="button"
                onClick={handleAddItem}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-2 rounded-xl transition shadow-xs cursor-pointer active:scale-95 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Item</span>
              </button>
            </div>

            {/* --- MOBILE CARDS VIEW (Visible on small screens: phones) --- */}
            <div className="block md:hidden space-y-3">
              {invoice.items.map((item, index) => {
                const calc = itemCalculations[index];
                return (
                  <div
                    key={item.id}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2.5 shadow-xs"
                  >
                    {/* Item Header */}
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <span className="text-xs font-extrabold text-slate-800 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                        Item #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 p-1"
                        title="Delete this item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>

                    {/* Saman Ka Naam (Full Width on Mobile) */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Saman Ka Naam (Item Description) *
                      </label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={e => handleUpdateItem(item.id, 'name', e.target.value)}
                        placeholder="e.g. Saree, Mobile, Cement, Rice, Software"
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    {/* HSN & Unit */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          HSN/SAC Code
                        </label>
                        <input
                          type="text"
                          value={item.hsn}
                          onChange={e => handleUpdateItem(item.id, 'hsn', e.target.value)}
                          placeholder="e.g. 8471"
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono-numbers text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Unit (इकाई)
                        </label>
                        <select
                          value={item.unit}
                          onChange={e => handleUpdateItem(item.id, 'unit', e.target.value)}
                          className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900"
                        >
                          {UNITS.map(u => (
                            <option key={u} value={u}>
                              {u}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Qty & Rate */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Qty (मात्रा)
                        </label>
                        <input
                          type="number"
                          min="1"
                          step="any"
                          value={item.qty}
                          onChange={e =>
                            handleUpdateItem(item.id, 'qty', parseFloat(e.target.value) || 0)
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Rate (₹ प्रति यूनिट)
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={item.price}
                          onChange={e =>
                            handleUpdateItem(item.id, 'price', parseFloat(e.target.value) || 0)
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold font-mono-numbers text-slate-900"
                        />
                      </div>
                    </div>

                    {/* Discount & GST Rate */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Discount %
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={item.discountPercent}
                          onChange={e =>
                            handleUpdateItem(
                              item.id,
                              'discountPercent',
                              parseFloat(e.target.value) || 0
                            )
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          GST Rate (%)
                        </label>
                        <select
                          value={item.gstRate}
                          onChange={e =>
                            handleUpdateItem(item.id, 'gstRate', parseFloat(e.target.value) || 0)
                          }
                          className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-emerald-800"
                        >
                          {GST_SLABS.map(s => (
                            <option key={s} value={s}>
                              {s}% GST
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Card Calculated Total */}
                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                      <span className="text-slate-600">
                        Taxable: <strong className="text-slate-900">{formatINR(calc?.taxable || 0)}</strong>
                      </span>
                      <span className="font-extrabold text-emerald-800 font-mono-numbers">
                        Item Total: {formatINR(calc?.lineTotal || 0)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* --- DESKTOP TABLE VIEW (Visible on tablet & desktop) --- */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-2.5 px-2 w-8 text-center">#</th>
                    <th className="py-2.5 px-3 min-w-[200px]">Item Name (सामान का नाम) *</th>
                    <th className="py-2.5 px-2 w-24">HSN/SAC</th>
                    <th className="py-2.5 px-2 w-20 text-center">Qty</th>
                    <th className="py-2.5 px-2 w-20">Unit</th>
                    <th className="py-2.5 px-2 w-28 text-right">Rate (₹)</th>
                    <th className="py-2.5 px-2 w-16 text-center">Disc %</th>
                    <th className="py-2.5 px-2 w-20 text-center">GST %</th>
                    <th className="py-2.5 px-3 w-28 text-right">Taxable</th>
                    <th className="py-2.5 px-3 w-28 text-right">Total (₹)</th>
                    <th className="py-2.5 px-2 w-10 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoice.items.map((item, index) => {
                    const calc = itemCalculations[index];
                    return (
                      <tr key={item.id} className="hover:bg-slate-50/60 transition">
                        <td className="py-3 px-2 text-center text-slate-400 font-bold">
                          {index + 1}
                        </td>
                        <td className="py-3 px-2">
                          <input
                            type="text"
                            value={item.name}
                            onChange={e => handleUpdateItem(item.id, 'name', e.target.value)}
                            placeholder="e.g. Saree, Mobile, Cement, Rice, Software"
                            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md font-semibold text-slate-900 focus:bg-white focus:ring-1 focus:ring-emerald-500"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <input
                            type="text"
                            value={item.hsn}
                            onChange={e => handleUpdateItem(item.id, 'hsn', e.target.value)}
                            placeholder="HSN"
                            className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-md font-mono-numbers text-center text-slate-800 focus:bg-white"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <input
                            type="number"
                            min="1"
                            step="any"
                            value={item.qty}
                            onChange={e =>
                              handleUpdateItem(item.id, 'qty', parseFloat(e.target.value) || 0)
                            }
                            className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-md font-bold text-center text-slate-900 focus:bg-white"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <select
                            value={item.unit}
                            onChange={e => handleUpdateItem(item.id, 'unit', e.target.value)}
                            className="w-full px-1.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-slate-800 text-xs focus:bg-white"
                          >
                            {UNITS.map(u => (
                              <option key={u} value={u}>
                                {u}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-2">
                          <input
                            type="number"
                            min="0"
                            step="any"
                            value={item.price}
                            onChange={e =>
                              handleUpdateItem(item.id, 'price', parseFloat(e.target.value) || 0)
                            }
                            className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-md font-bold font-mono-numbers text-right text-slate-900 focus:bg-white"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={item.discountPercent}
                            onChange={e =>
                              handleUpdateItem(
                                item.id,
                                'discountPercent',
                                parseFloat(e.target.value) || 0
                              )
                            }
                            className="w-full px-1 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-center text-slate-800 focus:bg-white"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <select
                            value={item.gstRate}
                            onChange={e =>
                              handleUpdateItem(item.id, 'gstRate', parseFloat(e.target.value) || 0)
                            }
                            className="w-full px-1 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-center font-bold text-emerald-800 text-xs focus:bg-white"
                          >
                            {GST_SLABS.map(slab => (
                              <option key={slab} value={slab}>
                                {slab}%
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-3 text-right font-mono-numbers font-semibold text-slate-700 whitespace-nowrap">
                          {formatINR(calc?.taxable || 0)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-numbers font-bold text-emerald-800 whitespace-nowrap">
                          {formatINR(calc?.lineTotal || 0)}
                        </td>
                        <td className="py-3 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md hover:bg-rose-50 transition"
                            title="Item Delete Karein"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Quick Add and Summary Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleAddItem}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2.5 rounded-xl transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Aur Samaan Jodein (Add Row)</span>
              </button>

              <div className="bg-slate-900 text-white p-3.5 sm:p-4 rounded-xl text-xs space-y-1 w-full sm:w-80 sm:ml-auto">
                <div className="flex justify-between text-slate-300">
                  <span>Taxable Value:</span>
                  <span className="font-mono-numbers font-bold">{formatINR(totals.totalTaxable)}</span>
                </div>
                {isInterState ? (
                  <div className="flex justify-between text-slate-300">
                    <span>IGST Total:</span>
                    <span className="font-mono-numbers font-bold">{formatINR(totals.totalIGST)}</span>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between text-slate-300">
                      <span>CGST Total:</span>
                      <span className="font-mono-numbers font-bold">{formatINR(totals.totalCGST)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>SGST Total:</span>
                      <span className="font-mono-numbers font-bold">{formatINR(totals.totalSGST)}</span>
                    </div>
                  </>
                )}
                {totals.roundOff !== 0 && (
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>Round Off:</span>
                    <span className="font-mono-numbers">{formatINR(totals.roundOff)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm sm:text-base font-extrabold text-emerald-400 border-t border-slate-800 pt-1.5 mt-1.5">
                  <span>Grand Total:</span>
                  <span className="font-mono-numbers">{formatINR(totals.grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Bank Details, Terms & Conditions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-800 font-bold text-xs sm:text-sm">
                <CreditCard className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>5. Bank &amp; UPI Details (बैंक और UPI)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={invoice.bank.bankName}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        bank: { ...invoice.bank, bankName: e.target.value },
                      })
                    }
                    placeholder="e.g. State Bank of India"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Account No.</label>
                  <input
                    type="text"
                    value={invoice.bank.accountNo}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        bank: { ...invoice.bank, accountNo: e.target.value },
                      })
                    }
                    placeholder="e.g. 1234567890"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">IFSC Code</label>
                  <input
                    type="text"
                    value={invoice.bank.ifsc}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        bank: { ...invoice.bank, ifsc: e.target.value.toUpperCase() },
                      })
                    }
                    placeholder="e.g. SBIN0001234"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers uppercase text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">UPI ID (GPay / PhonePe / Paytm)</label>
                  <input
                    type="text"
                    value={invoice.bank.upiId}
                    onChange={e =>
                      setInvoice({
                        ...invoice,
                        bank: { ...invoice.bank, upiId: e.target.value },
                      })
                    }
                    placeholder="e.g. 9820112345@paytm"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-800 font-bold text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                <span>6. Terms &amp; Conditions (शर्तें व नियम)</span>
              </div>
              <textarea
                rows={3}
                value={invoice.terms}
                onChange={e => setInvoice({ ...invoice, terms: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
              />
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs text-rose-600 hover:text-rose-800 font-semibold underline p-1"
            >
              Sabhi Fields Clear Karein (Naya Blank Bill)
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('preview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition shadow-md active:scale-95 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Preview &amp; Download PDF Bill (A4)</span>
            </button>
          </div>
        </div>
      )}

      {/* A4 PRINTABLE INVOICE VIEW */}
      <div
        className={`${
          activeTab === 'preview' ? 'block' : 'hidden'
        } print:block mx-auto max-w-4xl`}
      >
        {/* Helper bar above preview */}
        <div className="no-print mb-3 flex flex-col sm:flex-row sm:items-center justify-between bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs text-emerald-950 gap-2.5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Yeh official GST Tax Invoice ka A4 print format hai. Phone me PDF save karne ke liye Download dabayein.
            </span>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('form')}
              className="flex-1 sm:flex-none px-3 py-2 bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 rounded-lg font-bold text-center"
            >
              Wapas Edit Karein
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex-1 sm:flex-none px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Save as PDF / Print</span>
            </button>
          </div>
        </div>

        {/* Swipe hint on mobile phone screen */}
        <div className="no-print sm:hidden text-[11px] text-slate-400 text-center mb-2 flex items-center justify-center gap-1">
          <Smartphone className="w-3 h-3 text-slate-400" />
          <span>Table ko horizontal scroll karke dekh sakte hain</span>
        </div>

        {/* The Printable A4 Sheet container (With smooth horizontal scrolling on mobile preview) */}
        <div className="overflow-x-auto pb-4">
          <div
            id="gst-printable-invoice"
            className="min-w-[650px] sm:min-w-0 bg-white p-4 sm:p-8 border border-slate-300 shadow-xl rounded-lg text-slate-900 text-xs sm:text-sm font-sans"
          >
            {/* Header Row: Title & Invoice Meta */}
            <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3 mb-3">
              <div>
                <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase bg-slate-900 text-white px-2 py-0.5 rounded">
                  TAX INVOICE (FORM GST INV-01)
                </span>
                <h1 className="text-lg sm:text-2xl font-black text-slate-900 mt-1 uppercase tracking-tight">
                  {invoice.seller.businessName || 'MY BUSINESS NAME'}
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-600 max-w-sm sm:max-w-md mt-0.5">
                  {invoice.seller.address}, {invoice.seller.cityStatePincode}
                </p>
                <div className="mt-1 text-[11px] sm:text-xs text-slate-800 space-x-2 sm:space-x-3">
                  <span>
                    <strong>GSTIN:</strong>{' '}
                    <span className="font-mono-numbers font-bold text-emerald-800">
                      {invoice.seller.gstin || 'N/A'}
                    </span>
                  </span>
                  <span>
                    <strong>State:</strong> {invoice.seller.state} ({invoice.seller.stateCode})
                  </span>
                  {invoice.seller.phone && <span><strong>Ph:</strong> {invoice.seller.phone}</span>}
                </div>
              </div>

              <div className="text-right shrink-0 bg-slate-50 p-2 sm:p-3 rounded-lg border border-slate-200 min-w-[160px] sm:min-w-[200px]">
                <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase">Invoice Details</div>
                <div className="text-xs sm:text-sm font-black text-slate-900 font-mono-numbers mt-0.5">
                  {invoice.invoiceNumber}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                  <strong>Date:</strong> {invoice.invoiceDate}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-600">
                  <strong>Due:</strong> {invoice.dueDate}
                </div>
                <div className="text-[10px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded mt-1 inline-block border border-emerald-200">
                  {invoice.paymentMode}
                </div>
              </div>
            </div>

            {/* Parties Grid: Billed To / Shipped To */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 border border-slate-300 rounded-lg p-2.5 sm:p-3.5 mb-3 bg-slate-50/50 text-xs">
              <div>
                <div className="font-extrabold uppercase tracking-wider text-slate-500 text-[9px] sm:text-[10px] mb-0.5">
                  Billed To (ग्राहक का विवरण)
                </div>
                <div className="font-bold text-xs sm:text-sm text-slate-900">
                  {invoice.buyer.customerName || 'Cash Customer'}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                  {invoice.buyer.address || 'Address not specified'}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600">{invoice.buyer.cityStatePincode}</p>
                <div className="mt-1 text-[11px] sm:text-xs">
                  <strong>GSTIN:</strong>{' '}
                  <span className="font-mono-numbers font-bold">
                    {invoice.buyer.gstin || 'Unregistered / Consumer'}
                  </span>
                </div>
                <div className="text-[11px] sm:text-xs">
                  <strong>State:</strong> {invoice.buyer.state} ({invoice.buyer.stateCode})
                </div>
                {invoice.buyer.phone && <div className="text-[11px] sm:text-xs"><strong>Phone:</strong> {invoice.buyer.phone}</div>}
              </div>

              <div className="border-l border-slate-200 pl-3 sm:pl-4">
                <div className="font-extrabold uppercase tracking-wider text-slate-500 text-[9px] sm:text-[10px] mb-0.5">
                  Tax &amp; Supply Details
                </div>
                <div className="text-[11px] sm:text-xs">
                  <strong>Place of Supply:</strong> {invoice.placeOfSupply}
                </div>
                <div className="text-[11px] sm:text-xs">
                  <strong>Classification:</strong>{' '}
                  <span className="font-bold text-slate-900">
                    {isInterState ? 'Inter-State (IGST 100%)' : 'Intra-State (CGST + SGST 50/50)'}
                  </span>
                </div>
                <div className="mt-1.5 text-[10px] text-slate-500 hidden sm:block">
                  Supply type: Standard B2B/B2C under Sec 7/8 of IGST Act.
                </div>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full text-left border-collapse border border-slate-300 text-[11px] sm:text-xs mb-3">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                  <th className="py-1.5 px-1.5 text-center border-r border-slate-300 w-6">#</th>
                  <th className="py-1.5 px-2 border-r border-slate-300">Item Description</th>
                  <th className="py-1.5 px-1.5 text-center border-r border-slate-300 w-14">HSN</th>
                  <th className="py-1.5 px-1.5 text-center border-r border-slate-300 w-12">Qty</th>
                  <th className="py-1.5 px-1.5 text-right border-r border-slate-300 w-16">Rate (₹)</th>
                  <th className="py-1.5 px-1 text-center border-r border-slate-300 w-10">Disc</th>
                  <th className="py-1.5 px-1.5 text-right border-r border-slate-300 w-20">Taxable</th>
                  <th className="py-1.5 px-1 text-center border-r border-slate-300 w-12">GST</th>
                  {isInterState ? (
                    <th className="py-1.5 px-1.5 text-right border-r border-slate-300 w-16">IGST</th>
                  ) : (
                    <>
                      <th className="py-1.5 px-1.5 text-right border-r border-slate-300 w-14">CGST</th>
                      <th className="py-1.5 px-1.5 text-right border-r border-slate-300 w-14">SGST</th>
                    </>
                  )}
                  <th className="py-1.5 px-2 text-right w-20">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {invoice.items.map((item, idx) => {
                  const calc = itemCalculations[idx];
                  return (
                    <tr key={item.id} className="border-b border-slate-200">
                      <td className="py-1.5 px-1.5 text-center border-r border-slate-200">{idx + 1}</td>
                      <td className="py-1.5 px-2 font-semibold text-slate-900 border-r border-slate-200">
                        {item.name || 'Item Name'}
                      </td>
                      <td className="py-1.5 px-1.5 text-center font-mono-numbers border-r border-slate-200">
                        {item.hsn || '-'}
                      </td>
                      <td className="py-1.5 px-1.5 text-center border-r border-slate-200 whitespace-nowrap">
                        {item.qty} {item.unit}
                      </td>
                      <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-200">
                        {formatINR(item.price, { showSymbol: false })}
                      </td>
                      <td className="py-1.5 px-1 text-center border-r border-slate-200">
                        {item.discountPercent ? `${item.discountPercent}%` : '-'}
                      </td>
                      <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-200">
                        {formatINR(calc?.taxable || 0, { showSymbol: false })}
                      </td>
                      <td className="py-1.5 px-1 text-center font-bold border-r border-slate-200">
                        {item.gstRate}%
                      </td>
                      {isInterState ? (
                        <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-200">
                          {formatINR(calc?.igst || 0, { showSymbol: false })}
                        </td>
                      ) : (
                        <>
                          <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-200">
                            {formatINR(calc?.cgst || 0, { showSymbol: false })}
                          </td>
                          <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-200">
                            {formatINR(calc?.sgst || 0, { showSymbol: false })}
                          </td>
                        </>
                      )}
                      <td className="py-1.5 px-2 text-right font-mono-numbers font-bold text-slate-900">
                        {formatINR(calc?.lineTotal || 0, { showSymbol: false })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              {/* Table Subtotals */}
              <tfoot>
                <tr className="bg-slate-50 font-bold border-t-2 border-slate-300">
                  <td colSpan={6} className="py-1.5 px-2 text-right uppercase border-r border-slate-300 text-[10px] sm:text-xs">
                    Subtotal:
                  </td>
                  <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-300">
                    {formatINR(totals.totalTaxable, { showSymbol: false })}
                  </td>
                  <td className="py-1.5 px-1 text-center border-r border-slate-300">-</td>
                  {isInterState ? (
                    <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-300">
                      {formatINR(totals.totalIGST, { showSymbol: false })}
                    </td>
                  ) : (
                    <>
                      <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-300">
                        {formatINR(totals.totalCGST, { showSymbol: false })}
                      </td>
                      <td className="py-1.5 px-1.5 text-right font-mono-numbers border-r border-slate-300">
                        {formatINR(totals.totalSGST, { showSymbol: false })}
                      </td>
                    </>
                  )}
                  <td className="py-1.5 px-2 text-right font-mono-numbers font-black text-slate-900">
                    {formatINR(totals.grandTotal, { showSymbol: false })}
                  </td>
                </tr>
              </tfoot>
            </table>

            {/* Amount in Words */}
            <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg mb-3 text-[11px] sm:text-xs">
              <span className="font-bold text-slate-700">Amount in Words: </span>
              <span className="font-bold text-emerald-900 italic capitalize">
                {totals.words}
              </span>
            </div>

            {/* Lower Grid: Bank Info, Terms, and Authorized Signatory */}
            <div className="grid grid-cols-2 gap-3 border border-slate-300 rounded-lg p-2.5 sm:p-3.5 mb-4 text-xs">
              {/* Left: Bank details & Terms */}
              <div className="space-y-1.5 text-[11px] sm:text-xs">
                <div>
                  <span className="font-bold uppercase text-[9px] sm:text-[10px] text-slate-500">
                    Bank Details for Payment
                  </span>
                  <div className="space-y-0.5 text-slate-700 mt-0.5">
                    <div><strong>Bank:</strong> {invoice.bank.bankName}</div>
                    <div><strong>A/c:</strong> {invoice.bank.accountNo}</div>
                    <div><strong>IFSC:</strong> {invoice.bank.ifsc}</div>
                    <div><strong>UPI:</strong> {invoice.bank.upiId}</div>
                  </div>
                </div>

                <div className="pt-1.5 border-t border-slate-200">
                  <span className="font-bold uppercase text-[9px] sm:text-[10px] text-slate-500">
                    Terms
                  </span>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 whitespace-pre-line mt-0.5">
                    {invoice.terms}
                  </p>
                </div>
              </div>

              {/* Right: Totals summary & Signature */}
              <div className="flex flex-col justify-between border-l border-slate-200 pl-3 sm:pl-4 text-[11px] sm:text-xs">
                <div className="space-y-1 text-right">
                  <div className="flex justify-between text-slate-600">
                    <span>Taxable:</span>
                    <span className="font-mono-numbers font-semibold">{formatINR(totals.totalTaxable)}</span>
                  </div>
                  {isInterState ? (
                    <div className="flex justify-between text-slate-600">
                      <span>IGST:</span>
                      <span className="font-mono-numbers font-semibold">{formatINR(totals.totalIGST)}</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between text-slate-600">
                        <span>CGST:</span>
                        <span className="font-mono-numbers font-semibold">{formatINR(totals.totalCGST)}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>SGST:</span>
                        <span className="font-mono-numbers font-semibold">{formatINR(totals.totalSGST)}</span>
                      </div>
                    </>
                  )}
                  {totals.roundOff !== 0 && (
                    <div className="flex justify-between text-slate-500 text-[10px]">
                      <span>Round Off:</span>
                      <span className="font-mono-numbers">{formatINR(totals.roundOff)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs sm:text-sm font-black text-slate-900 border-t-2 border-slate-900 pt-1 mt-0.5">
                    <span>TOTAL:</span>
                    <span className="font-mono-numbers text-emerald-800">{formatINR(totals.grandTotal)}</span>
                  </div>
                </div>

                {/* Signature Stamp area */}
                <div className="text-right pt-6 mt-3 border-t border-slate-200">
                  <div className="text-[10px] sm:text-[11px] font-bold text-slate-700">
                    For {invoice.seller.businessName || 'Business Name'}
                  </div>
                  <div className="h-6"></div>
                  <div className="text-[10px] font-semibold text-slate-500 border-t border-dashed border-slate-400 inline-block pt-0.5 px-2">
                    Authorized Signatory
                  </div>
                </div>
              </div>
            </div>

            {/* Footer note */}
            <div className="text-center text-[9px] sm:text-[10px] text-slate-400 border-t border-slate-200 pt-1.5">
              This is a computer generated tax invoice issued in accordance with GST Rules, 2017.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
