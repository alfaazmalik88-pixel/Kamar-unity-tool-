import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { exportHighResolutionPdf } from '../../../utils/pdfExportEngine';
import {
  startRazorpayCheckout,
  type RazorpayPaymentReceipt,
} from '../../../utils/razorpayCheckout';
import WhatsAppShareButton from '../../../components/common/WhatsAppShareButton';
import DateInputDDMMYYYY from '../../../components/common/DateInputDDMMYYYY';
import { numberToIndianWords } from '../utils/gstCalculations';
import {
  Plus,
  Trash2,
  Download,
  Printer,
  FileText,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Building2,
  Calendar,
  Sparkles,
  HelpCircle,
  Receipt,
  RotateCcw,
  Save,
  FolderOpen,
  FileDown,
  Upload,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  ShieldCheck,
  Eye,
  Crown,
  Lock,
  X,
} from 'lucide-react';

interface GstBillTheme {
  id: number;
  name: string;
  subtitle: string;
  isFree: boolean;
  price: number;
  primaryColor: string;
  accentColor: string;
  bgColor: string;
  borderColor: string;
}

const GST_BILL_THEMES: GstBillTheme[] = [
  { id: 1, name: 'Theme 1 (₹19)', subtitle: 'Classic Black & White Tax Invoice', isFree: false, price: 19, primaryColor: '#111827', accentColor: '#374151', bgColor: '#ffffff', borderColor: '#111827' },
  { id: 2, name: 'Theme 2 (₹19)', subtitle: 'Royal Maroon & Gold GST Bill', isFree: false, price: 19, primaryColor: '#7f1d1d', accentColor: '#b45309', bgColor: '#fffbeb', borderColor: '#b45309' },
  { id: 3, name: 'Theme 3 (₹19)', subtitle: 'Corporate Navy & Amber Invoice', isFree: false, price: 19, primaryColor: '#1e3a8a', accentColor: '#d97706', bgColor: '#f8fafc', borderColor: '#1d4ed8' },
  { id: 4, name: 'Theme 4 (₹19)', subtitle: 'Emerald Business Vyapar Bill', isFree: false, price: 19, primaryColor: '#064e3b', accentColor: '#059669', bgColor: '#f0fdf4', borderColor: '#059669' },
  { id: 5, name: 'Theme 5 (₹19)', subtitle: 'Imperial Purple & Gold Tax Bill', isFree: false, price: 19, primaryColor: '#581c87', accentColor: '#ca8a04', bgColor: '#faf5ff', borderColor: '#7e22ce' },
  { id: 6, name: 'Theme 6 (₹19)', subtitle: 'Saffron Traders Royal Invoice', isFree: false, price: 19, primaryColor: '#9a3412', accentColor: '#ea580c', bgColor: '#fff7ed', borderColor: '#ea580c' },
  { id: 7, name: 'Theme 7 (₹19)', subtitle: 'Teal Executive GST Bill', isFree: false, price: 19, primaryColor: '#134e4a', accentColor: '#0d9488', bgColor: '#f0fdfa', borderColor: '#0d9488' },
  { id: 8, name: 'Theme 8 (₹19)', subtitle: 'Crimson Gold Showroom Invoice', isFree: false, price: 19, primaryColor: '#881337', accentColor: '#d97706', bgColor: '#fff1f2', borderColor: '#be123c' },
  { id: 9, name: 'Theme 9 (₹19)', subtitle: 'Golden Sandstone Heritage Bill', isFree: false, price: 19, primaryColor: '#78350f', accentColor: '#b45309', bgColor: '#fefce8', borderColor: '#ca8a04' },
  { id: 10, name: 'Theme 10 (₹19)', subtitle: 'Royal Indigo & Silver Invoice', isFree: false, price: 19, primaryColor: '#312e81', accentColor: '#4f46e5', bgColor: '#eef2ff', borderColor: '#4338ca' },
  { id: 11, name: 'Theme 11 (₹19)', subtitle: 'Peacock Blue Commercial Bill', isFree: false, price: 19, primaryColor: '#0c4a6e', accentColor: '#0284c7', bgColor: '#f0f9ff', borderColor: '#0284c7' },
  { id: 12, name: 'Theme 12 (₹19)', subtitle: 'Magenta Jewellers Royal Bill', isFree: false, price: 19, primaryColor: '#701a75', accentColor: '#c026d3', bgColor: '#fdf4ff', borderColor: '#a21caf' },
  { id: 13, name: 'Theme 13 (₹19)', subtitle: 'Olive & Bronze Enterprise Bill', isFree: false, price: 19, primaryColor: '#365314', accentColor: '#a16207', bgColor: '#f7fee7', borderColor: '#4d7c0f' },
  { id: 14, name: 'Theme 14 (₹19)', subtitle: 'Ruby Red & Gold Wholesale Bill', isFree: false, price: 19, primaryColor: '#9f1239', accentColor: '#d97706', bgColor: '#fff1f2', borderColor: '#e11d48' },
  { id: 15, name: 'Theme 15 (₹19)', subtitle: 'Midnight Slate & Gold Pro Bill', isFree: false, price: 19, primaryColor: '#0f172a', accentColor: '#d97706', bgColor: '#f8fafc', borderColor: '#334155' },
  { id: 16, name: 'Theme 16 (₹19)', subtitle: 'Terracotta & Amber Retail Bill', isFree: false, price: 19, primaryColor: '#7c2d12', accentColor: '#d97706', bgColor: '#fff7ed', borderColor: '#c2410c' },
  { id: 17, name: 'Theme 17 (₹19)', subtitle: 'Banarasi Red & Zari Gold Bill', isFree: false, price: 19, primaryColor: '#991b1b', accentColor: '#b45309', bgColor: '#fef2f2', borderColor: '#b91c1c' },
  { id: 18, name: 'Theme 18 (₹19)', subtitle: 'Turquoise & Gold Modern Bill', isFree: false, price: 19, primaryColor: '#155e75', accentColor: '#d97706', bgColor: '#ecfeff', borderColor: '#0891b2' },
  { id: 19, name: 'Theme 19 (₹19)', subtitle: 'Imperial Plum & Gold Right Pillar', isFree: false, price: 19, primaryColor: '#581c87', accentColor: '#d97706', bgColor: '#faf5ff', borderColor: '#b45309' },
  { id: 20, name: 'Theme 20 (₹19)', subtitle: 'Mughal Ivory & Ruby Royal Bill', isFree: false, price: 19, primaryColor: '#7f1d1d', accentColor: '#b45309', bgColor: '#fefce8', borderColor: '#b45309' },
];

export interface InvoiceItem {
  id: string;
  description: string;
  hsn: string;
  qty: number | string;
  rate: number | string;
  gstRate: number;
}

export interface SavedInvoice {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  businessName: string;
  businessGstin: string;
  businessAddress: string;
  businessPhone: string;
  customerName: string;
  customerGstin: string;
  customerPhone: string;
  customerAddress: string;
  items: InvoiceItem[];
  supplyType?: 'intra' | 'inter';
  subtotal: number;
  totalTax: number;
  grandTotal: number;
  savedAt: string;
}

import { GST_INVOICE_FAQS } from './SEOMetadata';

const faqs = GST_INVOICE_FAQS;

