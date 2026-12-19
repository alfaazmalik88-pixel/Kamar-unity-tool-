import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Building2,
  FileText,
  Plus,
  Trash2,
  Download,
  Printer,
  Share2,
  Check,
  FolderOpen,
  Search,
  Copy,
  IndianRupee,
  Wallet,
  Clock,
  CheckCircle2,
  Wrench,
  AlertCircle,
  Eye,
  PencilLine,
} from 'lucide-react';
import { exportHighResolutionPdf } from '../../utils/pdfExportEngine';
import SeoSection, { SeoSectionData } from '../common/SeoSection';
import DateInputDDMMYYYY from '../common/DateInputDDMMYYYY';
import type { PageRoute } from '../../App';

const CORPORATE_INVOICE_SEO_DATA: SeoSectionData = {
  toolId: 'corporateInvoice',
  title: 'Corporate Invoice Generator & Work Tracker (A4 PDF) — Contractor, Plumber & Electrician',
  subtitle:
    'Bina login ke apni company ke naam par strict bordered A4 Corporate Invoice banayein, Fixed Rate (bina quantity), Percentage (%) Work Completion aur Payment History track karein.',
  howToSteps: [
    {
      step: 1,
      title: 'My Company Profile Ek Baar Save Karein',
      desc: 'My Company tab me apna Company Name, Tagline, Owner Name, Phone, Address aur optional GSTIN bharein — yeh localStorage me auto-save hokar har naye invoice par apne aap aa jayega.',
    },
    {
      step: 2,
      title: 'Work Type, Work Done (%) & Client Details Bharein',
      desc: 'Invoice tab me kis chij ka kaam hua (Plumbing, Electrical, Painting aadi), Work Status, kitna % kaam hua (25%, 50%, 75%, 100%) aur Bill To client details enter karein.',
    },
    {
      step: 3,
      title: 'With Qty ya No Qty (Fixed Rate) Items & Payments Jodein',
      desc: 'Labour/Material items dalein — quantity na ho to No Qty (Fixed) mode select karein aur zaroorat ho to item-wise Done (%) lagayein. Niche Cash/UPI/Bank Advance ya part payment add karein.',
    },
    {
      step: 4,
      title: 'A4 PDF Download, Print ya WhatsApp Summary Share Karein',
      desc: 'A4 preview ke niche diye gaye buttons se crisp HD PDF download karein, direct print karein ya client ko WhatsApp par clean summary bhejein.',
    },
  ],
  keyBenefits: [
    {
      title: 'Strict A4 Corporate Format (Zero Mobile Cut-Off)',
      desc: 'Phone screen par poora bordered A4 bill auto-scale hokar dikhta hai aur Download / Print / WhatsApp buttons hamesha preview ke neeche rehte hain.',
    },
    {
      title: 'No Qty Fixed Rate & Percentage (%) Work Billing',
      desc: 'Theka / lump-sum kaam ke liye bina quantity dal kar seedha Fixed Rate aur 0%–100% progress completion ke hisab se exact running bill nikalein.',
    },
    {
      title: '100% Private Browser Storage (No Login)',
      desc: 'Aapki company profile, saare invoices aur payment ledger records sirf aapke apne phone/computer ke localStorage me save rehte hain.',
    },
  ],
  specifications: [
    { label: 'Invoice Layout', value: 'Strict A4 Portrait (210 × 297 mm · Bordered)' },
    { label: 'Billing Modes', value: 'With Qty / Days · No Qty (Fixed Rate) · Done (%)' },
    { label: 'Payment Tracking', value: 'Cash, UPI, Bank Ledger + Auto Balance Due' },
    { label: 'Login & Storage', value: 'No Login Required · Browser localStorage' },
  ],
  faqs: [
    {
      question: 'Kya Corporate Invoice Generator use karne ke liye login ya account banana padta hai?',
      answer:
        'Bilkul nahi. Koi bhi contractor, plumber, electrician ya small business owner bina login ke seedha apni company details enter karke A4 PDF invoices bana aur save kar sakta hai.',
    },
    {
      question: 'Bina quantity (Qty) ke fixed theka rate ka bill kaise banayein?',
      answer:
        'Har item ke upar "No Qty (Fixed)" toggle diya gaya hai. Use select karne ya Qty box khali chhodne par bhi system aapke dale hue Fixed Rate ko seedha total me calculate karta hai aur A4 bill ke Qty column me "Fixed" dikhata hai.',
    },
    {
      question: 'Kitna kaam hua hai (% percentage) ke hisab se bill kaise calculate hota hai?',
      answer:
        'Invoice level par aap 25%, 50%, 75%, 100% preset ya custom % dal sakte hain jo A4 Meta Box ke progress bar me dikhta hai. Saath hi har line item me "Done (%)" set karne par bill automatic Full Contract Value ka utna percentage calculate karta hai.',
    },
    {
      question: 'Kya bill me yeh likh sakte hain ki kis chij ka kaam hua hai?',
      answer:
        'Haan! Invoice Details me "Work Type (Kis Chij Ka Kaam Hua)" dropdown aur "Work Detail / Summary" field diya gaya hai, jo A4 invoice ke "WORK FOR" box aur WhatsApp summary dono me clearly print hota hai.',
    },
    {
      question: 'Advance aur part payments (Cash / UPI / Bank) aur Balance Due kaise track karein?',
      answer:
        'Invoice tab me "Record Payment Received" section me date, mode (Cash / UPI / Bank), note (jaise Advance) aur amount add karein. Payment History table, Total Paid aur Balance Due (₹) A4 bill aur Saved KPI cards me automatically update ho jate hain.',
    },
    {
      question: 'Mera saved company profile aur purane invoices kahan save rehte hain?',
      answer:
        'Aapki saari details aapke apne device ke browser localStorage me 100% offline save hoti hain — hamare server par kuch bhi upload nahi hota. Browser data clear karne se pehle zaroori bills ko PDF me download karke rakh lein.',
    },
  ],
  ctaText: 'Upar Jaakar Invoice Banayein',
  ctaTarget: 'corporateInvoice',
};

// ─── Types ──────────────────────────────────────────────────────────────────

export type WorkStatus = 'Pending' | 'Working' | 'Completed';
export type LineItemType = 'Labour' | 'Material';
export type PaymentMode = 'Cash' | 'UPI' | 'Bank';
export type DiscountMode = 'amount' | 'percent';
export type RateMode = 'qty' | 'fixed';

export interface CompanyProfile {
  companyName: string;
  tagline: string;
  ownerName: string;
  phone: string;
  address: string;
  gstin: string;
  defaultTerms: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  type: LineItemType;
  rateMode?: RateMode;
  qty: string;
  rate: string;
  completionPercent?: string;
}

export interface PaymentRecord {
  id: string;
  date: string;
  mode: PaymentMode;
  note: string;
  amount: string;
}

export interface InvoiceRecord {
  id: string;
  invoiceNo: string;
  invoiceDate: string;
  workStatus: WorkStatus;
  workCategory?: string;
  workTitle?: string;
  workDonePercent?: string;
  clientName: string;
  clientPhone: string;
  siteAddress: string;
  items: InvoiceItem[];
  discountMode: DiscountMode;
  discountValue: string;
  gstEnabled: boolean;
  gstPercent: string;
  payments: PaymentRecord[];
  terms: string;
  updatedAt: string;
}

// ─── Storage Keys & Helpers ─────────────────────────────────────────────────

const STORAGE_COMPANY_KEY = 'fu_corp_inv_company_v1';
const STORAGE_INVOICES_KEY = 'fu_corp_inv_records_v1';
const STORAGE_NEXT_SEQ_KEY = 'fu_corp_inv_next_seq_v1';

const A4_WIDTH_PX = 794;
const A4_MIN_HEIGHT_PX = 1123;

const DEFAULT_TERMS =
  '1. Payment due upon completion of work or as per agreed milestone.\n2. Material rates are subject to actual site consumption & market bill.\n3. Any extra work outside the listed scope will be billed separately.';