export function GSTInvoiceApp() {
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

  // Business Details
  const [businessName, setBusinessName] = useState('Sharma General Store');
  const [businessGstin, setBusinessGstin] = useState('07AAAAA0000A1Z5');
  const [businessAddress, setBusinessAddress] = useState('Shop No. 12, Main Market, New Delhi');
  const [businessPhone, setBusinessPhone] = useState('9876543210');
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-001');
  const [invoiceDate, setInvoiceDate] = useState(getTodayLocalIso);

  // Customer Details
  const [customerName, setCustomerName] = useState('Rahul Verma');
  const [customerGstin, setCustomerGstin] = useState('');
  const [customerPhone, setCustomerPhone] = useState('9812345678');
  const [customerAddress, setCustomerAddress] = useState('Laxmi Nagar, Delhi');
  const [supplyType, setSupplyType] = useState<'intra' | 'inter'>('intra');

  // Items State
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'Basmati Rice (5kg)', hsn: '1006', qty: 2, rate: 450, gstRate: 5 },
    { id: '2', description: 'Mustard Oil (1L)', hsn: '1514', qty: 3, rate: 160, gstRate: 5 },
  ]);

  // Saved Invoices list (stored in localStorage)
  const [savedInvoices, setSavedInvoices] = useState<SavedInvoice[]>(() => {
    try {
      const stored = localStorage.getItem('gstcalc_saved_invoices');
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    return [];
  });

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sanitizeDecimalInput = (value: string): string => {
    const cleaned = value.replace(/[^0-9.]/g, '').replace(/^0+(?=\d)/, '');
    const firstDot = cleaned.indexOf('.');
    if (firstDot === -1) return cleaned;
    return cleaned.slice(0, firstDot + 1) + cleaned.slice(firstDot + 1).replace(/\./g, '');
  };

  // 20 GST Bill Themes State (Theme 1 Free, Themes 2-20 Paid ₹49)
  const [selectedThemeId, setSelectedThemeId] = useState<number>(1);
  const [unlockedThemes, setUnlockedThemes] = useState<number[]>([]);
  const [showUnlockModal, setShowUnlockModal] = useState<boolean>(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [paymentError, setPaymentError] = useState<string>('');
  const [paymentReceipt, setPaymentReceipt] = useState<RazorpayPaymentReceipt | null>(null);
  const [previewScale, setPreviewScale] = useState<number>(1);

  const previewContainerRef = useRef<HTMLDivElement>(null);
  const scaleWrapperRef = useRef<HTMLDivElement>(null);
  const invoiceSheetRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const checkoutAbortRef = useRef<AbortController | null>(null);

  const activeTheme = GST_BILL_THEMES.find(t => t.id === selectedThemeId) || GST_BILL_THEMES[0];
  const isThemeUnlocked = activeTheme.isFree || unlockedThemes.includes(activeTheme.id);

  const [sheetHeight, setSheetHeight] = useState<number>(1123);

  useEffect(() => {
    const updateScale = () => {
      if (previewContainerRef.current) {
        const w = previewContainerRef.current.clientWidth;
        if (w > 0 && w < 794) {
          setPreviewScale(w / 794);
        } else {
          setPreviewScale(1);
        }
      }
      if (invoiceSheetRef.current) {
        setSheetHeight(Math.max(1123, invoiceSheetRef.current.scrollHeight || 1123));
      }
    };
    updateScale();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateScale);
      if (previewContainerRef.current) ro.observe(previewContainerRef.current);
      if (invoiceSheetRef.current) ro.observe(invoiceSheetRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      ro?.disconnect();
    };
  }, [selectedThemeId, items, businessName, businessAddress, customerName, customerAddress]);

  // Show inline notification toast
  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sync saved invoices to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gstcalc_saved_invoices', JSON.stringify(savedInvoices));
    } catch {
      // ignore
    }
  }, [savedInvoices]);

  // Calculations
  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now().toString(), description: '', hsn: '', qty: 1, rate: 0, gstRate: 18 },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    } else {
      showToast('Kam se kam 1 item bill me hona zaroori hai.', 'error');
    }
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map(item => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.rate) || 0),
    0
  );

  const totalTax = items.reduce((sum, item) => {
    const itemTotal = (Number(item.qty) || 0) * (Number(item.rate) || 0);
    return sum + itemTotal * ((Number(item.gstRate) || 0) / 100);
  }, 0);

  const grandTotal = subtotal + totalTax;

  // Save current bill to Local Storage (No cloud needed)
  const handleSaveInvoice = () => {
    if (!customerName.trim() && !businessName.trim()) {
      showToast('Kripya Dukan ya Grahak ka naam daalein!', 'error');
      return;
    }

    const newInvoice: SavedInvoice = {
      id: 'inv_' + Date.now(),
      invoiceNumber: invoiceNumber.trim() || `INV-${Date.now().toString().slice(-4)}`,
      invoiceDate,
      businessName,
      businessGstin,
      businessAddress,
      businessPhone,
      customerName,
      customerGstin,
      customerPhone,
      customerAddress,
      items: JSON.parse(JSON.stringify(items)),
      supplyType,
      subtotal,
      totalTax,
      grandTotal,
      savedAt: new Date().toLocaleString('en-IN'),
    };

    setSavedInvoices(prev => {
      // Check if this invoice number already exists to update it
      const existingIdx = prev.findIndex(inv => inv.invoiceNumber.toLowerCase() === newInvoice.invoiceNumber.toLowerCase());
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = newInvoice;
        return updated;
      }
      return [newInvoice, ...prev];
    });

    showToast(`✓ Bill #${newInvoice.invoiceNumber} safalta-purvak device me save ho gaya!`, 'success');
  };

  // Load a previously saved bill
  const handleLoadInvoice = (inv: SavedInvoice) => {
    setInvoiceNumber(inv.invoiceNumber);
    setInvoiceDate(inv.invoiceDate || getTodayLocalIso());
    setBusinessName(inv.businessName || '');
    setBusinessGstin(inv.businessGstin || '');
    setBusinessAddress(inv.businessAddress || '');
    setBusinessPhone(inv.businessPhone || '');
    setCustomerName(inv.customerName || '');
    setCustomerGstin(inv.customerGstin || '');
    setCustomerPhone(inv.customerPhone || '');
    setCustomerAddress(inv.customerAddress || '');
    setSupplyType(inv.supplyType === 'inter' ? 'inter' : 'intra');
    if (inv.items && inv.items.length > 0) {
      setItems(inv.items);
    }
    showToast(`Bill #${inv.invoiceNumber} load ho gaya!`, 'info');
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  // Delete saved bill (2-step inline confirmation)
  const handleConfirmDeleteSavedInvoice = (id: string, invNum: string) => {
    setSavedInvoices(prev => prev.filter(inv => inv.id !== id));
    setPendingDeleteId(null);
    showToast(`Bill #${invNum} delete ho gaya`, 'info');
  };

  // Start fresh new blank bill
  const handleNewInvoice = () => {
    setInvoiceNumber(`INV-${new Date().getFullYear()}-${String(savedInvoices.length + 1).padStart(3, '0')}`);
    setInvoiceDate(getTodayLocalIso());
    setCustomerName('');
    setCustomerGstin('');
    setCustomerPhone('');
    setCustomerAddress('');
    setSupplyType('intra');
    setItems([
      { id: Date.now().toString(), description: '', hsn: '', qty: 1, rate: 0, gstRate: 18 },
    ]);
    showToast('Naya blank bill taiyar hai!', 'info');
  };

  // Download all saved bills backup as JSON file (Permanent offline copy)
  const handleDownloadBackup = () => {
    if (savedInvoices.length === 0) {
      showToast('Pehle kam se kam 1 bill save karein!', 'error');
      return;
    }
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(savedInvoices, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `GST_Bills_Backup_${getTodayLocalIso()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Backup JSON file download ho gayi!', 'success');
  };

  // Restore bills from JSON file
  const handleRestoreBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed)) {
          setSavedInvoices(parsed);
          showToast(`✓ ${parsed.length} Saved Bills safalta-purvak restore ho gaye!`, 'success');
        } else {
          showToast('Invalid backup file format.', 'error');
        }
      } catch {
        showToast('Backup file padhne me truti aayi.', 'error');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Full A4 Professional Client-side PDF Generation Function
  const generatePDF = () => {
    try {
      setIsGenerating(true);
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // 1. Full A4 Professional Border
      doc.setDrawColor(200, 205, 215);
      doc.setLineWidth(0.4);
      doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

      // 2. Official Header Badge
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'bold');
      doc.text('TAX INVOICE', 12, 14);
      doc.text('ORIGINAL FOR RECIPIENT', pageWidth - 55, 14);

      doc.setDrawColor(226, 232, 240);
      doc.line(8, 17, pageWidth - 8, 17);

      // 3. Business Header (Left)
      doc.setFontSize(16);
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.text(businessName || 'MY BUSINESS', 12, 25);

      doc.setFontSize(8.5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(`GSTIN: ${businessGstin || 'URP'}`, 12, 30);
      const sellerAddrLines = doc.splitTextToSize(`Address: ${businessAddress || '-'}`, 120);
      doc.text(sellerAddrLines.slice(0, 2), 12, 34);
      const phoneY = sellerAddrLines.length > 1 ? 42 : 38;
      if (businessPhone) doc.text(`Phone: ${businessPhone}`, 12, phoneY);

      // 4. Invoice Details Box (Right)
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(`Invoice No:`, 140, 25);
      doc.setFont('helvetica', 'bold');
      doc.text(`${invoiceNumber || '-'}`, 165, 25);

      doc.setFont('helvetica', 'normal');
      doc.text(`Invoice Date:`, 140, 30);
      doc.setFont('helvetica', 'bold');
      doc.text(`${formatDateDDMMYYYY(invoiceDate) || '-'}`, 165, 30);

      doc.setFont('helvetica', 'normal');
      doc.text(`Supply Type:`, 140, 35);
      doc.setFont('helvetica', 'bold');
      doc.text(supplyType === 'inter' ? 'Inter-State (IGST)' : 'Intra-State', 165, 35);

      const headerBottomY = Math.max(44, phoneY + 4);
      doc.line(8, headerBottomY, pageWidth - 8, headerBottomY);

      // 5. Billed To (Customer Details)
      let custY = headerBottomY + 6;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text('Billed To (Customer Details):', 12, custY);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      custY += 5;
      doc.text(`Customer Name: ${customerName || 'Cash Sale'}`, 12, custY);
      if (customerPhone) {
        custY += 4;
        doc.text(`Phone: ${customerPhone}`, 12, custY);
      }
      if (customerGstin) {
        custY += 4;
        doc.text(`Customer GSTIN: ${customerGstin}`, 12, custY);
      }
      custY += 4;
      const custAddrLines = doc.splitTextToSize(`Address: ${customerAddress || '-'}`, pageWidth - 26);
      doc.text(custAddrLines.slice(0, 2), 12, custY);
      const tableStartY = custY + (custAddrLines.length > 1 ? 8 : 5);

      // 6. Items Table
      const tableRows = items.map((item, index) => {
        const taxable = (Number(item.qty) || 0) * (Number(item.rate) || 0);
        const taxAmount = taxable * ((Number(item.gstRate) || 0) / 100);
        return [
          index + 1,
          item.description || '-',
          item.hsn || '-',
          Number(item.qty) || 0,
          `Rs. ${(Number(item.rate) || 0).toFixed(2)}`,
          `${item.gstRate}%`,
          `Rs. ${(taxable + taxAmount).toFixed(2)}`
        ];
      });

      const isCompact = tableRows.length > 7;
      autoTable(doc, {
        startY: tableStartY,
        margin: { left: 10, right: 10, bottom: 38 },
        head: [['#', 'Item Description', 'HSN', 'Qty', 'Rate', 'GST', 'Total Amount']],
        body: tableRows,
        theme: 'grid',
        headStyles: {
          fillColor: [30, 41, 59],
          textColor: [255, 255, 255],
          fontSize: isCompact ? 7.5 : 8.5,
          halign: 'left'
        },
        styles: {
          fontSize: isCompact ? 7.5 : 8.5,
          cellPadding: isCompact ? 1.8 : 2.8,
        },
        columnStyles: {
          0: { halign: 'center', cellWidth: 10 },
          3: { halign: 'center', cellWidth: 15 },
          4: { halign: 'right', cellWidth: 25 },
          5: { halign: 'center', cellWidth: 18 },
          6: { halign: 'right', cellWidth: 30 }
        }
      });

      // 7. Totals & Tax Split (move to new page if items extend near footer)
      const bottomBoxY = pageHeight - 32;
      let finalY = (doc as any).lastAutoTable?.finalY ? (doc as any).lastAutoTable.finalY + 7 : 140;
      if (finalY > bottomBoxY - 34) {
        doc.addPage();
        doc.setDrawColor(200, 205, 215);
        doc.setLineWidth(0.4);
        doc.rect(8, 8, pageWidth - 16, pageHeight - 16);
        finalY = 20;
      }

      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(`Taxable Subtotal:`, 132, finalY);
      doc.text(`Rs. ${subtotal.toFixed(2)}`, pageWidth - 14, finalY, { align: 'right' });

      if (supplyType === 'inter') {
        doc.text(`IGST (Inter-State):`, 132, finalY + 5);
        doc.text(`Rs. ${totalTax.toFixed(2)}`, pageWidth - 14, finalY + 5, { align: 'right' });
      } else {
        const cgst = totalTax / 2;
        const sgst = totalTax / 2;
        doc.text(`CGST (Central Tax):`, 132, finalY + 5);
        doc.text(`Rs. ${cgst.toFixed(2)}`, pageWidth - 14, finalY + 5, { align: 'right' });

        doc.text(`SGST (State Tax):`, 132, finalY + 10);
        doc.text(`Rs. ${sgst.toFixed(2)}`, pageWidth - 14, finalY + 10, { align: 'right' });
      }

      const dividerY = supplyType === 'inter' ? finalY + 8 : finalY + 13;
      doc.setDrawColor(210, 215, 220);
      doc.line(132, dividerY, pageWidth - 10, dividerY);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text(`Grand Total:`, 132, dividerY + 6);
      doc.text(`Rs. ${grandTotal.toFixed(2)}`, pageWidth - 14, dividerY + 6, { align: 'right' });

      // Amount in Words on left side
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      const wordsLines = doc.splitTextToSize(`In Words: ${numberToIndianWords(grandTotal)}`, 112);
      doc.text(wordsLines.slice(0, 3), 12, finalY + 2);

      // 8. Bottom Fixed Footer & Authorized Signatory
      doc.setDrawColor(226, 232, 240);
      doc.line(8, bottomBoxY, pageWidth - 8, bottomBoxY);

      // Terms & Conditions
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text('Terms & Conditions:', 12, bottomBoxY + 5);
      doc.text('1. Goods once sold will not be taken back or exchanged.', 12, bottomBoxY + 9);
      doc.text('2. Computer generated invoice created via FastUtility (viralclipai.in)', 12, bottomBoxY + 13);

      // Authorized Signatory Block
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      doc.text(`For ${businessName || 'Business'}:`, pageWidth - 65, bottomBoxY + 6);
      doc.setFont('helvetica', 'bold');
      doc.text('Authorized Signatory', pageWidth - 65, bottomBoxY + 20);

      doc.save(`${invoiceNumber || 'bill'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      window.print();
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadRoyalPDF = async () => {
    if (!invoiceSheetRef.current) {
      generatePDF();
      return;
    }
    setIsGenerating(true);

    try {
      await exportHighResolutionPdf({
        element: invoiceSheetRef.current,
        fileName: `${invoiceNumber || 'gst-bill'}-theme-${selectedThemeId}.pdf`,
        backgroundColor: activeTheme.bgColor,
        targetWidthPx: 794,
        fitSinglePageA4: true,
      });
      showToast(`✓ GST Bill Theme #${selectedThemeId} HD PDF Downloaded!`, 'success');
    } catch {
      generatePDF();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleThemeDownloadClick = () => {
    if (isThemeUnlocked) {
      downloadRoyalPDF();
      return;
    }
    setPaymentError('');
    setPaymentReceipt(null);
    setShowUnlockModal(true);
  };

  const handleCloseUnlockModal = () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
      checkoutAbortRef.current = null;
    }
    setIsProcessingPayment(false);
    setPaymentError('');
    setShowUnlockModal(false);
    if (paymentReceipt) {
      setPaymentReceipt(null);
    }
  };

  const handleConfirmThemeUnlock = async () => {
    if (checkoutAbortRef.current) {
      checkoutAbortRef.current.abort();
    }
    const controller = new AbortController();
    checkoutAbortRef.current = controller;

    setPaymentError('');
    setIsProcessingPayment(true);

    await startRazorpayCheckout({
      amountInr: 19,
      productName: `GST Invoice PDF — ${activeTheme.name}`,
      description: 'Official Watermark-Free GST Tax Invoice A4 PDF',
      signal: controller.signal,
      onSuccess: (receipt) => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
        setPaymentReceipt(receipt);
        setUnlockedThemes((prev) =>
          prev.includes(selectedThemeId) ? prev : [...prev, selectedThemeId]
        );
        showToast(`✓ Payment Verified (${receipt.paymentId}) — Downloading GST PDF...`, 'success');
        setTimeout(() => {
          downloadRoyalPDF();
        }, 120);
      },
      onDismiss: () => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
      },
      onError: (message) => {
        checkoutAbortRef.current = null;
        setIsProcessingPayment(false);
        setPaymentError(message);
        showToast(message, 'error');
      },
    });
  };

  const handlePrint = () => {
    if (isThemeUnlocked) {
      window.print();
      return;
    }
    setPaymentError('');
    setPaymentReceipt(null);
    setShowUnlockModal(true);
  };

  const handleResetSample = () => {
    setBusinessName('Sharma General Store');
    setBusinessGstin('07AAAAA0000A1Z5');
    setBusinessAddress('Shop No. 12, Main Market, New Delhi');
    setBusinessPhone('9876543210');
    setInvoiceNumber(`INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`);
    setCustomerName('Rahul Verma');
    setCustomerGstin('');
    setCustomerPhone('9812345678');
    setCustomerAddress('Laxmi Nagar, Delhi');
    setSupplyType('intra');
    setItems([
      { id: '1', description: 'Basmati Rice (5kg)', hsn: '1006', qty: 2, rate: 450, gstRate: 5 },
      { id: '2', description: 'Mustard Oil (1L)', hsn: '1514', qty: 3, rate: 160, gstRate: 5 },
    ]);
    showToast('Sample Demo Invoice Load Ho Gaya', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-3 sm:py-6 px-2 sm:px-6">

      {/* Hidden file input for JSON restore */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleRestoreBackup}
        accept=".json"
        className="hidden"
      />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2 border border-slate-700">
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : toastMessage.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          ) : (
            <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="text-center space-y-1 sm:space-y-2 no-print">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>100% Offline Device Storage • Koi Cloud Server Nahi (Data Private)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 flex items-center justify-center gap-2">
            <FileText className="text-blue-600 w-6 h-6 sm:w-8 sm:h-8" />
            <span>GST Bill Maker &amp; Invoice Generator</span>
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm">
            Vyapariyon ke liye aasan GST bill maker: Saman ka naam, dar aur GST daalein, bill save karein aur A4 PDF download karein.
          </p>
        </div>

        {/* Google AdSense Top Slot (Hidden until filled) */}
        <div className="adsense-slot-wrapper no-print" data-slot-key="gst-invoice-top" aria-hidden="true">
          <ins
            className="adsbygoogle hidden"
            data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
            data-ad-slot="gst-invoice-top"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>

        {/* Form Container (Mobile Optimized) */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200 p-3.5 sm:p-6 space-y-4 sm:space-y-6 no-print">
          {/* Header Action Row: New Bill & Reset Sample */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-b pb-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wide flex items-center gap-1.5">
                <Receipt className="w-4 h-4 text-blue-600" />
                <span>GST Tax Invoice Form</span>
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">

              <button
                type="button"
                onClick={handleNewInvoice}
                className="flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-2.5 py-1.5 rounded-lg transition"
                title="Create a new blank bill"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>+ Naya Bill</span>
              </button>
              <button
                type="button"
                onClick={handleResetSample}
                className="text-[11px] text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg transition"
                title="Load demo data"
              >
                <RotateCcw className="w-3 h-3" /> Sample
              </button>
            </div>
          </div>

          {/* Business & Invoice Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b pb-5">
            {/* Seller Details */}
            <div className="space-y-2.5">
              <h2 className="font-bold text-slate-700 text-xs sm:text-sm uppercase tracking-wide flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>Apni Dukan / Seller Details</span>
              </h2>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Dukan / Business Name *</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={e => setBusinessName(e.target.value)}
                  placeholder="Business / Shop Name"
                  className="w-full border rounded-lg p-2 text-xs sm:text-sm font-semibold bg-slate-50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Seller GSTIN (वैकल्पिक)</label>
                  <input
                    type="text"
                    maxLength={15}
                    value={businessGstin}
                    onChange={e => setBusinessGstin(e.target.value.toUpperCase())}
                    placeholder="07AAAAA0000A1Z5"
                    className="w-full border rounded-lg p-2 text-xs sm:text-sm font-mono-numbers uppercase bg-slate-50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Phone Number (फोन नंबर)</label>
                  <input
                    type="tel"
                    value={businessPhone}
                    onChange={e => setBusinessPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full border rounded-lg p-2 text-xs sm:text-sm font-mono-numbers bg-slate-50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Address (दुकान का पता)</label>
                <input
                  type="text"
                  value={businessAddress}
                  onChange={e => setBusinessAddress(e.target.value)}
                  placeholder="Shop No., Market, City, State"
                  className="w-full border rounded-lg p-2 text-xs sm:text-sm bg-slate-50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Customer & Invoice Meta */}
            <div className="space-y-2.5">
              <h2 className="font-bold text-slate-700 text-xs sm:text-sm uppercase tracking-wide flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Customer &amp; Bill Details</span>
              </h2>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Invoice No. (बिल नंबर)</label>
                  <input
                    type="text"
                    value={invoiceNumber}
                    onChange={e => setInvoiceNumber(e.target.value)}
                    placeholder="INV-2026-001"
                    className="w-full border rounded-lg p-2 text-xs sm:text-sm font-bold bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    Date (DD-MM-YYYY)
                  </label>
                  <DateInputDDMMYYYY
                    value={invoiceDate}
                    onChange={setInvoiceDate}
                    ariaLabel="Invoice Date in DD-MM-YYYY format"
                    className="w-full border rounded-lg p-2 text-xs sm:text-sm bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Customer Name (ग्राहक का नाम) *</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    placeholder="Grahak ka naam"
                    className="w-full border rounded-lg p-2 text-xs sm:text-sm font-semibold bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Customer Phone (वैकल्पिक)</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={e => setCustomerPhone(e.target.value)}
                    placeholder="9812345678"
                    className="w-full border rounded-lg p-2 text-xs sm:text-sm font-mono-numbers bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Customer GSTIN (B2B ke liye)</label>
                  <input
                    type="text"
                    maxLength={15}
                    value={customerGstin}
                    onChange={e => setCustomerGstin(e.target.value.toUpperCase())}
                    placeholder="Optional for B2C"
                    className="w-full border rounded-lg p-2 text-xs font-mono-numbers uppercase bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Customer Address (पता)</label>
                  <input
                    type="text"
                    value={customerAddress}
                    onChange={e => setCustomerAddress(e.target.value)}
                    placeholder="City, State"
                    className="w-full border rounded-lg p-2 text-xs bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Tax Supply Type (CGST+SGST ya IGST)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSupplyType('intra')}
                    className={`py-1.5 px-2.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      supplyType === 'intra'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Intra-State (CGST + SGST)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSupplyType('inter')}
                    className={`py-1.5 px-2.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      supplyType === 'inter'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Inter-State (IGST)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Item List (Saman ka Naam, HSN, Rate, GST) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-700 text-xs sm:text-sm uppercase tracking-wide flex items-center gap-1.5">
                <Receipt className="w-4 h-4 text-blue-600" />
                <span>Items / Products (सामान का नाम व दर)</span>
              </h2>
              <span className="text-xs text-slate-500 font-semibold">{items.length} items</span>
            </div>

            {/* Mobile View: Cards Layout */}
            <div className="space-y-2.5 md:hidden">
              {items.map((item, index) => {
                const itemTotal = (Number(item.qty) || 0) * (Number(item.rate) || 0);
                const itemTax = itemTotal * ((Number(item.gstRate) || 0) / 100);
                return (
                  <div
                    key={item.id}
                    className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-2.5 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                        Item #{index + 1}
                      </span>
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-rose-500 hover:text-rose-700 p-1 flex items-center gap-1 text-xs font-semibold"
                        >
                          <Trash2 size={14} /> <span>Hatao</span>
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                        Item Name (सामान का नाम) *
                      </label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={e => updateItem(item.id, 'description', e.target.value)}
                        placeholder="e.g. Basmati Rice, Mustard Oil, Cable"
                        className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium bg-white focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-0.5">HSN Code</label>
                        <input
                          type="text"
                          value={item.hsn}
                          onChange={e => updateItem(item.id, 'hsn', e.target.value)}
                          placeholder="e.g. 1006"
                          className="w-full border border-slate-300 rounded-lg p-1.5 text-xs text-center font-mono-numbers bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-0.5">GST Rate %</label>
                        <select
                          value={item.gstRate}
                          onChange={e => updateItem(item.id, 'gstRate', Number(e.target.value))}
                          className="w-full border border-slate-300 rounded-lg p-1.5 text-xs font-bold text-center bg-white"
                        >
                          <option value={0}>0%</option>
                          <option value={3}>3%</option>
                          <option value={5}>5%</option>
                          <option value={12}>12%</option>
                          <option value={18}>18%</option>
                          <option value={28}>28%</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-0.5">Quantity (मात्रा)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={item.qty}
                          onChange={e => {
                            updateItem(item.id, 'qty', sanitizeDecimalInput(e.target.value));
                          }}
                          onBlur={() => {
                            const parsed = Number(item.qty);
                            updateItem(item.id, 'qty', !Number.isFinite(parsed) || parsed <= 0 ? 1 : parsed);
                          }}
                          placeholder="Qty"
                          className="w-full border border-slate-300 rounded-lg p-1.5 text-xs font-bold text-center bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-0.5">Rate ₹ (प्रति यूनिट)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={item.rate}
                          onFocus={() => {
                            if (item.rate === 0 || item.rate === '0') {
                              updateItem(item.id, 'rate', '');
                            }
                          }}
                          onChange={e => {
                            updateItem(item.id, 'rate', sanitizeDecimalInput(e.target.value));
                          }}
                          onBlur={() => {
                            const parsed = Number(item.rate);
                            updateItem(item.id, 'rate', !Number.isFinite(parsed) || parsed < 0 ? 0 : parsed);
                          }}
                          placeholder="0"
                          className="w-full border border-slate-300 rounded-lg p-1.5 text-xs font-bold text-right font-mono-numbers bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                      <span className="text-slate-600">Tax: Rs. {itemTax.toFixed(2)}</span>
                      <span className="font-extrabold text-blue-900 font-mono-numbers">
                        Item Total: Rs. {(itemTotal + itemTax).toFixed(2)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table View (Screens >= 768px) */}
            <div className="hidden md:block overflow-x-auto">
              <div className="space-y-2">
                <div className="grid grid-cols-12 gap-2 text-xs font-bold uppercase text-slate-600 bg-slate-100 p-2 rounded">
                  <span className="col-span-1 text-center">#</span>
                  <span className="col-span-4">Item Description</span>
                  <span className="col-span-2">HSN</span>
                  <span className="col-span-1 text-center">Qty</span>
                  <span className="col-span-2 text-right">Rate (Rs.)</span>
                  <span className="col-span-1 text-center">GST</span>
                  <span className="col-span-1 text-center">Action</span>
                </div>

                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-2 items-center bg-slate-50 p-2 rounded border border-slate-200"
                  >
                    <span className="col-span-1 text-center font-bold text-xs text-slate-400">
                      {index + 1}
                    </span>
                    <input
                      type="text"
                      value={item.description}
                      onChange={e => updateItem(item.id, 'description', e.target.value)}
                      placeholder="Item Name"
                      className="col-span-4 border rounded p-1.5 text-xs bg-white font-medium"
                    />
                    <input
                      type="text"
                      value={item.hsn}
                      onChange={e => updateItem(item.id, 'hsn', e.target.value)}
                      placeholder="HSN"
                      className="col-span-2 border rounded p-1.5 text-xs bg-white font-mono-numbers text-center"
                    />
                    <input
                      type="text"
                      inputMode="decimal"
                      value={item.qty}
                      onChange={e => {
                        updateItem(item.id, 'qty', sanitizeDecimalInput(e.target.value));
                      }}
                      onBlur={() => {
                        const parsed = Number(item.qty);
                        updateItem(item.id, 'qty', !Number.isFinite(parsed) || parsed <= 0 ? 1 : parsed);
                      }}
                      placeholder="Qty"
                      className="col-span-1 border rounded p-1.5 text-xs bg-white font-bold text-center"
                    />
                    <input
                      type="text"
                      inputMode="decimal"
                      value={item.rate}
                      onFocus={() => {
                        if (item.rate === 0 || item.rate === '0') {
                          updateItem(item.id, 'rate', '');
                        }
                      }}
                      onChange={e => {
                        updateItem(item.id, 'rate', sanitizeDecimalInput(e.target.value));
                      }}
                      onBlur={() => {
                        const parsed = Number(item.rate);
                        updateItem(item.id, 'rate', !Number.isFinite(parsed) || parsed < 0 ? 0 : parsed);
                      }}
                      placeholder="0"
                      className="col-span-2 border rounded p-1.5 text-xs bg-white font-bold text-right font-mono-numbers"
                    />
                    <select
                      value={item.gstRate}
                      onChange={e => updateItem(item.id, 'gstRate', Number(e.target.value))}
                      className="col-span-1 border rounded p-1.5 text-xs bg-white font-bold text-center"
                    >
                      <option value={0}>0%</option>
                      <option value={3}>3%</option>
                      <option value={5}>5%</option>
                      <option value={12}>12%</option>
                      <option value={18}>18%</option>
                      <option value={28}>28%</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="col-span-1 text-rose-500 hover:text-rose-700 flex justify-center p-1"
                      title="Delete item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={addItem}
              className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 pt-1"
            >
              <Plus size={16} /> <span>Naya Item Jodein (Add Another Item Row)</span>
            </button>
          </div>

          {/* Totals & Action Buttons: SAVE BILL, DOWNLOAD PDF, PRINT */}
          <div className="border-t pt-4 space-y-4">
            {/* Calculation summary */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <div className="text-xs sm:text-sm space-y-1 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 flex-1">
                <p className="flex justify-between gap-4">
                  <span>Subtotal (Taxable):</span>{' '}
                  <span className="font-semibold text-slate-800 font-mono-numbers">
                    Rs. {subtotal.toFixed(2)}
                  </span>
                </p>
                <p className="flex justify-between gap-4">
                  <span>Total GST:</span>{' '}
                  <span className="font-semibold text-slate-800 font-mono-numbers">
                    Rs. {totalTax.toFixed(2)}
                  </span>
                </p>
                <p className="flex justify-between gap-4 text-base font-extrabold text-blue-900 border-t border-slate-200 pt-1">
                  <span>Grand Total:</span>{' '}
                  <span className="font-mono-numbers">Rs. {grandTotal.toFixed(2)}</span>
                </p>
              </div>

              {/* Action Buttons: Save, PDF, Print */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 shrink-0">
                {/* 1. SAVE BILL BUTTON (Local device offline storage - no cloud) */}
                <button
                  type="button"
                  onClick={handleSaveInvoice}
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition shadow-sm active:scale-95 cursor-pointer"
                  title="Apne browser me bill save karein"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Bill (सेव करें)</span>
                </button>

                {/* 2. DOWNLOAD PDF */}
                <button
                  type="button"
                  onClick={handleThemeDownloadClick}
                  disabled={isGenerating}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition shadow-sm active:scale-95 cursor-pointer disabled:opacity-50"
                  title="Download standard A4 GST invoice PDF"
                >
                  {isThemeUnlocked ? <Download className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  <span>
                    {isGenerating
                      ? 'Generating...'
                      : isThemeUnlocked
                      ? 'Download Clean PDF'
                      : 'Unlock Royal PDF (₹19)'}
                  </span>
                </button>

                {/* 3. PRINT A4 */}
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition border border-slate-300"
                  title="Print directly or save as PDF"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print A4</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Razorpay Standard Checkout Modal for ₹19 GST Invoice PDF */}
        {showUnlockModal && (
          <div
            onClick={handleCloseUnlockModal}
            className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4 no-print"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-amber-300 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-amber-500 shrink-0" />
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {paymentReceipt ? 'Payment Successful!' : 'Unlock GST Bill Theme — ₹19 (Paid)'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseUnlockModal}
                  aria-label="Close modal"
                  title="Close"
                  className="p-2 -m-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 active:bg-slate-200 cursor-pointer transition shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {paymentReceipt ? (
                <div className="space-y-3">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-900 space-y-1.5">
                    <p className="font-extrabold text-sm text-emerald-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Payment Verified — Clean GST PDF Download Started
                    </p>
                    <p>
                      <strong>Payment ID:</strong>{' '}
                      <span className="font-mono font-bold">{paymentReceipt.paymentId}</span>
                    </p>
                    {paymentReceipt.orderId && (
                      <p>
                        <strong>Order ID:</strong>{' '}
                        <span className="font-mono">{paymentReceipt.orderId}</span>
                      </p>
                    )}
                    <p>
                      <strong>Amount Paid:</strong> ₹{paymentReceipt.amountInr} INR
                    </p>
                    <p>
                      <strong>Date:</strong> {paymentReceipt.paidAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={downloadRoyalPDF}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-extrabold text-xs rounded-xl cursor-pointer transition"
                  >
                    {isGenerating ? 'Preparing PDF...' : 'Download Clean GST PDF Again'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowUnlockModal(false);
                      setPaymentReceipt(null);
                    }}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl cursor-pointer transition"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 space-y-1">
                    <p>
                      <strong>Selected Theme:</strong> {activeTheme.name} — {activeTheme.subtitle}
                    </p>
                    <p>• Both <strong>Theme 1 (Classic Black &amp; White)</strong> and <strong>All 19 Colorful Royal Themes</strong> are <strong>₹19 Only</strong>.</p>
                    <p>• Pay ₹19 via Razorpay (UPI, Cards, NetBanking) with no login required to download a 100% watermark-free GST tax invoice PDF.</p>
                  </div>

                  {paymentError && (
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-700 font-semibold flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <span>{paymentError}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={isProcessingPayment}
                      onClick={handleConfirmThemeUnlock}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-extrabold text-sm rounded-xl cursor-pointer transition"
                    >
                      {isProcessingPayment
                        ? 'Opening Razorpay Checkout...'
                        : 'Pay ₹19 & Download Clean GST PDF'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseUnlockModal}
                      className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 cursor-pointer transition"
                    >
                      Close / Continue Editing
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* --- 20 ROYAL GST BILL THEMES CONTROLLER & LIVE A4 PREVIEW --- */}
        <div className="flex flex-col items-center w-full space-y-3">
          <div
            className="no-print w-full"
            style={{
              maxWidth: '794px',
              backgroundColor: '#1e293b',
              border: '2px solid #f59e0b',
              borderRadius: '14px',
              padding: '12px 16px',
              color: '#ffffff',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setSelectedThemeId(p => (p <= 1 ? GST_BILL_THEMES.length : p - 1))}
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
                    backgroundColor: activeTheme.primaryColor,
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
                  <Crown className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>
                    {activeTheme.id}/20 — {activeTheme.subtitle}
                  </span>
                  {isThemeUnlocked ? (
                    <span style={{ backgroundColor: '#16a34a', padding: '1px 7px', borderRadius: '6px', fontSize: '10.5px' }}>UNLOCKED</span>
                  ) : (
                    <span style={{ backgroundColor: '#d97706', padding: '1px 7px', borderRadius: '6px', fontSize: '10.5px' }}>₹19</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedThemeId(p => (p >= GST_BILL_THEMES.length ? 1 : p + 1))}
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

              <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={() => {
                    if (!isThemeUnlocked) {
                      setPaymentError('');
                      setPaymentReceipt(null);
                      setShowUnlockModal(true);
                      return;
                    }
                    generatePDF();
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                    padding: '9px 12px',
                    backgroundColor: '#0f172a',
                    color: '#fde68a',
                    border: '1px solid #f59e0b',
                    borderRadius: '9px',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                  className="flex-1 sm:flex-none"
                  title="Download Classic Vector GST Bill PDF"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>{isThemeUnlocked ? 'Classic PDF' : 'Classic (₹19)'}</span>
                </button>

                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleThemeDownloadClick}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    padding: '9px 16px',
                    backgroundColor: isThemeUnlocked ? '#16a34a' : '#d97706',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '9px',
                    fontSize: '13px',
                    fontWeight: 900,
                    cursor: 'pointer',
                  }}
                  className="flex-1 sm:flex-none"
                >
                  {isThemeUnlocked ? <Download className="w-4 h-4 shrink-0" /> : <Lock className="w-4 h-4 shrink-0" />}
                  <span>
                    {isGenerating
                      ? 'Downloading...'
                      : isThemeUnlocked
                      ? 'Download Clean GST PDF'
                      : 'Unlock GST Bill PDF (₹19)'}
                  </span>
                </button>
              </div>
            </div>

            {/* Slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#fde68a', whiteSpace: 'nowrap' }}>
                Slide 20 Royal GST Themes:
              </span>
              <input
                type="range"
                min={1}
                max={GST_BILL_THEMES.length}
                value={selectedThemeId}
                onChange={e => setSelectedThemeId(Number(e.target.value))}
                style={{ width: '100%', cursor: 'pointer', accentColor: '#f59e0b' }}
              />
            </div>

            {/* 20 Quick Theme Buttons (1 B&W + 👑 2..20) — Responsive 5 cols on mobile, 10 on desktop */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
              {GST_BILL_THEMES.map(tpl => {
                const active = tpl.id === selectedThemeId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedThemeId(tpl.id)}
                    style={{
                      padding: '5px 2px',
                      borderRadius: '6px',
                      fontSize: '10.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      border: active ? '2px solid #fde68a' : '1px solid #475569',
                      backgroundColor: active ? tpl.primaryColor : '#0f172a',
                      color: active ? '#fde68a' : '#ffffff',
                      textAlign: 'center',
                    }}
                    title={`${tpl.name}: ${tpl.subtitle}`}
                  >
                    {tpl.id === 1 ? '1 B&W' : `👑 ${tpl.id}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live A4 GST Tax Invoice Sheet (794px x 1123px) with Exact Mobile Fit & Zero Overflow */}
          <div
            ref={previewContainerRef}
            className="a4-preview-outer w-full max-w-[794px] overflow-hidden flex flex-col items-center"
            onContextMenu={e => e.preventDefault()}
            onCopy={e => e.preventDefault()}
            onCut={e => e.preventDefault()}
            onDragStart={e => e.preventDefault()}
          >
            <div
              style={{
                width: `${Math.floor(794 * previewScale)}px`,
                height: `${Math.ceil(Math.max(1123, sheetHeight) * previewScale)}px`,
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
                  ref={invoiceSheetRef}
                  className="a4-print-sheet"
                  onContextMenu={e => e.preventDefault()}
                  onCopy={e => e.preventDefault()}
                  onCut={e => e.preventDefault()}
                  onDragStart={e => e.preventDefault()}
                  style={{
                    position: 'relative',
                    width: '794px',
                    minWidth: '794px',
                    minHeight: '1123px',
                    backgroundColor: activeTheme.bgColor,
                    boxShadow: '0 4px 30px rgba(0,0,0,0.35)',
                    borderRadius: '4px',
                    padding: '24px',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                  }}
                >
                {/* Semi-Transparent Diagonal Watermark Overlay (Hidden once unlocked) */}
                {!isThemeUnlocked && (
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
                    {[0, 1, 2].map(idx => (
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
                        ROYAL PREVIEW ONLY • UNLOCK FOR ₹19
                      </div>
                    ))}
                  </div>
                )}

                {/* Inner Framed A4 GST Invoice */}
                <div
                  style={{
                    border: `3px double ${activeTheme.borderColor}`,
                    minHeight: '1072px',
                    padding: '24px 28px',
                    boxSizing: 'border-box',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    {/* Top Header */}
                    <div
                      style={{
                        backgroundColor: activeTheme.primaryColor,
                        color: '#ffffff',
                        padding: '18px 22px',
                        borderRadius: '8px',
                        borderBottom: `4px solid ${activeTheme.accentColor}`,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '16px',
                        marginBottom: '18px',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '11px', fontWeight: 800, color: '#fde68a', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                          GST TAX INVOICE • ORIGINAL FOR RECIPIENT
                        </div>
                        <h2 style={{ fontSize: '24px', fontWeight: 900, marginTop: '4px', letterSpacing: '0.5px', overflowWrap: 'anywhere' }}>
                          {businessName || 'YOUR BUSINESS NAME'}
                        </h2>
                        <div style={{ fontSize: '12px', color: '#e2e8f0', marginTop: '4px', overflowWrap: 'anywhere' }}>
                          {businessAddress || '-'}
                        </div>
                        <div style={{ fontSize: '12px', color: '#fde68a', fontWeight: 700, marginTop: '4px', overflowWrap: 'anywhere' }}>
                          GSTIN: {businessGstin || 'URP'} &nbsp;|&nbsp; Phone: {businessPhone || '-'}
                        </div>
                      </div>

                      <div style={{ flexShrink: 0, textAlign: 'right', backgroundColor: 'rgba(255,255,255,0.12)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.25)' }}>
                        <div style={{ fontSize: '11px', color: '#fde68a', fontWeight: 700 }}>INVOICE NO.</div>
                        <div style={{ fontSize: '15px', fontWeight: 900, color: '#ffffff' }}>{invoiceNumber || '-'}</div>
                        <div style={{ fontSize: '11px', color: '#fde68a', fontWeight: 700, marginTop: '6px' }}>DATE</div>
                        <div style={{ fontSize: '13px', fontWeight: 800, color: '#ffffff' }}>{formatDateDDMMYYYY(invoiceDate) || '-'}</div>
                      </div>
                    </div>

                    {/* Billed To Box */}
                    <div
                      style={{
                        backgroundColor: activeTheme.bgColor,
                        border: `1.5px solid ${activeTheme.borderColor}`,
                        borderRadius: '8px',
                        padding: '12px 16px',
                        marginBottom: '18px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '16px',
                        fontSize: '12.5px',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '11px', fontWeight: 800, color: activeTheme.primaryColor, textTransform: 'uppercase', marginBottom: '3px' }}>
                          Billed To (Customer Details)
                        </div>
                        <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', overflowWrap: 'anywhere' }}>
                          {customerName || 'Cash Customer'}
                        </div>
                        <div style={{ color: '#475569', marginTop: '2px', overflowWrap: 'anywhere' }}>
                          Address: {customerAddress || '-'}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        {customerPhone && (
                          <div style={{ fontWeight: 700, color: '#1e293b' }}>Phone: {customerPhone}</div>
                        )}
                        {customerGstin && (
                          <div style={{ fontWeight: 700, color: activeTheme.primaryColor, marginTop: '4px' }}>
                            Customer GSTIN: {customerGstin}
                          </div>
                        )}
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#475569', marginTop: customerPhone || customerGstin ? '4px' : '0' }}>
                          Supply: {supplyType === 'inter' ? 'Inter-State (IGST)' : 'Intra-State (CGST + SGST)'}
                        </div>
                      </div>
                    </div>

                    {/* Items Table */}
                    <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '20px' }}>
                      <thead>
                        <tr style={{ backgroundColor: activeTheme.primaryColor, color: '#ffffff' }}>
                          <th style={{ padding: '8px 6px 10px', textAlign: 'center', border: `1px solid ${activeTheme.borderColor}`, width: '36px' }}>#</th>
                          <th style={{ padding: '8px 10px 10px', textAlign: 'left', border: `1px solid ${activeTheme.borderColor}` }}>Item Description</th>
                          <th style={{ padding: '8px 6px 10px', textAlign: 'center', border: `1px solid ${activeTheme.borderColor}`, width: '72px' }}>HSN</th>
                          <th style={{ padding: '8px 6px 10px', textAlign: 'center', border: `1px solid ${activeTheme.borderColor}`, width: '52px' }}>Qty</th>
                          <th style={{ padding: '8px 8px 10px', textAlign: 'right', border: `1px solid ${activeTheme.borderColor}`, width: '92px' }}>Rate (₹)</th>
                          <th style={{ padding: '8px 6px 10px', textAlign: 'center', border: `1px solid ${activeTheme.borderColor}`, width: '62px' }}>GST %</th>
                          <th style={{ padding: '8px 8px 10px', textAlign: 'right', border: `1px solid ${activeTheme.borderColor}`, width: '110px' }}>Total (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item, idx) => {
                          const taxable = (Number(item.qty) || 0) * (Number(item.rate) || 0);
                          const taxAmt = taxable * ((Number(item.gstRate) || 0) / 100);
                          return (
                            <tr key={item.id} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : activeTheme.bgColor }}>
                              <td style={{ padding: '8px 6px', textAlign: 'center', border: '1px solid #cbd5e1', fontWeight: 700 }}>{idx + 1}</td>
                              <td style={{ padding: '8px 10px', border: '1px solid #cbd5e1', fontWeight: 600, color: '#0f172a', overflowWrap: 'anywhere', wordBreak: 'break-word' }}>{item.description || '-'}</td>
                              <td style={{ padding: '8px 6px', textAlign: 'center', border: '1px solid #cbd5e1', overflowWrap: 'anywhere' }}>{item.hsn || '-'}</td>
                              <td style={{ padding: '8px 6px', textAlign: 'center', border: '1px solid #cbd5e1', fontWeight: 700 }}>{Number(item.qty) || 0}</td>
                              <td style={{ padding: '8px 8px', textAlign: 'right', border: '1px solid #cbd5e1' }}>₹{(Number(item.rate) || 0).toFixed(2)}</td>
                              <td style={{ padding: '8px 6px', textAlign: 'center', border: '1px solid #cbd5e1', fontWeight: 700 }}>{item.gstRate}%</td>
                              <td style={{ padding: '8px 8px', textAlign: 'right', border: '1px solid #cbd5e1', fontWeight: 800, color: '#0f172a' }}>₹{(taxable + taxAmt).toFixed(2)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>

                    {/* Amount in Words & Tax Breakdown Box */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                      <div
                        style={{
                          flex: 1,
                          backgroundColor: activeTheme.bgColor,
                          border: `1.5px solid ${activeTheme.borderColor}`,
                          borderRadius: '8px',
                          padding: '10px 14px',
                          fontSize: '12px',
                          color: '#334155',
                          lineHeight: 1.45,
                        }}
                      >
                        <div style={{ fontSize: '10.5px', fontWeight: 800, color: activeTheme.primaryColor, textTransform: 'uppercase', marginBottom: '4px' }}>
                          Amount Chargeable (In Words)
                        </div>
                        <div style={{ fontWeight: 700, color: '#0f172a', fontStyle: 'italic' }}>
                          {numberToIndianWords(grandTotal)}
                        </div>
                      </div>

                      <div
                        style={{
                          width: '300px',
                          flexShrink: 0,
                          backgroundColor: activeTheme.bgColor,
                          border: `2px solid ${activeTheme.borderColor}`,
                          borderRadius: '8px',
                          padding: '12px 16px',
                          fontSize: '12.5px',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span style={{ color: '#475569', fontWeight: 700 }}>Taxable Subtotal:</span>
                          <span style={{ fontWeight: 800, color: '#0f172a' }}>₹{subtotal.toFixed(2)}</span>
                        </div>
                        {supplyType === 'inter' ? (
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                            <span style={{ color: '#475569', fontWeight: 700 }}>IGST (Inter-State):</span>
                            <span style={{ fontWeight: 700, color: '#0f172a' }}>₹{totalTax.toFixed(2)}</span>
                          </div>
                        ) : (
                          <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                              <span style={{ color: '#475569', fontWeight: 700 }}>CGST (Central Tax):</span>
                              <span style={{ fontWeight: 700, color: '#0f172a' }}>₹{(totalTax / 2).toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                              <span style={{ color: '#475569', fontWeight: 700 }}>SGST (State Tax):</span>
                              <span style={{ fontWeight: 700, color: '#0f172a' }}>₹{(totalTax / 2).toFixed(2)}</span>
                            </div>
                          </>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <span style={{ color: '#475569', fontWeight: 700 }}>Total GST Tax:</span>
                          <span style={{ fontWeight: 800, color: '#0f172a' }}>₹{totalTax.toFixed(2)}</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            borderTop: `2px solid ${activeTheme.borderColor}`,
                            paddingTop: '8px',
                            fontSize: '15px',
                            fontWeight: 900,
                            color: activeTheme.primaryColor,
                          }}
                        >
                          <span>Grand Total:</span>
                          <span>₹{grandTotal.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer & Signatory */}
                  <div
                    style={{
                      borderTop: `2px solid ${activeTheme.borderColor}`,
                      paddingTop: '14px',
                      marginTop: '20px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      gap: '16px',
                      fontSize: '11.5px',
                      color: '#475569',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, color: activeTheme.primaryColor, marginBottom: '3px' }}>
                        Terms &amp; Conditions:
                      </div>
                      <div>1. Goods once sold will not be taken back or exchanged.</div>
                      <div>2. Subject to local jurisdiction only.</div>
                    </div>
                    <div style={{ textAlign: 'right', maxWidth: '240px', flexShrink: 0 }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '26px', overflowWrap: 'anywhere' }}>
                        For {businessName || 'Authorized Business'}
                      </div>
                      <div style={{ fontWeight: 900, color: activeTheme.primaryColor, borderTop: `1px solid ${activeTheme.borderColor}`, paddingTop: '4px' }}>
                        Authorized Signatory
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>

          {/* Action Buttons Completely Below A4 Preview */}
          <div className="no-print w-full max-w-[794px] mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleThemeDownloadClick}
              className={`w-full sm:flex-1 py-3 px-4 rounded-xl font-extrabold text-sm text-white flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition cursor-pointer disabled:opacity-60 ${
                isThemeUnlocked
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {isThemeUnlocked ? <Download className="w-4 h-4 shrink-0" /> : <Lock className="w-4 h-4 shrink-0" />}
              <span>
                {isGenerating
                  ? 'Downloading...'
                  : isThemeUnlocked
                  ? 'Download Clean GST PDF'
                  : 'Unlock & Download GST PDF (₹19)'}
              </span>
            </button>

            <div className="w-full sm:flex-1">
              <WhatsAppShareButton fullWidth />
            </div>
          </div>
        </div>

        {/* --- SAVED INVOICES RECORD SECTION (Offline Storage - Cloud-Free) --- */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6 space-y-4 no-print">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3">
            <div>
              <div className="flex items-center gap-2">
                <FolderOpen className="w-5 h-5 text-emerald-600" />
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Aapke Save Kiye Gaye Bills (Offline Device Storage)
                </h2>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  {savedInvoices.length} Bills
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Isme koi cloud server nahi hai — aapka sara bill data aapke phone/browser me hi surakshit save hota hai.
              </p>
            </div>

            {/* Backup / Export Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-300 transition"
                title="Download JSON backup file to device"
              >
                <FileDown className="w-3.5 h-3.5 text-slate-600" />
                <span>Backup File</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-300 transition"
                title="Restore previously saved bills from backup file"
              >
                <Upload className="w-3.5 h-3.5 text-slate-600" />
                <span>Restore Backup</span>
              </button>
            </div>
          </div>

          {/* List of Saved Bills */}
          {savedInvoices.length === 0 ? (
            <div className="text-center py-6 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-2">
              <Save className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                Abhi koi bill save nahi hai
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Upar apna item, dar aur grahak ka naam daalkar <strong className="text-emerald-700">"Save Bill (सेव करें)"</strong> button dabayein. Bill yahan offline hamesha ke liye save ho jayega.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {savedInvoices.map(inv => (
                <div
                  key={inv.id}
                  className="bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-xl p-3 sm:p-3.5 transition flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-xs sm:text-sm text-slate-900 font-mono-numbers">
                          #{inv.invoiceNumber}
                        </span>
                        <span className="text-[10px] bg-slate-200 text-slate-700 font-medium px-1.5 py-0.2 rounded">
                          {formatDateDDMMYYYY(inv.invoiceDate)}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 mt-1">
                        Grahak: {inv.customerName || 'Cash Customer'}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Items: {inv.items?.length || 0} • {inv.savedAt}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] text-slate-500 block">Kul Rashi</span>
                      <span className="text-sm font-black text-blue-900 font-mono-numbers">
                        Rs. {(inv.grandTotal || 0).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Actions: Load / Edit, Delete */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                    <button
                      type="button"
                      onClick={() => handleLoadInvoice(inv)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-bold hover:underline"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Kholein &amp; Edit Karein</span>
                    </button>

                    {pendingDeleteId === inv.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleConfirmDeleteSavedInvoice(inv.id, inv.invoiceNumber)}
                          className="text-rose-600 hover:text-rose-800 font-bold cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="text-slate-500 hover:text-slate-700 font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(inv.id)}
                        className="flex items-center gap-1 text-rose-500 hover:text-rose-700 font-semibold cursor-pointer"
                        title="Bill delete karein"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hatao</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Google AdSense In-Feed Slot (Hidden until filled) */}
        <div className="adsense-slot-wrapper no-print" data-slot-key="gst-invoice-infeed" aria-hidden="true">
          <ins
            className="adsbygoogle hidden"
            data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
            data-ad-slot="gst-invoice-infeed"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>

        {/* FAQs Section */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4 sm:p-6 space-y-4 no-print">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <HelpCircle className="w-4 h-4 text-blue-600" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Frequently Asked Questions (GST Invoicing FAQs)
            </h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className={`border rounded-xl transition-all ${
                    isOpen ? 'border-blue-200 bg-blue-50/20' : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full text-left p-3 sm:p-3.5 flex items-center justify-between gap-3 font-semibold text-xs sm:text-sm text-slate-900"
                  >
                    <span className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">Q.</span>
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-3 sm:px-3.5 pb-3 sm:pb-3.5 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-blue-100/60 mt-1 pl-8">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