const DEFAULT_COMPANY: CompanyProfile = {
  companyName: '',
  tagline: '',
  ownerName: '',
  phone: '',
  address: '',
  gstin: '',
  defaultTerms: DEFAULT_TERMS,
};

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(iso: string): string {
  if (!iso) return '—';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function parseNum(value: string | number): number {
  const n = typeof value === 'number' ? value : parseFloat(String(value).replace(/,/g, ''));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return safe.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const WORK_CATEGORIES = [
  'Plumbing',
  'Electrical',
  'Painting',
  'Carpentry',
  'Tiles & Flooring',
  'Civil / Masonry',
  'Welding / Fabrication',
  'AC / Appliance Repair',
  'POP / False Ceiling',
  'Interior / Renovation',
  'Other',
];

function parsePercent(value: string | undefined, defaultIfEmpty = 100): number {
  if (value === undefined || value === null || String(value).trim() === '') {
    return defaultIfEmpty;
  }
  const n = parseFloat(String(value).replace(/,/g, ''));
  if (!Number.isFinite(n)) return defaultIfEmpty;
  return Math.max(0, Math.min(100, n));
}

function isFixedRateItem(item: InvoiceItem): boolean {
  return item.rateMode === 'fixed' || item.qty.trim() === '';
}

function computeLineItem(item: InvoiceItem) {
  const isFixed = isFixedRateItem(item);
  const effectiveQty = isFixed ? 1 : parseNum(item.qty);
  const rate = parseNum(item.rate);
  const baseAmount = effectiveQty * rate;
  const completionPct = parsePercent(item.completionPercent, 100);
  const lineAmount = (baseAmount * completionPct) / 100;
  return { isFixed, effectiveQty, rate, baseAmount, completionPct, lineAmount };
}

function formatQty(value: string): string {
  const n = parseNum(value);
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(2).replace(/\.?0+$/, '');
}

function createBlankInvoice(seq: number, terms: string): InvoiceRecord {
  return {
    id: makeId('inv'),
    invoiceNo: `INV-${seq}`,
    invoiceDate: getTodayISO(),
    workStatus: 'Pending',
    workCategory: '',
    workTitle: '',
    workDonePercent: '',
    clientName: '',
    clientPhone: '',
    siteAddress: '',
    items: [
      {
        id: makeId('item'),
        description: '',
        type: 'Labour',
        rateMode: 'qty',
        qty: '1',
        rate: '',
        completionPercent: '100',
      },
    ],
    discountMode: 'amount',
    discountValue: '',
    gstEnabled: false,
    gstPercent: '18',
    payments: [],
    terms: terms || DEFAULT_TERMS,
    updatedAt: new Date().toISOString(),
  };
}

function computeInvoiceTotals(invoice: InvoiceRecord) {
  const fullContractSubtotal = invoice.items.reduce((sum, item) => {
    return sum + computeLineItem(item).baseAmount;
  }, 0);

  const subtotal = invoice.items.reduce((sum, item) => {
    return sum + computeLineItem(item).lineAmount;
  }, 0);

  const hasPartialCompletion = invoice.items.some(
    (item) => computeLineItem(item).completionPct < 100
  );

  const rawDiscount = parseNum(invoice.discountValue);
  const discountAmount =
    invoice.discountMode === 'percent'
      ? Math.min(subtotal, (subtotal * Math.min(rawDiscount, 100)) / 100)
      : Math.min(subtotal, rawDiscount);

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const gstRate = invoice.gstEnabled ? Math.min(100, parseNum(invoice.gstPercent)) : 0;
  const gstAmount = invoice.gstEnabled ? (taxableAmount * gstRate) / 100 : 0;
  const grandTotal = taxableAmount + gstAmount;

  const totalPaid = invoice.payments.reduce((sum, p) => sum + parseNum(p.amount), 0);
  const balanceDue = grandTotal - totalPaid;

  return {
    fullContractSubtotal,
    hasPartialCompletion,
    subtotal,
    discountAmount,
    taxableAmount,
    gstRate,
    gstAmount,
    grandTotal,
    totalPaid,
    balanceDue,
  };
}

function loadSavedCompany(): CompanyProfile {
  try {
    const raw = localStorage.getItem(STORAGE_COMPANY_KEY);
    if (!raw) return { ...DEFAULT_COMPANY };
    const parsed = JSON.parse(raw) as Partial<CompanyProfile>;
    return {
      companyName: typeof parsed.companyName === 'string' ? parsed.companyName : '',
      tagline: typeof parsed.tagline === 'string' ? parsed.tagline : '',
      ownerName: typeof parsed.ownerName === 'string' ? parsed.ownerName : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      address: typeof parsed.address === 'string' ? parsed.address : '',
      gstin: typeof parsed.gstin === 'string' ? parsed.gstin : '',
      defaultTerms:
        typeof parsed.defaultTerms === 'string' && parsed.defaultTerms.trim()
          ? parsed.defaultTerms
          : DEFAULT_TERMS,
    };
  } catch {
    return { ...DEFAULT_COMPANY };
  }
}

function loadSavedNextSeq(): number {
  try {
    const raw = localStorage.getItem(STORAGE_NEXT_SEQ_KEY);
    const n = raw ? parseInt(raw, 10) : 101;
    return Number.isFinite(n) && n >= 101 ? n : 101;
  } catch {
    return 101;
  }
}

function loadSavedInvoices(defaultTerms: string): InvoiceRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_INVOICES_KEY);
    if (!raw) return [createBlankInvoice(101, defaultTerms)];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [createBlankInvoice(101, defaultTerms)];
    }
    return parsed as InvoiceRecord[];
  } catch {
    return [createBlankInvoice(101, defaultTerms)];
  }
}

function getStatusBadgeInlineStyle(status: WorkStatus): React.CSSProperties {
  if (status === 'Completed') {
    return {
      backgroundColor: '#ecfdf5',
      color: '#065f46',
      border: '1px solid #10b981',
    };
  }
  if (status === 'Working') {
    return {
      backgroundColor: '#eff6ff',
      color: '#1e40af',
      border: '1px solid #3b82f6',
    };
  }
  return {
    backgroundColor: '#fffbeb',
    color: '#92400e',
    border: '1px solid #f59e0b',
  };
}

function getStatusTailwindBadge(status: WorkStatus): string {
  if (status === 'Completed') {
    return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  }
  if (status === 'Working') {
    return 'bg-sky-50 text-sky-800 border-sky-200';
  }
  return 'bg-amber-50 text-amber-800 border-amber-200';
}

// ─── Component ──────────────────────────────────────────────────────────────

type EditorTab = 'invoice' | 'company' | 'saved';

export default function CorporateInvoiceTracker({
  onNavigate,
}: {
  onNavigate?: (page: PageRoute) => void;
} = {}) {
  const [company, setCompany] = useState<CompanyProfile>(() => loadSavedCompany());
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(() =>
    loadSavedInvoices(loadSavedCompany().defaultTerms)
  );
  const [nextSeq, setNextSeq] = useState<number>(() => {
    const stored = loadSavedNextSeq();
    const existing = loadSavedInvoices(loadSavedCompany().defaultTerms);
    const maxNum = existing.reduce((max, inv) => {
      const match = inv.invoiceNo.match(/(\d+)$/);
      return match ? Math.max(max, parseInt(match[1], 10)) : max;
    }, 100);
    return Math.max(stored, maxNum + 1);
  });

  const [activeInvoiceId, setActiveInvoiceId] = useState<string>(() => {
    const list = loadSavedInvoices(loadSavedCompany().defaultTerms);
    return list[0].id;
  });

  const [activeTab, setActiveTab] = useState<EditorTab>('invoice');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | WorkStatus>('All');
  const [confirmDeleteInvoiceId, setConfirmDeleteInvoiceId] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<'idle' | 'saved'>('idle');

  // New payment draft form
  const [newPayDate, setNewPayDate] = useState<string>(() => getTodayISO());
  const [newPayMode, setNewPayMode] = useState<PaymentMode>('UPI');
  const [newPayNote, setNewPayNote] = useState<string>('Advance');
  const [newPayAmount, setNewPayAmount] = useState<string>('');

  // PDF Export state
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Responsive A4 preview scaling
  const previewWrapperRef = useRef<HTMLDivElement>(null);
  const invoiceSheetRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);
  const [sheetHeight, setSheetHeight] = useState(A4_MIN_HEIGHT_PX);

  // Active invoice object (fallback to first invoice if deleted)
  const activeInvoice = useMemo(() => {
    return invoices.find((inv) => inv.id === activeInvoiceId) || invoices[0];
  }, [invoices, activeInvoiceId]);

  const totals = useMemo(() => computeInvoiceTotals(activeInvoice), [activeInvoice]);

  // Auto-save Company Profile
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPANY_KEY, JSON.stringify(company));
      setSavedFeedback('saved');
      const timer = window.setTimeout(() => setSavedFeedback('idle'), 1400);
      return () => window.clearTimeout(timer);
    } catch {
      return undefined;
    }
  }, [company]);

  // Auto-save Invoices
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_INVOICES_KEY, JSON.stringify(invoices));
      setSavedFeedback('saved');
      const timer = window.setTimeout(() => setSavedFeedback('idle'), 1400);
      return () => window.clearTimeout(timer);
    } catch {
      return undefined;
    }
  }, [invoices]);

  // Auto-save Sequence Number
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NEXT_SEQ_KEY, String(nextSeq));
    } catch {
      // ignore storage errors
    }
  }, [nextSeq]);

  // ResizeObserver for crisp full-width A4 scaling on mobile & desktop
  useEffect(() => {
    const updateScale = () => {
      const wrapper = previewWrapperRef.current;
      const sheet = invoiceSheetRef.current;
      if (wrapper) {
        const availableWidth = wrapper.clientWidth;
        if (availableWidth > 0) {
          setPreviewScale(Math.min(1, availableWidth / A4_WIDTH_PX));
        }
      }
      if (sheet) {
        const h = Math.max(A4_MIN_HEIGHT_PX, sheet.scrollHeight, sheet.offsetHeight);
        setSheetHeight(h);
      }
    };

    updateScale();
    const ro = new ResizeObserver(() => {
      updateScale();
    });
    if (previewWrapperRef.current) ro.observe(previewWrapperRef.current);
    if (invoiceSheetRef.current) ro.observe(invoiceSheetRef.current);
    window.addEventListener('resize', updateScale);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [activeInvoice, company, activeTab]);

  // ─── Updaters ─────────────────────────────────────────────────────────────

  const updateCompany = (patch: Partial<CompanyProfile>) => {
    setCompany((prev) => ({ ...prev, ...patch }));
  };

  const updateActiveInvoice = (patch: Partial<InvoiceRecord>) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === activeInvoice.id
          ? { ...inv, ...patch, updatedAt: new Date().toISOString() }
          : inv
      )
    );
  };

  const handleAddItem = () => {
    const newItem: InvoiceItem = {
      id: makeId('item'),
      description: '',
      type: 'Labour',
      rateMode: 'qty',
      qty: '1',
      rate: '',
      completionPercent: '100',
    };
    updateActiveInvoice({ items: [...activeInvoice.items, newItem] });
  };

  const handleUpdateItem = (itemId: string, patch: Partial<InvoiceItem>) => {
    updateActiveInvoice({
      items: activeInvoice.items.map((item) =>
        item.id === itemId ? { ...item, ...patch } : item
      ),
    });
  };

  const handleRemoveItem = (itemId: string) => {
    if (activeInvoice.items.length <= 1) {
      updateActiveInvoice({
        items: [
          {
            id: makeId('item'),
            description: '',
            type: 'Labour',
            rateMode: 'qty',
            qty: '1',
            rate: '',
            completionPercent: '100',
          },
        ],
      });
      return;
    }
    updateActiveInvoice({
      items: activeInvoice.items.filter((item) => item.id !== itemId),
    });
  };

  const handleAddPayment = () => {
    const amt = parseNum(newPayAmount);
    if (amt <= 0) return;
    const record: PaymentRecord = {
      id: makeId('pay'),
      date: newPayDate || getTodayISO(),
      mode: newPayMode,
      note: newPayNote.trim() || 'Payment Received',
      amount: String(amt),
    };
    updateActiveInvoice({ payments: [...activeInvoice.payments, record] });
    setNewPayAmount('');
    setNewPayNote('Part Payment');
  };

  const handleRemovePayment = (paymentId: string) => {
    updateActiveInvoice({
      payments: activeInvoice.payments.filter((p) => p.id !== paymentId),
    });
  };

  const handleCreateNewInvoice = () => {
    const created = createBlankInvoice(nextSeq, company.defaultTerms);
    setInvoices((prev) => [created, ...prev]);
    setActiveInvoiceId(created.id);
    setNextSeq((s) => s + 1);
    setActiveTab('invoice');
  };

  const handleDuplicateInvoice = (source: InvoiceRecord) => {
    const copy: InvoiceRecord = {
      ...source,
      id: makeId('inv'),
      invoiceNo: `INV-${nextSeq}`,
      invoiceDate: getTodayISO(),
      workStatus: 'Pending',
      items: source.items.map((item) => ({ ...item, id: makeId('item') })),
      payments: [],
      updatedAt: new Date().toISOString(),
    };
    setInvoices((prev) => [copy, ...prev]);
    setActiveInvoiceId(copy.id);
    setNextSeq((s) => s + 1);
    setActiveTab('invoice');
  };

  const handleDeleteInvoice = (invoiceId: string) => {
    setInvoices((prev) => {
      const remaining = prev.filter((inv) => inv.id !== invoiceId);
      if (remaining.length === 0) {
        const fresh = createBlankInvoice(nextSeq, company.defaultTerms);
        setNextSeq((s) => s + 1);
        setActiveInvoiceId(fresh.id);
        return [fresh];
      }
      if (activeInvoiceId === invoiceId) {
        setActiveInvoiceId(remaining[0].id);
      }
      return remaining;
    });
    setConfirmDeleteInvoiceId(null);
  };

  const handleUpdateInvoiceStatus = (invoiceId: string, status: WorkStatus) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invoiceId
          ? { ...inv, workStatus: status, updatedAt: new Date().toISOString() }
          : inv
      )
    );
  };

  // ─── PDF Download & Print ─────────────────────────────────────────────────

  const handleDownloadPdf = async () => {
    if (!invoiceSheetRef.current || isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    setPdfNotice(null);
    try {
      const safeInvNo =
        (activeInvoice.invoiceNo || 'INV-101')
          .trim()
          .replace(/\s+/g, '_')
          .replace(/[^a-zA-Z0-9_-]/g, '')
          .replace(/_+/g, '_')
          .replace(/^_|_$/g, '') || 'INV-101';
      const safeClient = (activeInvoice.clientName || '')
        .trim()
        .slice(0, 30)
        .replace(/\s+/g, '_')
        .replace(/[^a-zA-Z0-9_-]/g, '')
        .replace(/_+/g, '_')
        .replace(/^_|_$/g, '');
      const pdfFileName = safeClient
        ? `${safeInvNo}_${safeClient}.pdf`
        : `${safeInvNo}_Invoice.pdf`;
      await exportHighResolutionPdf({
        element: invoiceSheetRef.current,
        fileName: pdfFileName,
        backgroundColor: '#ffffff',
        targetWidthPx: A4_WIDTH_PX,
        fitSinglePageA4: true,
      });
      setPdfNotice('PDF invoice downloaded successfully.');
      window.setTimeout(() => setPdfNotice(null), 3500);
    } catch {
      setPdfNotice('Could not generate PDF automatically. Please use the Print button.');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // ─── WhatsApp Summary ─────────────────────────────────────────────────────

  const effectiveCompanyName =
    company.companyName.trim() || 'Pathan Plumbing & Electrical Services';

  const whatsappSummaryText = useMemo(() => {
    const workLabel = [activeInvoice.workCategory?.trim(), activeInvoice.workTitle?.trim()]
      .filter(Boolean)
      .join(' — ');
    const pctText =
      activeInvoice.workDonePercent !== undefined && activeInvoice.workDonePercent.trim() !== ''
        ? ` (${parsePercent(activeInvoice.workDonePercent, 0)}% Done)`
        : '';

    const lines = [
      `*${effectiveCompanyName}*`,
      `Invoice No: ${activeInvoice.invoiceNo || 'INV-101'}`,
      `Date: ${formatDisplayDate(activeInvoice.invoiceDate)}`,
      `Work Status: ${activeInvoice.workStatus}${pctText}`,
    ];
    if (workLabel) {
      lines.push(`Work For: ${workLabel}`);
    }
    if (activeInvoice.clientName.trim()) {
      lines.push(`Client: ${activeInvoice.clientName.trim()}`);
    }
    if (activeInvoice.siteAddress.trim()) {
      lines.push(`Site: ${activeInvoice.siteAddress.trim()}`);
    }
    lines.push(
      `-------------------------`,
      `Grand Total: Rs. ${formatINR(totals.grandTotal)}`,
      `Total Paid: Rs. ${formatINR(totals.totalPaid)}`,
      `Balance Due: Rs. ${formatINR(Math.max(0, totals.balanceDue))}${
        totals.balanceDue <= 0 && totals.grandTotal > 0 ? ' (PAID IN FULL)' : ''
      }`
    );
    if (company.phone.trim()) {
      lines.push(`Contact: ${company.phone.trim()}`);
    }
    return lines.join('\n');
  }, [effectiveCompanyName, activeInvoice, totals, company.phone]);

  const whatsappHref = useMemo(() => {
    const digits = activeInvoice.clientPhone.replace(/\D/g, '');
    const phonePrefix =
      digits.length === 10 ? `91${digits}` : digits.length >= 11 ? digits : '';
    const encoded = encodeURIComponent(whatsappSummaryText);
    return phonePrefix
      ? `https://wa.me/${phonePrefix}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }, [activeInvoice.clientPhone, whatsappSummaryText]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(whatsappSummaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = whatsappSummaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  // ─── Tracker Summary & Filtering ──────────────────────────────────────────

  const trackerStats = useMemo(() => {
    return invoices.reduce(
      (acc, inv) => {
        const t = computeInvoiceTotals(inv);
        acc.count += 1;
        acc.totalBilled += t.grandTotal;
        acc.totalReceived += t.totalPaid;
        acc.totalPending += Math.max(0, t.balanceDue);
        return acc;
      },
      { count: 0, totalBilled: 0, totalReceived: 0, totalPending: 0 }
    );
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return invoices.filter((inv) => {
      if (statusFilter !== 'All' && inv.workStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        inv.invoiceNo.toLowerCase().includes(q) ||
        inv.clientName.toLowerCase().includes(q) ||
        inv.clientPhone.toLowerCase().includes(q) ||
        inv.siteAddress.toLowerCase().includes(q) ||
        (inv.workCategory || '').toLowerCase().includes(q) ||
        (inv.workTitle || '').toLowerCase().includes(q)
      );
    });
  }, [invoices, searchQuery, statusFilter]);

  const scrollToPreview = () => {
    const el = document.getElementById('corporate-a4-preview-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-900 pb-14">
      {/* Compact Workspace Header (Hidden on Print) */}
      <div className="no-print bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Corporate Invoice Generator &amp; Work Tracker
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              For contractors, plumbers, electricians &amp; small businesses
              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
              No login required
              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
              <span>
                {savedFeedback === 'saved' ? 'Saved on device' : 'Auto-saved in browser'}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={scrollToPreview}
              className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              <Eye className="w-4 h-4 text-slate-600" />
              <span>View A4</span>
            </button>
            <button
              type="button"
              onClick={handleCreateNewInvoice}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0B192C] hover:bg-[#162B48] text-white text-xs font-bold cursor-pointer whitespace-nowrap shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Invoice</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 space-y-6">
        {/* Work Tracker KPI Strip (Hidden on Print) */}
        <section
          aria-label="Work Tracker Totals"
          className="no-print grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-500" />
              <span>Saved Invoices</span>
            </span>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
              {trackerStats.count}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-sky-600" />
              <span>Total Billed</span>
            </span>
            <p className="text-lg sm:text-2xl font-extrabold text-slate-900 tabular-nums truncate">
              ₹{formatINR(trackerStats.totalBilled)}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1">
            <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Total Received</span>
            </span>
            <p className="text-lg sm:text-2xl font-extrabold text-emerald-700 tabular-nums truncate">
              ₹{formatINR(trackerStats.totalReceived)}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1">
            <span className="text-xs font-semibold text-amber-700 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>Balance Due</span>
            </span>
            <p className="text-lg sm:text-2xl font-extrabold text-amber-700 tabular-nums truncate">
              ₹{formatINR(trackerStats.totalPending)}
            </p>
          </div>
        </section>

        {/* Main Workspace: Editor Left + A4 Preview Right (Stacks vertically on mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ─── LEFT: EDITOR PANEL (Hidden on Print) ───────────────────────── */}
          <div className="no-print lg:col-span-5 space-y-4">
            {/* Segmented Tab Controls */}
            <div
              role="tablist"
              aria-label="Invoice Workspace Tabs"
              className="grid grid-cols-3 gap-1 p-1 bg-slate-200/80 rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'invoice'}
                onClick={() => setActiveTab('invoice')}
                className={`min-h-[42px] px-2 py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'invoice'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PencilLine className="w-3.5 h-3.5 shrink-0" />
                <span>Invoice</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'company'}
                onClick={() => setActiveTab('company')}
                className={`min-h-[42px] px-2 py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'company'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span>My Company</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'saved'}
                onClick={() => setActiveTab('saved')}
                className={`min-h-[42px] px-2 py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'saved'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Saved ({invoices.length})</span>
              </button>
            </div>

            {/* TAB 1: INVOICE & WORK EDITOR */}
            {activeTab === 'invoice' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-6">
                {/* Active Company Prompt Banner (only if empty) */}
                {!company.companyName.trim() && (
                  <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-between gap-3">
                    <div className="text-xs text-sky-900">
                      <span className="font-bold block">Set up your company header once</span>
                      <span className="text-sky-700">
                        Enter your business name, phone &amp; address to appear on every invoice.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('company')}
                      className="px-3 py-2 min-h-[40px] rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      Edit Company
                    </button>
                  </div>
                )}

                {/* Meta Section */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-extrabold text-slate-900">Invoice Details</h2>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {activeInvoice.invoiceNo}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-slate-700">Invoice No</span>
                      <input
                        type="text"
                        value={activeInvoice.invoiceNo}
                        onChange={(e) => updateActiveInvoice({ invoiceNo: e.target.value })}
                        placeholder="INV-101"
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono font-semibold text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-slate-700">Invoice Date (DD-MM-YYYY)</span>
                      <DateInputDDMMYYYY
                        value={activeInvoice.invoiceDate}
                        onChange={(val) => updateActiveInvoice({ invoiceDate: val })}
                        ariaLabel="Invoice Date in DD-MM-YYYY format"
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </label>
                  </div>

                  {/* Work Status Selector */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-slate-700 block">Work Status</span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Pending', 'Working', 'Completed'] as WorkStatus[]).map((status) => {
                        const active = activeInvoice.workStatus === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() =>
                              updateActiveInvoice({
                                workStatus: status,
                                ...(status === 'Completed' ? { workDonePercent: '100' } : {}),
                              })
                            }
                            className={`min-h-[42px] px-2 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1 ${
                              active
                                ? status === 'Completed'
                                  ? 'bg-emerald-700 text-white border-emerald-700'
                                  : status === 'Working'
                                  ? 'bg-sky-700 text-white border-sky-700'
                                  : 'bg-amber-600 text-white border-amber-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {status === 'Completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                            {status === 'Working' && <Wrench className="w-3.5 h-3.5" />}
                            {status === 'Pending' && <Clock className="w-3.5 h-3.5" />}
                            <span>{status}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Kis Chij Ka Kaam Hua + Overall Work Done % */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-slate-700">
                        Work Type (Kis Chij Ka Kaam Hua)
                      </span>
                      <select
                        value={activeInvoice.workCategory || ''}
                        onChange={(e) => updateActiveInvoice({ workCategory: e.target.value })}
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                      >
                        <option value="">Select work type (optional)</option>
                        {WORK_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700">
                          Work Done (%)
                        </span>
                        <span className="text-xs font-mono font-bold text-sky-700 tabular-nums">
                          {activeInvoice.workDonePercent?.trim()
                            ? `${parsePercent(activeInvoice.workDonePercent, 0)}%`
                            : '—'}
                        </span>
                      </div>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="any"
                        inputMode="decimal"
                        value={activeInvoice.workDonePercent || ''}
                        onChange={(e) =>
                          updateActiveInvoice({ workDonePercent: e.target.value })
                        }
                        placeholder="e.g. 50"
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </div>
                  </div>

                  {/* Quick Work Done % Presets */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-500 mr-1">
                      Kitna kaam hua:
                    </span>
                    {['25', '50', '75', '100'].map((pct) => {
                      const isSelected = activeInvoice.workDonePercent === pct;
                      return (
                        <button
                          key={pct}
                          type="button"
                          onClick={() =>
                            updateActiveInvoice({
                              workDonePercent: pct,
                              workStatus: pct === '100' ? 'Completed' : 'Working',
                            })
                          }
                          className={`px-2.5 py-1 min-h-[30px] rounded-md text-[11px] font-bold border transition-colors cursor-pointer tabular-nums ${
                            isSelected
                              ? 'bg-[#0B192C] text-white border-[#0B192C]'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {pct}%
                        </button>
                      );
                    })}
                  </div>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">
                      Work Detail / Summary (Optional)
                    </span>
                    <input
                      type="text"
                      value={activeInvoice.workTitle || ''}
                      onChange={(e) => updateActiveInvoice({ workTitle: e.target.value })}
                      placeholder="e.g. 2nd Floor Bathroom Plumbing & Concealed Wiring"
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </label>
                </div>

                <hr className="border-slate-200" />

                {/* Bill To / Client Details */}
                <div className="space-y-3">
                  <h2 className="text-sm font-extrabold text-slate-900">Bill To (Client &amp; Site)</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-slate-700">Client Name</span>
                      <input
                        type="text"
                        value={activeInvoice.clientName}
                        onChange={(e) => updateActiveInvoice({ clientName: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-slate-700">Client Phone</span>
                      <input
                        type="tel"
                        value={activeInvoice.clientPhone}
                        onChange={(e) => updateActiveInvoice({ clientPhone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </label>
                  </div>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">Site Address</span>
                    <textarea
                      rows={2}
                      value={activeInvoice.siteAddress}
                      onChange={(e) => updateActiveInvoice({ siteAddress: e.target.value })}
                      placeholder="Flat / Plot No., Street, Landmark, City"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600 resize-y"
                    />
                  </label>
                </div>

                <hr className="border-slate-200" />

                {/* Work / Material Line Items */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-slate-900">
                      Work &amp; Material Items ({activeInvoice.items.length})
                    </h2>
                    <button
                      type="button"
                      onClick={handleAddItem}
                      className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Item</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {activeInvoice.items.map((item, idx) => {
                      const calc = computeLineItem(item);
                      return (
                        <div
                          key={item.id}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-slate-600">
                              Item #{idx + 1}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono font-bold text-slate-900 tabular-nums">
                                ₹{formatINR(calc.lineAmount)}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveItem(item.id)}
                                aria-label={`Remove item ${idx + 1}`}
                                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <label className="block space-y-1">
                            <span className="text-[11px] font-semibold text-slate-600">
                              Work / Material Detail (Kis chij ka kaam hua)
                            </span>
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) =>
                                handleUpdateItem(item.id, { description: e.target.value })
                              }
                              placeholder="e.g. Bathroom CPVC pipeline fitting / Hall Wiring"
                              className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                            />
                          </label>

                          {/* Rate Mode Toggle: With Qty vs Without Qty (Fixed Rate) */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-slate-600">
                              Billing Mode
                            </span>
                            <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateItem(item.id, {
                                    rateMode: 'qty',
                                    qty: item.qty.trim() ? item.qty : '1',
                                  })
                                }
                                className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                                  !calc.isFixed
                                    ? 'bg-[#0B192C] text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                With Qty
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateItem(item.id, {
                                    rateMode: 'fixed',
                                  })
                                }
                                className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                                  calc.isFixed
                                    ? 'bg-[#0B192C] text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                No Qty (Fixed)
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            <label className="block space-y-1">
                              <span className="text-[11px] font-semibold text-slate-600">Type</span>
                              <select
                                value={item.type}
                                onChange={(e) =>
                                  handleUpdateItem(item.id, {
                                    type: e.target.value as LineItemType,
                                  })
                                }
                                className="w-full min-h-[42px] px-2 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-sky-600"
                              >
                                <option value="Labour">Labour</option>
                                <option value="Material">Material</option>
                              </select>
                            </label>
                            <label className="block space-y-1">
                              <span className="text-[11px] font-semibold text-slate-600">
                                Qty / Days
                              </span>
                              <input
                                type="number"
                                min="0"
                                step="any"
                                inputMode="decimal"
                                disabled={item.rateMode === 'fixed'}
                                value={item.rateMode === 'fixed' ? '' : item.qty}
                                onChange={(e) => handleUpdateItem(item.id, { qty: e.target.value })}
                                placeholder="Fixed"
                                className="w-full min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white disabled:bg-slate-100 disabled:text-slate-400 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-sky-600"
                              />
                            </label>
                            <label className="block space-y-1">
                              <span className="text-[11px] font-semibold text-slate-600">
                                {calc.isFixed ? 'Fixed Rate (₹)' : 'Rate (₹)'}
                              </span>
                              <input
                                type="number"
                                min="0"
                                step="any"
                                inputMode="decimal"
                                value={item.rate}
                                onChange={(e) =>
                                  handleUpdateItem(item.id, { rate: e.target.value })
                                }
                                placeholder="0"
                                className="w-full min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-sky-600"
                              />
                            </label>
                            <label className="block space-y-1">
                              <span className="text-[11px] font-semibold text-slate-600">
                                Done (%)
                              </span>
                              <input
                                type="number"
                                min="0"
                                max="100"
                                step="any"
                                inputMode="decimal"
                                value={item.completionPercent ?? '100'}
                                onChange={(e) =>
                                  handleUpdateItem(item.id, { completionPercent: e.target.value })
                                }
                                placeholder="100"
                                className="w-full min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-sky-600"
                              />
                            </label>
                          </div>

                          {calc.completionPct < 100 && calc.baseAmount > 0 && (
                            <p className="text-[11px] font-medium text-sky-800 bg-sky-50 border border-sky-200 rounded-md px-2.5 py-1">
                              Full Work: ₹{formatINR(calc.baseAmount)} · Billed ({calc.completionPct}% done): ₹{formatINR(calc.lineAmount)}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* Optional Discount & GST */}
                <div className="space-y-3">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Optional Discount &amp; GST
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-slate-700 block">Discount</span>
                      <div className="flex gap-1.5">
                        <input
                          type="number"
                          min="0"
                          step="any"
                          inputMode="decimal"
                          value={activeInvoice.discountValue}
                          onChange={(e) => updateActiveInvoice({ discountValue: e.target.value })}
                          placeholder="0"
                          className="flex-1 min-w-0 min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-sky-600"
                        />
                        <select
                          aria-label="Discount type"
                          value={activeInvoice.discountMode}
                          onChange={(e) =>
                            updateActiveInvoice({
                              discountMode: e.target.value as DiscountMode,
                            })
                          }
                          className="min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-sky-600"
                        >
                          <option value="amount">₹</option>
                          <option value="percent">%</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700">Apply GST</span>
                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={activeInvoice.gstEnabled}
                            onChange={(e) =>
                              updateActiveInvoice({ gstEnabled: e.target.checked })
                            }
                            className="w-4 h-4 accent-sky-700 cursor-pointer"
                          />
                          <span>{activeInvoice.gstEnabled ? 'On' : 'Off'}</span>
                        </label>
                      </div>
                      <select
                        aria-label="GST rate"
                        disabled={!activeInvoice.gstEnabled}
                        value={activeInvoice.gstPercent}
                        onChange={(e) => updateActiveInvoice({ gstPercent: e.target.value })}
                        className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white disabled:bg-slate-100 disabled:text-slate-400 text-sm font-mono font-semibold text-slate-900 focus:outline-none focus:border-sky-600"
                      >
                        <option value="5">5% GST</option>
                        <option value="12">12% GST</option>
                        <option value="18">18% GST</option>
                        <option value="28">28% GST</option>
                      </select>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* Payment History Recorder */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-slate-900">
                      Record Payment Received
                    </h2>
                    <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
                      Paid: ₹{formatINR(totals.totalPaid)}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600">Date (DD-MM-YYYY)</span>
                        <DateInputDDMMYYYY
                          value={newPayDate}
                          onChange={(val) => setNewPayDate(val)}
                          ariaLabel="Payment Date in DD-MM-YYYY format"
                          className="w-full min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600">Mode</span>
                        <select
                          value={newPayMode}
                          onChange={(e) => setNewPayMode(e.target.value as PaymentMode)}
                          className="w-full min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-sky-600"
                        >
                          <option value="Cash">Cash</option>
                          <option value="UPI">UPI</option>
                          <option value="Bank">Bank</option>
                        </select>
                      </label>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600">Note</span>
                        <input
                          type="text"
                          value={newPayNote}
                          onChange={(e) => setNewPayNote(e.target.value)}
                          placeholder="e.g. Advance"
                          className="w-full min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600">Amount (₹)</span>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          inputMode="decimal"
                          value={newPayAmount}
                          onChange={(e) => setNewPayAmount(e.target.value)}
                          placeholder="e.g. 5000"
                          className="w-full min-h-[42px] px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-sky-600"
                        />
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddPayment}
                      disabled={parseNum(newPayAmount) <= 0}
                      className="w-full min-h-[44px] px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Payment Entry</span>
                    </button>
                  </div>

                  {activeInvoice.payments.length > 0 && (
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                      {activeInvoice.payments.map((pay) => (
                        <div
                          key={pay.id}
                          className="flex items-center justify-between gap-2 px-3 py-2.5 bg-white text-xs"
                        >
                          <div className="min-w-0">
                            <span className="font-bold text-slate-900 block truncate">
                              {pay.note || 'Payment Received'}
                            </span>
                            <span className="text-slate-500">
                              {formatDisplayDate(pay.date)}
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              {pay.mode}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono font-bold text-emerald-700 tabular-nums">
                              ₹{formatINR(parseNum(pay.amount))}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemovePayment(pay.id)}
                              aria-label="Delete payment entry"
                              className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <hr className="border-slate-200" />

                {/* Terms & Conditions */}
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    Terms &amp; Conditions (Invoice Footer)
                  </span>
                  <textarea
                    rows={3}
                    value={activeInvoice.terms}
                    onChange={(e) => updateActiveInvoice({ terms: e.target.value })}
                    placeholder={DEFAULT_TERMS}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600 resize-y leading-relaxed"
                  />
                </label>
              </div>
            )}

            {/* TAB 2: MY COMPANY PROFILE (SAVED IN LOCALSTORAGE) */}
            {activeTab === 'company' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
                <div className="space-y-1 pb-2 border-b border-slate-200">
                  <h2 className="text-base font-extrabold text-slate-900">My Company Profile</h2>
                  <p className="text-xs text-slate-600">
                    Enter your business details once. They are saved automatically in this browser
                    and used on all your invoices.
                  </p>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">Company / Shop Name</span>
                  <input
                    type="text"
                    value={company.companyName}
                    onChange={(e) => updateCompany({ companyName: e.target.value })}
                    placeholder="Pathan Plumbing & Electrical Services"
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">Tagline / Specialty</span>
                  <input
                    type="text"
                    value={company.tagline}
                    onChange={(e) => updateCompany({ tagline: e.target.value })}
                    placeholder="All Plumbing, Sanitary & Electrical Contracting Works"
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">Owner Name</span>
                    <input
                      type="text"
                      value={company.ownerName}
                      onChange={(e) => updateCompany({ ownerName: e.target.value })}
                      placeholder="e.g. Imran Pathan"
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">Phone Number</span>
                    <input
                      type="tel"
                      value={company.phone}
                      onChange={(e) => updateCompany({ phone: e.target.value })}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">Business Address</span>
                  <textarea
                    rows={2}
                    value={company.address}
                    onChange={(e) => updateCompany({ address: e.target.value })}
                    placeholder="Shop No. 12, Main Market Road, City, State - PIN"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600 resize-y"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">GSTIN (Optional)</span>
                  <input
                    type="text"
                    value={company.gstin}
                    onChange={(e) => updateCompany({ gstin: e.target.value.toUpperCase() })}
                    placeholder="Leave blank if unregistered (e.g. 07AAAAA0000A1Z5)"
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono uppercase text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">
                    Default Terms &amp; Conditions (for new invoices)
                  </span>
                  <textarea
                    rows={3}
                    value={company.defaultTerms}
                    onChange={(e) => updateCompany({ defaultTerms: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600 resize-y leading-relaxed"
                  />
                </label>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Auto-saved locally</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('invoice')}
                    className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0B192C] hover:bg-[#162B48] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    Back to Invoice
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: SAVED INVOICES & WORK TRACKER */}
            {activeTab === 'saved' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                  <h2 className="text-base font-extrabold text-slate-900">Saved Invoices</h2>
                  <button
                    type="button"
                    onClick={handleCreateNewInvoice}
                    className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-lg bg-[#0B192C] hover:bg-[#162B48] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New</span>
                  </button>
                </div>

                {/* Search */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search invoice no, client, phone or site..."
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </div>

                {/* Filter buttons */}
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Pending', 'Working', 'Completed'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        statusFilter === status
                          ? 'bg-[#0B192C] text-white border-[#0B192C]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                {/* List */}
                {filteredInvoices.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                    <AlertCircle className="w-6 h-6 text-slate-400 mx-auto" />
                    <p>No invoices match your filter.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredInvoices.map((inv) => {
                      const invTotals = computeInvoiceTotals(inv);
                      const isActive = inv.id === activeInvoice.id;
                      const isConfirmingDelete = confirmDeleteInvoiceId === inv.id;

                      return (
                        <div
                          key={inv.id}
                          className={`p-3.5 rounded-xl border space-y-3 transition-colors ${
                            isActive
                              ? 'border-sky-600 bg-sky-50/40'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-mono font-extrabold text-slate-900">
                                  {inv.invoiceNo}
                                </span>
                                <span aria-hidden="true" className="text-slate-300">·</span>
                                <span className="text-slate-500">
                                  {formatDisplayDate(inv.invoiceDate)}
                                </span>
                              </div>
                              <p className="text-sm font-bold text-slate-900 truncate mt-0.5">
                                {inv.clientName.trim() || 'Unnamed Client'}
                              </p>
                              {(inv.workCategory?.trim() || inv.workTitle?.trim()) && (
                                <p className="text-xs font-medium text-sky-800 truncate">
                                  {[inv.workCategory?.trim(), inv.workTitle?.trim()]
                                    .filter(Boolean)
                                    .join(' · ')}
                                  {inv.workDonePercent?.trim()
                                    ? ` (${parsePercent(inv.workDonePercent, 0)}%)`
                                    : ''}
                                </p>
                              )}
                              {inv.siteAddress.trim() && (
                                <p className="text-xs text-slate-500 truncate">
                                  {inv.siteAddress}
                                </p>
                              )}
                            </div>

                            <select
                              aria-label={`Status for ${inv.invoiceNo}`}
                              value={inv.workStatus}
                              onChange={(e) =>
                                handleUpdateInvoiceStatus(inv.id, e.target.value as WorkStatus)
                              }
                              className={`px-2 py-1 rounded-md text-[11px] font-bold border cursor-pointer shrink-0 ${getStatusTailwindBadge(
                                inv.workStatus
                              )}`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Working">Working</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </div>

                          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200/70 text-xs">
                            <div>
                              <span className="text-slate-500 block text-[11px]">Total</span>
                              <span className="font-mono font-bold text-slate-900 tabular-nums">
                                ₹{formatINR(invTotals.grandTotal)}
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-500 block text-[11px]">Paid</span>
                              <span className="font-mono font-bold text-emerald-700 tabular-nums">
                                ₹{formatINR(invTotals.totalPaid)}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="text-slate-500 block text-[11px]">Balance</span>
                              <span className="font-mono font-bold text-amber-700 tabular-nums">
                                ₹{formatINR(Math.max(0, invTotals.balanceDue))}
                              </span>
                            </div>
                          </div>

                          {isConfirmingDelete ? (
                            <div className="flex items-center justify-between gap-2 pt-2 border-t border-rose-200">
                              <span className="text-xs font-semibold text-rose-700">
                                Delete {inv.invoiceNo}?
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteInvoiceId(null)}
                                  className="px-3 py-1.5 min-h-[34px] rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-bold cursor-pointer"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteInvoice(inv.id)}
                                  className="px-3 py-1.5 min-h-[34px] rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveInvoiceId(inv.id);
                                  setActiveTab('invoice');
                                }}
                                className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                              >
                                {isActive ? 'Editing Now' : 'Open & Edit'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDuplicateInvoice(inv)}
                                title="Duplicate Invoice"
                                aria-label={`Duplicate ${inv.invoiceNo}`}
                                className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteInvoiceId(inv.id)}
                                title="Delete Invoice"
                                aria-label={`Delete ${inv.invoiceNo}`}
                                className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ─── RIGHT: STRICT A4 CORPORATE INVOICE PREVIEW + ACTIONS BELOW ── */}
          <section
            id="corporate-a4-preview-section"
            aria-label="A4 Corporate Invoice Preview"
            className="lg:col-span-7 flex flex-col items-center w-full gap-5"
          >
            <div className="no-print w-full flex items-center justify-between text-xs text-slate-600 px-1">
              <span className="font-bold text-slate-800">
                Live A4 Corporate Invoice Preview
              </span>
              <span className="font-mono text-slate-500">
                {activeInvoice.invoiceNo} · {Math.round(previewScale * 100)}% fit
              </span>
            </div>

            {/* Responsive Full-Width Scaled Container (Zero horizontal clipping on mobile) */}
            <div
              ref={previewWrapperRef}
              className="a4-preview-outer w-full flex flex-col items-center overflow-hidden"
            >
              <div
                className="a4-preview-scaler"
                style={{
                  width: `${A4_WIDTH_PX}px`,
                  height: `${sheetHeight * previewScale}px`,
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: `${A4_WIDTH_PX}px`,
                    transform: `scale(${previewScale})`,
                    transformOrigin: 'top center',
                  }}
                >
                  {/* ═══ STRICT BORDERED A4 CORPORATE INVOICE SHEET ═══ */}
                  <div
                    ref={invoiceSheetRef}
                    className="a4-print-sheet"
                    style={{
                      width: `${A4_WIDTH_PX}px`,
                      minHeight: `${A4_MIN_HEIGHT_PX}px`,
                      backgroundColor: '#ffffff',
                      color: '#0f172a',
                      boxSizing: 'border-box',
                      padding: '32px',
                      fontFamily: "'Plus Jakarta Sans', Arial, sans-serif",
                      border: '1px solid #cbd5e1',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {/* Inner Strict Corporate Frame */}
                    <div
                      style={{
                        border: '2px solid #0f172a',
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                      }}
                    >
                      {/* BIG BOLD "INVOICE" HEADING */}
                      <div
                        style={{
                          backgroundColor: '#0f172a',
                          color: '#ffffff',
                          padding: '18px 24px',
                          textAlign: 'center',
                          borderBottom: '2px solid #0f172a',
                        }}
                      >
                        <div
                          role="heading"
                          aria-level={2}
                          style={{
                            fontSize: '30px',
                            fontWeight: 800,
                            letterSpacing: '6px',
                            lineHeight: 1.1,
                            color: '#ffffff',
                          }}
                        >
                          INVOICE
                        </div>
                      </div>

                      {/* Company Header + Meta Box */}
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.45fr 1fr',
                          borderBottom: '1.5px solid #0f172a',
                        }}
                      >
                        {/* Company Header */}
                        <div
                          style={{
                            padding: '18px 20px',
                            borderRight: '1.5px solid #0f172a',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                          }}
                        >
                          <div
                            style={{
                              fontSize: '20px',
                              fontWeight: 800,
                              color: '#0f172a',
                              lineHeight: 1.25,
                            }}
                          >
                            {company.companyName.trim() ||
                              'Pathan Plumbing & Electrical Services'}
                          </div>
                          {(company.tagline.trim() || !company.companyName.trim()) && (
                            <div
                              style={{
                                fontSize: '12px',
                                fontWeight: 600,
                                color: '#334155',
                                marginBottom: '4px',
                              }}
                            >
                              {company.tagline.trim() ||
                                'All Plumbing, Sanitary & Electrical Contracting Works'}
                            </div>
                          )}
                          {(() => {
                            const ownerVal = company.ownerName.trim();
                            const rawPhone = company.phone.trim();
                            const phoneVal = /enter phone in my company tab/i.test(rawPhone)
                              ? ''
                              : rawPhone;
                            const rawAddress = company.address.trim();
                            const addressVal = /enter business address in my company tab/i.test(
                              rawAddress
                            )
                              ? ''
                              : rawAddress;
                            const gstinVal = company.gstin.trim();
                            if (!ownerVal && !phoneVal && !addressVal && !gstinVal) return null;
                            return (
                              <div style={{ fontSize: '12px', color: '#1e293b', lineHeight: 1.55 }}>
                                {ownerVal && (
                                  <div>
                                    <span style={{ fontWeight: 700, color: '#0f172a' }}>Owner: </span>
                                    {ownerVal}
                                  </div>
                                )}
                                {phoneVal && (
                                  <div>
                                    <span style={{ fontWeight: 700, color: '#0f172a' }}>Phone: </span>
                                    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                                      {phoneVal}
                                    </span>
                                  </div>
                                )}
                                {addressVal && (
                                  <div>
                                    <span style={{ fontWeight: 700, color: '#0f172a' }}>Address: </span>
                                    {addressVal}
                                  </div>
                                )}
                                {gstinVal && (
                                  <div>
                                    <span style={{ fontWeight: 700, color: '#0f172a' }}>GSTIN: </span>
                                    <span
                                      style={{
                                        fontFamily: "'JetBrains Mono', monospace",
                                        fontWeight: 600,
                                      }}
                                    >
                                      {gstinVal}
                                    </span>
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>

                        {/* Meta Box */}
                        <div
                          style={{
                            padding: '16px 20px',
                            backgroundColor: '#f8fafc',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            gap: '10px',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              borderBottom: '1px solid #cbd5e1',
                              paddingBottom: '6px',
                            }}
                          >
                            <span style={{ fontSize: '11px', fontWeight: 700, color: '#475569' }}>
                              INVOICE NO.
                            </span>
                            <span
                              style={{
                                fontSize: '14px',
                                fontWeight: 800,
                                color: '#0f172a',
                                fontFamily: "'JetBrains Mono', monospace",
                              }}
                            >
                              {activeInvoice.invoiceNo || 'INV-101'}
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              borderBottom: '1px solid #cbd5e1',
                              paddingBottom: '6px',
                            }}
                          >
                            <span style={{ fontSize: '11px', fontWeight: 700, color: '#475569' }}>
                              INVOICE DATE
                            </span>
                            <span
                              style={{
                                fontSize: '13px',
                                fontWeight: 700,
                                color: '#0f172a',
                                fontVariantNumeric: 'tabular-nums',
                              }}
                            >
                              {formatDisplayDate(activeInvoice.invoiceDate)}
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                            }}
                          >
                            <span style={{ fontSize: '11px', fontWeight: 700, color: '#475569' }}>
                              WORK STATUS
                            </span>
                            <span
                              style={{
                                ...getStatusBadgeInlineStyle(activeInvoice.workStatus),
                                fontSize: '11px',
                                fontWeight: 800,
                                padding: '3px 10px',
                                borderRadius: '4px',
                                textTransform: 'uppercase',
                              }}
                            >
                              {activeInvoice.workStatus}
                              {activeInvoice.workDonePercent !== undefined &&
                              activeInvoice.workDonePercent.trim() !== ''
                                ? ` (${parsePercent(activeInvoice.workDonePercent, 0)}%)`
                                : ''}
                            </span>
                          </div>
                          {activeInvoice.workDonePercent !== undefined &&
                            activeInvoice.workDonePercent.trim() !== '' && (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    fontSize: '10.5px',
                                    fontWeight: 700,
                                    color: '#334155',
                                  }}
                                >
                                  <span>WORK COMPLETED</span>
                                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                                    {parsePercent(activeInvoice.workDonePercent, 0)}%
                                  </span>
                                </div>
                                <div
                                  style={{
                                    width: '100%',
                                    height: '6px',
                                    backgroundColor: '#e2e8f0',
                                    borderRadius: '3px',
                                    overflow: 'hidden',
                                  }}
                                >
                                  <div
                                    style={{
                                      width: `${parsePercent(activeInvoice.workDonePercent, 0)}%`,
                                      height: '100%',
                                      backgroundColor:
                                        parsePercent(activeInvoice.workDonePercent, 0) >= 100
                                          ? '#059669'
                                          : '#0284c7',
                                    }}
                                  />
                                </div>
                              </div>
                            )}
                        </div>
                      </div>

                      {/* BILL TO Box */}
                      <div
                        style={{
                          padding: '14px 20px',
                          borderBottom: '1.5px solid #0f172a',
                          backgroundColor: '#ffffff',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '11px',
                            fontWeight: 800,
                            color: '#0f172a',
                            letterSpacing: '1px',
                            marginBottom: '6px',
                            borderBottom: '1px solid #e2e8f0',
                            paddingBottom: '4px',
                          }}
                        >
                          BILL TO
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: activeInvoice.siteAddress.trim()
                              ? '1.2fr 1fr'
                              : '1fr',
                            gap: '12px',
                            fontSize: '12.5px',
                            color: '#1e293b',
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '14px', color: '#0f172a' }}>
                              {activeInvoice.clientName.trim() || 'Client Name'}
                            </div>
                            {activeInvoice.clientPhone.trim() && (
                              <div style={{ marginTop: '2px', color: '#334155' }}>
                                <span style={{ fontWeight: 700 }}>Phone: </span>
                                <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                                  {activeInvoice.clientPhone.trim()}
                                </span>
                              </div>
                            )}
                          </div>
                          {activeInvoice.siteAddress.trim() && (
                            <div>
                              <span style={{ fontWeight: 700, color: '#0f172a' }}>
                                Site Address:{' '}
                              </span>
                              <span>{activeInvoice.siteAddress.trim()}</span>
                            </div>
                          )}
                        </div>
                        {(activeInvoice.workCategory?.trim() ||
                          activeInvoice.workTitle?.trim()) && (
                          <div
                            style={{
                              marginTop: '10px',
                              paddingTop: '8px',
                              borderTop: '1px solid #e2e8f0',
                              fontSize: '12px',
                              color: '#0f172a',
                            }}
                          >
                            <span style={{ fontWeight: 800, letterSpacing: '0.4px' }}>
                              WORK FOR:{' '}
                            </span>
                            <span style={{ fontWeight: 600 }}>
                              {[activeInvoice.workCategory?.trim(), activeInvoice.workTitle?.trim()]
                                .filter(Boolean)
                                .join(' — ')}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Bordered Invoice Table */}
                      <div style={{ padding: '16px 20px 10px 20px' }}>
                        <table
                          style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            fontSize: '12px',
                            border: '1px solid #0f172a',
                          }}
                        >
                          <thead>
                            <tr style={{ backgroundColor: '#1e293b', color: '#ffffff' }}>
                              <th
                                style={{
                                  padding: '9px 6px',
                                  border: '1px solid #0f172a',
                                  textAlign: 'center',
                                  width: '44px',
                                  fontWeight: 700,
                                }}
                              >
                                S.No
                              </th>
                              <th
                                style={{
                                  padding: '9px 10px',
                                  border: '1px solid #0f172a',
                                  textAlign: 'left',
                                  fontWeight: 700,
                                }}
                              >
                                Work / Material Description
                              </th>
                              <th
                                style={{
                                  padding: '9px 8px',
                                  border: '1px solid #0f172a',
                                  textAlign: 'center',
                                  width: '82px',
                                  fontWeight: 700,
                                }}
                              >
                                Type
                              </th>
                              <th
                                style={{
                                  padding: '9px 8px',
                                  border: '1px solid #0f172a',
                                  textAlign: 'right',
                                  width: '78px',
                                  fontWeight: 700,
                                }}
                              >
                                Qty / Days
                              </th>
                              <th
                                style={{
                                  padding: '9px 8px',
                                  border: '1px solid #0f172a',
                                  textAlign: 'right',
                                  width: '92px',
                                  fontWeight: 700,
                                }}
                              >
                                Rate (₹)
                              </th>
                              <th
                                style={{
                                  padding: '9px 10px',
                                  border: '1px solid #0f172a',
                                  textAlign: 'right',
                                  width: '108px',
                                  fontWeight: 700,
                                }}
                              >
                                Amount (₹)
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {activeInvoice.items.map((item, idx) => {
                              const calc = computeLineItem(item);
                              return (
                                <tr
                                  key={item.id}
                                  style={{
                                    backgroundColor: idx % 2 === 1 ? '#f8fafc' : '#ffffff',
                                  }}
                                >
                                  <td
                                    style={{
                                      padding: '9px 6px',
                                      border: '1px solid #cbd5e1',
                                      textAlign: 'center',
                                      fontVariantNumeric: 'tabular-nums',
                                      color: '#334155',
                                    }}
                                  >
                                    {idx + 1}
                                  </td>
                                  <td
                                    style={{
                                      padding: '9px 10px',
                                      border: '1px solid #cbd5e1',
                                      color: '#0f172a',
                                      fontWeight: 500,
                                      wordBreak: 'break-word',
                                    }}
                                  >
                                    <div>{item.description.trim() || 'Work / material item'}</div>
                                    {calc.completionPct < 100 && (
                                      <div
                                        style={{
                                          fontSize: '10.5px',
                                          color: '#0369a1',
                                          fontWeight: 700,
                                          marginTop: '2px',
                                        }}
                                      >
                                        Work Completed: {calc.completionPct}%
                                        {calc.baseAmount > 0
                                          ? ` (of ₹${formatINR(calc.baseAmount)})`
                                          : ''}
                                      </div>
                                    )}
                                  </td>
                                  <td
                                    style={{
                                      padding: '9px 8px',
                                      border: '1px solid #cbd5e1',
                                      textAlign: 'center',
                                      fontWeight: 700,
                                      color: item.type === 'Labour' ? '#1e40af' : '#475569',
                                    }}
                                  >
                                    {item.type}
                                  </td>
                                  <td
                                    style={{
                                      padding: '9px 8px',
                                      border: '1px solid #cbd5e1',
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                      color: calc.isFixed ? '#475569' : '#0f172a',
                                      fontWeight: calc.isFixed ? 600 : 400,
                                    }}
                                  >
                                    {calc.isFixed ? 'Fixed' : formatQty(item.qty)}
                                  </td>
                                  <td
                                    style={{
                                      padding: '9px 8px',
                                      border: '1px solid #cbd5e1',
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                      color: '#0f172a',
                                    }}
                                  >
                                    {formatINR(calc.rate)}
                                  </td>
                                  <td
                                    style={{
                                      padding: '9px 10px',
                                      border: '1px solid #cbd5e1',
                                      textAlign: 'right',
                                      fontWeight: 700,
                                      fontVariantNumeric: 'tabular-nums',
                                      color: '#0f172a',
                                    }}
                                  >
                                    {formatINR(calc.lineAmount)}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {/* Payment Summary Box (Right-aligned) */}
                      <div
                        style={{
                          padding: '10px 20px 16px 20px',
                          display: 'flex',
                          justifyContent: 'flex-end',
                        }}
                      >
                        <div
                          style={{
                            width: '310px',
                            border: '1.5px solid #0f172a',
                            fontSize: '12.5px',
                          }}
                        >
                          {totals.hasPartialCompletion &&
                            totals.fullContractSubtotal > totals.subtotal && (
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  padding: '6px 12px',
                                  borderBottom: '1px solid #cbd5e1',
                                  backgroundColor: '#f8fafc',
                                  fontSize: '11.5px',
                                }}
                              >
                                <span style={{ color: '#475569', fontWeight: 600 }}>
                                  Full Contract Value
                                </span>
                                <span
                                  style={{
                                    fontVariantNumeric: 'tabular-nums',
                                    fontWeight: 600,
                                    color: '#475569',
                                  }}
                                >
                                  ₹{formatINR(totals.fullContractSubtotal)}
                                </span>
                              </div>
                            )}

                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              padding: '7px 12px',
                              borderBottom: '1px solid #cbd5e1',
                            }}
                          >
                            <span style={{ color: '#334155', fontWeight: 600 }}>
                              {totals.hasPartialCompletion ? 'Subtotal (Work Done)' : 'Subtotal'}
                            </span>
                            <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>
                              ₹{formatINR(totals.subtotal)}
                            </span>
                          </div>

                          {totals.discountAmount > 0 && (
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '7px 12px',
                                borderBottom: '1px solid #cbd5e1',
                              }}
                            >
                              <span style={{ color: '#334155', fontWeight: 600 }}>
                                Discount
                                {activeInvoice.discountMode === 'percent'
                                  ? ` (${parseNum(activeInvoice.discountValue)}%)`
                                  : ''}
                              </span>
                              <span
                                style={{
                                  fontVariantNumeric: 'tabular-nums',
                                  fontWeight: 700,
                                  color: '#b91c1c',
                                }}
                              >
                                - ₹{formatINR(totals.discountAmount)}
                              </span>
                            </div>
                          )}

                          {activeInvoice.gstEnabled && (
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '7px 12px',
                                borderBottom: '1px solid #cbd5e1',
                              }}
                            >
                              <span style={{ color: '#334155', fontWeight: 600 }}>
                                GST ({totals.gstRate}%)
                              </span>
                              <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>
                                ₹{formatINR(totals.gstAmount)}
                              </span>
                            </div>
                          )}

                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              padding: '9px 12px',
                              backgroundColor: '#0f172a',
                              color: '#ffffff',
                              fontWeight: 800,
                              fontSize: '14px',
                            }}
                          >
                            <span>Grand Total (₹)</span>
                            <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                              ₹{formatINR(totals.grandTotal)}
                            </span>
                          </div>

                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              padding: '7px 12px',
                              borderBottom: '1px solid #cbd5e1',
                              backgroundColor: '#ecfdf5',
                              color: '#065f46',
                              fontWeight: 700,
                            }}
                          >
                            <span>Total Paid / Received (₹)</span>
                            <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                              ₹{formatINR(totals.totalPaid)}
                            </span>
                          </div>

                          {(() => {
                            const hasAdvanceCredit = totals.totalPaid > totals.grandTotal;
                            const advanceCreditAmount = Math.max(
                              0,
                              totals.totalPaid - totals.grandTotal
                            );
                            const isPaidInFull =
                              totals.balanceDue <= 0 &&
                              totals.grandTotal > 0 &&
                              !hasAdvanceCredit;
                            return (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '10px 12px',
                                    borderBottom: hasAdvanceCredit ? '1px solid #cbd5e1' : 'none',
                                    backgroundColor:
                                      isPaidInFull || hasAdvanceCredit ? '#d1fae5' : '#fef3c7',
                                    color:
                                      isPaidInFull || hasAdvanceCredit ? '#065f46' : '#92400e',
                                    fontWeight: 800,
                                    fontSize: '14px',
                                  }}
                                >
                                  <span>
                                    {isPaidInFull ? 'Balance Due (PAID)' : 'Balance Due (₹)'}
                                  </span>
                                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                                    ₹{formatINR(hasAdvanceCredit ? 0 : Math.max(0, totals.balanceDue))}
                                  </span>
                                </div>
                                {hasAdvanceCredit && (
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      padding: '8px 12px',
                                      backgroundColor: '#ecfdf5',
                                      color: '#047857',
                                      fontWeight: 800,
                                      fontSize: '13px',
                                    }}
                                  >
                                    <span>Advance Credit (₹)</span>
                                    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                                      ₹{formatINR(advanceCreditAmount)}
                                    </span>
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Payment History Table */}
                      <div style={{ padding: '4px 20px 18px 20px' }}>
                        <div
                          style={{
                            fontSize: '11px',
                            fontWeight: 800,
                            color: '#0f172a',
                            letterSpacing: '0.8px',
                            marginBottom: '6px',
                          }}
                        >
                          PAYMENT HISTORY
                        </div>
                        <table
                          style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            fontSize: '11.5px',
                            border: '1px solid #cbd5e1',
                          }}
                        >
                          <thead>
                            <tr style={{ backgroundColor: '#f1f5f9', color: '#0f172a' }}>
                              <th
                                style={{
                                  padding: '6px 10px',
                                  border: '1px solid #cbd5e1',
                                  textAlign: 'left',
                                  width: '110px',
                                  fontWeight: 700,
                                }}
                              >
                                Date
                              </th>
                              <th
                                style={{
                                  padding: '6px 10px',
                                  border: '1px solid #cbd5e1',
                                  textAlign: 'left',
                                  width: '90px',
                                  fontWeight: 700,
                                }}
                              >
                                Mode
                              </th>
                              <th
                                style={{
                                  padding: '6px 10px',
                                  border: '1px solid #cbd5e1',
                                  textAlign: 'left',
                                  fontWeight: 700,
                                }}
                              >
                                Note
                              </th>
                              <th
                                style={{
                                  padding: '6px 10px',
                                  border: '1px solid #cbd5e1',
                                  textAlign: 'right',
                                  width: '120px',
                                  fontWeight: 700,
                                }}
                              >
                                Amount (₹)
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {activeInvoice.payments.length === 0 ? (
                              <tr>
                                <td
                                  colSpan={4}
                                  style={{
                                    padding: '8px 10px',
                                    textAlign: 'center',
                                    color: '#64748b',
                                    fontStyle: 'italic',
                                  }}
                                >
                                  No payments recorded yet.
                                </td>
                              </tr>
                            ) : (
                              activeInvoice.payments.map((pay) => (
                                <tr key={pay.id}>
                                  <td
                                    style={{
                                      padding: '6px 10px',
                                      border: '1px solid #cbd5e1',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {formatDisplayDate(pay.date)}
                                  </td>
                                  <td
                                    style={{
                                      padding: '6px 10px',
                                      border: '1px solid #cbd5e1',
                                      fontWeight: 700,
                                    }}
                                  >
                                    {pay.mode}
                                  </td>
                                  <td
                                    style={{
                                      padding: '6px 10px',
                                      border: '1px solid #cbd5e1',
                                    }}
                                  >
                                    {pay.note || 'Payment Received'}
                                  </td>
                                  <td
                                    style={{
                                      padding: '6px 10px',
                                      border: '1px solid #cbd5e1',
                                      textAlign: 'right',
                                      fontWeight: 700,
                                      fontVariantNumeric: 'tabular-nums',
                                      color: '#065f46',
                                    }}
                                  >
                                    ₹{formatINR(parseNum(pay.amount))}
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>

                      {/* Spacer to push Footer cleanly to bottom of A4 sheet */}
                      <div style={{ flex: 1 }} />

                      {/* Footer: Terms & Conditions + Authorized Signatory */}
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.45fr 1fr',
                          borderTop: '1.5px solid #0f172a',
                          backgroundColor: '#f8fafc',
                        }}
                      >
                        <div
                          style={{
                            padding: '14px 20px',
                            borderRight: '1.5px solid #0f172a',
                          }}
                        >
                          <div
                            style={{
                              fontSize: '11px',
                              fontWeight: 800,
                              color: '#0f172a',
                              letterSpacing: '0.6px',
                              marginBottom: '4px',
                            }}
                          >
                            TERMS &amp; CONDITIONS
                          </div>
                          <div
                            style={{
                              fontSize: '10.5px',
                              color: '#334155',
                              lineHeight: 1.55,
                              whiteSpace: 'pre-line',
                            }}
                          >
                            {activeInvoice.terms.trim() || DEFAULT_TERMS}
                          </div>
                        </div>

                        <div
                          style={{
                            padding: '14px 20px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ fontSize: '11px', fontWeight: 700, color: '#334155' }}>
                            For {effectiveCompanyName}
                          </div>
                          <div style={{ width: '100%', paddingTop: '44px' }}>
                            <div
                              style={{
                                borderTop: '1.5px solid #0f172a',
                                paddingTop: '5px',
                                fontSize: '11px',
                                fontWeight: 800,
                                color: '#0f172a',
                              }}
                            >
                              Authorized Signatory
                            </div>
                            {company.ownerName.trim() && (
                              <div style={{ fontSize: '10.5px', color: '#475569' }}>
                                {company.ownerName.trim()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══ ACTION BUTTONS CLEANLY BELOW A4 PREVIEW (NO OVERLAP) ═══ */}
            <div className="no-print w-full flex flex-col items-center gap-3 pt-1">
              <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloadingPdf}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-[#0B192C] hover:bg-[#162B48] disabled:bg-slate-400 text-white text-sm font-bold shadow-sm cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {isDownloadingPdf ? 'Generating PDF...' : 'Download / Print PDF Invoice'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-bold cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print A4</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Invoice Summary on WhatsApp</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-sky-700 cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy WhatsApp Summary Text</span>
                    </>
                  )}
                </button>
                {pdfNotice && (
                  <span className="font-semibold text-sky-700">{pdfNotice}</span>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Dedicated 5 Hinglish Blogs & FAQs (Hidden on Print) */}
      <div className="no-print max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6">
        <SeoSection
          data={CORPORATE_INVOICE_SEO_DATA}
          onNavigate={onNavigate}
          onScrollToTool={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </div>
    </div>
  );
}
