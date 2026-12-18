import React, { useState, useEffect, useMemo, useRef } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import WhatsAppShareButton from '../../../components/common/WhatsAppShareButton';
import {
  BookOpen,
  Plus,
  Minus,
  Search,
  MessageCircle,
  Phone,
  Trash2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  Send,
  UserPlus,
  Receipt,
  FileSpreadsheet,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  X,
  History,
  Save,
  FileDown,
  Upload,
  Copy,
  ShieldCheck,
  Edit2,
  Edit3,
  Package,
  PlusCircle,
  MinusCircle,
  ShoppingBag,
  Layers,
  HelpCircle,
  Printer,
  Download,
} from 'lucide-react';
import { formatINR } from '../utils/gstCalculations';
import { KHATA_BOOK_FAQS } from './SEOMetadata';

export interface KhataItem {
  id: string;
  name: string;
  qty: number | string;
  rate: number | string;
  unit?: string;
}

export interface KhataTransaction {
  id: string;
  date: string;
  type: 'gave' | 'got'; // gave = udhar diya (debit), got = jama hua (credit)
  amount: number;
  note: string;
  billNo?: string;
  items?: KhataItem[];
}

export interface KhataCustomer {
  id: string;
  name: string;
  phone: string;
  address?: string;
  transactions: KhataTransaction[];
}

const INITIAL_CUSTOMERS: KhataCustomer[] = [
  {
    id: 'c1',
    name: 'Ramesh Patel (Patel Kirana)',
    phone: '9820112345',
    address: 'Shop No. 5, Main Market, Mumbai',
    transactions: [
      {
        id: 't1',
        date: '2026-10-15',
        type: 'gave',
        amount: 5500,
        note: '5 Bori Basmati Chawal (INV-102)',
        items: [
          { id: 'i1', name: 'Basmati Chawal', qty: 5, rate: 1100, unit: 'bori' },
        ],
      },
      { id: 't2', date: '2026-10-18', type: 'got', amount: 2000, note: 'UPI Cash Advance mila' },
    ],
  },
  {
    id: 'c2',
    name: 'Suresh Kumar Verma',
    phone: '9811223344',
    address: 'Laxmi Nagar, Delhi',
    transactions: [
      {
        id: 't3',
        date: '2026-10-10',
        type: 'gave',
        amount: 3200,
        note: 'Electrical fittings & LED lights',
        items: [
          { id: 'i2', name: 'LED Bulbs (9W)', qty: 10, rate: 120, unit: 'pcs' },
          { id: 'i3', name: 'Switch Socket Board', qty: 4, rate: 500, unit: 'pcs' },
        ],
      },
      {
        id: 't4',
        date: '2026-10-16',
        type: 'gave',
        amount: 1800,
        note: 'Ceiling Fan Wire Roll',
        items: [
          { id: 'i4', name: 'Copper Wire 1.5mm', qty: 2, rate: 900, unit: 'packet' },
        ],
      },
      { id: 't5', date: '2026-10-19', type: 'got', amount: 2500, note: 'Part payment cash mila' },
    ],
  },
  {
    id: 'c3',
    name: 'Pooja General Store',
    phone: '9899001122',
    address: 'Sector 14, Gurugram',
    transactions: [
      {
        id: 't6',
        date: '2026-10-01',
        type: 'gave',
        amount: 4000,
        note: 'Packaging boxes & tape rolls',
        items: [
          { id: 'i5', name: 'Brown Tape Rolls', qty: 20, rate: 50, unit: 'pcs' },
          { id: 'i6', name: 'Carton Boxes (M)', qty: 60, rate: 50, unit: 'pcs' },
        ],
      },
      { id: 't7', date: '2026-10-05', type: 'got', amount: 4000, note: 'Full payment chukta' },
    ],
  },
];

export function KhataBookApp() {
  const [customers, setCustomers] = useState<KhataCustomer[]>(() => {
    try {
      const saved = localStorage.getItem('gstcalc_khatabook_customers');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_CUSTOMERS;
  });

  const [shopName, setShopName] = useState<string>(() => {
    try {
      return localStorage.getItem('gstcalc_khatabook_shopname') || 'Sharma General Store';
    } catch {
      return 'Sharma General Store';
    }
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'pending' | 'settled'>('all');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem('gstcalc_khatabook_customers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed[0].id;
      }
    } catch {
      // fallback
    }
    return INITIAL_CUSTOMERS[0]?.id || null;
  });

  // Track currently expanded customer in the list (accordion)
  const [expandedCustomerId, setExpandedCustomerId] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem('gstcalc_khatabook_customers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed[0].id;
      }
    } catch {
      // fallback
    }
    return INITIAL_CUSTOMERS[0]?.id || null;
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

  // Modals state
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [newCustAddress, setNewCustAddress] = useState('');
  const [newCustOpeningBal, setNewCustOpeningBal] = useState<string>('');

  // Edit Customer Modal state
  const [isEditCustomerOpen, setIsEditCustomerOpen] = useState(false);
  const [editCustId, setEditCustId] = useState('');
  const [editCustName, setEditCustName] = useState('');
  const [editCustPhone, setEditCustPhone] = useState('');
  const [editCustAddress, setEditCustAddress] = useState('');

  // Transaction Modal state (Both Add & Edit)
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);
  const [editingTxId, setEditingTxId] = useState<string | null>(null);
  const [txCustomerId, setTxCustomerId] = useState<string>('');
  const [txType, setTxType] = useState<'gave' | 'got'>('gave');
  const [txAmount, setTxAmount] = useState<string>('');
  const [txNote, setTxNote] = useState<string>('');
  const [txDate, setTxDate] = useState<string>(getTodayLocalIso);
  const [txItems, setTxItems] = useState<KhataItem[]>([]);

  // Restore Modal state
  const [isRestoreModalOpen, setIsRestoreModalOpen] = useState(false);
  const [restoreJsonInput, setRestoreJsonInput] = useState('');
  const [restoreSelectedFileName, setRestoreSelectedFileName] = useState('');
  const [restoreError, setRestoreError] = useState<string | null>(null);

  // Toast & In-App Confirm Modal state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
  } | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Auto-save to localStorage with cross-key compatibility
  useEffect(() => {
    try {
      localStorage.setItem('gstcalc_khatabook_customers', JSON.stringify(customers));
      localStorage.setItem('gstcalc_khatabook_shopname', shopName);
      localStorage.setItem('billvyapar_khatabook_customers', JSON.stringify(customers));
      localStorage.setItem('billvyapar_khatabook_shopname', shopName);
    } catch {
      // ignore
    }
  }, [customers, shopName]);

  // Preview data when user pastes JSON or chooses a file in restore modal
  const restorePreview = useMemo(() => {
    if (!restoreJsonInput.trim()) return null;
    try {
      let clean = restoreJsonInput.trim();
      if (clean.startsWith('```json')) clean = clean.replace(/^```json/, '').replace(/```$/, '').trim();
      else if (clean.startsWith('```')) clean = clean.replace(/^```/, '').replace(/```$/, '').trim();
      const p = JSON.parse(clean);
      const list = Array.isArray(p.customers)
        ? p.customers
        : Array.isArray(p.parties)
        ? p.parties
        : Array.isArray(p.data)
        ? p.data
        : Array.isArray(p)
        ? p
        : p.backup && Array.isArray(p.backup.customers)
        ? p.backup.customers
        : null;

      if (list && list.length > 0) {
        let totalTxs = 0;
        list.forEach((c: any) => {
          if (Array.isArray(c.transactions)) totalTxs += c.transactions.length;
          else if (Array.isArray(c.entries)) totalTxs += c.entries.length;
        });
        return {
          customerCount: list.length,
          txCount: totalTxs,
          shopName: typeof p.shopName === 'string' ? p.shopName : null,
        };
      }
    } catch {
      // ignore preview error until user clicks Restore
    }
    return null;
  }, [restoreJsonInput]);

  // Calculate customer balances:
  // Gave (Udhar) adds to positive balance (Customer owes you)
  // Got (Jama) subtracts from balance
  const customerBalances = useMemo(() => {
    const balances: Record<string, { balance: number; totalGave: number; totalGot: number }> = {};

    customers.forEach(cust => {
      let gave = 0;
      let got = 0;
      (cust.transactions || []).forEach(t => {
        const rawType = String(t.type || '').toLowerCase();
        const isGave =
          rawType === 'gave' ||
          rawType === 'udhar' ||
          rawType === 'debit' ||
          rawType === 'dr' ||
          rawType === 'diya' ||
          rawType === 'out';
        const isGot =
          rawType === 'got' ||
          rawType === 'jama' ||
          rawType === 'credit' ||
          rawType === 'cr' ||
          rawType === 'liya' ||
          rawType === 'in' ||
          rawType === 'received';

        const amt = Number(t.amount) || 0;
        if (isGave) gave += amt;
        else if (isGot) got += amt;
        else gave += amt; // default to gave if unspecified
      });
      balances[cust.id] = {
        balance: gave - got,
        totalGave: gave,
        totalGot: got,
      };
    });

    return balances;
  }, [customers]);

  // Overall Khata Book totals
  const overallTotals = useMemo(() => {
    let totalPendingUdhar = 0; // You will get (Market me baaki)
    let totalJama = 0; // You received (Total Collection)
    let totalAdvance = 0; // Customer paid in advance (Negative balance)

    Object.values(customerBalances).forEach(b => {
      if (b.balance > 0) {
        totalPendingUdhar += b.balance;
      } else if (b.balance < 0) {
        totalAdvance += Math.abs(b.balance);
      }
      totalJama += b.totalGot;
    });

    return {
      totalPendingUdhar,
      totalJama,
      totalAdvance,
      activeCount: customers.length,
    };
  }, [customerBalances, customers.length]);

  // Filtered customer list
  const filteredCustomers = useMemo(() => {
    return customers
      .filter(c => {
        const matchesSearch =
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.phone.includes(searchTerm) ||
          (c.address && c.address.toLowerCase().includes(searchTerm.toLowerCase()));

        if (!matchesSearch) return false;

        const bal = customerBalances[c.id]?.balance || 0;
        if (filterType === 'pending') return bal > 0;
        if (filterType === 'settled') return bal <= 0;
        return true;
      })
      .sort((a, b) => {
        const balA = customerBalances[a.id]?.balance || 0;
        const balB = customerBalances[b.id]?.balance || 0;
        return balB - balA; // Highest pending balance first
      });
  }, [customers, searchTerm, filterType, customerBalances]);

  // Selected customer for Statement detail view
  const activeCustomer = useMemo(() => {
    return customers.find(c => c.id === selectedCustomerId) || null;
  }, [customers, selectedCustomerId]);

  // Toggle expand for customer in list
  const toggleCustomerExpand = (custId: string) => {
    setExpandedCustomerId(prev => (prev === custId ? null : custId));
    setSelectedCustomerId(custId);
  };

  // Select customer & scroll to statement
  const handleSelectCustomer = (custId: string) => {
    setSelectedCustomerId(custId);
    setExpandedCustomerId(custId);
    setTimeout(() => {
      const el = document.getElementById('customer-statement-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  // Save specific customer's khata directly to device
  const handleSaveCustomerKhata = (customer: KhataCustomer) => {
    try {
      localStorage.setItem('gstcalc_khatabook_customers', JSON.stringify(customers));
      localStorage.setItem('gstcalc_khatabook_shopname', shopName);
      showToast(`✓ ${customer.name} ka khata device me save ho gaya!`);
    } catch {
      showToast('Khata save karne me truti aayi.');
    }
  };

  // Download printable / downloadable PDF Statement Slip for a customer
  const handleDownloadCustomerPDF = (customer: KhataCustomer) => {
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Border
      doc.setDrawColor(200, 205, 215);
      doc.setLineWidth(0.4);
      doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

      // Header
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'bold');
      doc.text('GRAHAK KHATA STATEMENT (खाता पर्ची)', 12, 14);
      const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      doc.text(`Tarikh: ${today}`, pageWidth - 55, 14);

      doc.setDrawColor(226, 232, 240);
      doc.line(8, 17, pageWidth - 8, 17);

      // Shop & Customer Header
      doc.setFontSize(16);
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.text(shopName || 'MY DUKAN', 12, 25);

      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.setFont('helvetica', 'normal');
      doc.text('Vyapar Udhar-Jama Bahi-Khata Vivaran', 12, 30);

      // Customer details box
      doc.setFontSize(9.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text(`Grahak: ${customer.name}`, 12, 38);
      doc.setFont('helvetica', 'normal');
      doc.text(`Phone / WhatsApp: ${customer.phone || 'N/A'}`, 12, 43);
      if (customer.address) doc.text(`Address: ${customer.address}`, 12, 48);

      const balInfo = customerBalances[customer.id] || { balance: 0, totalGave: 0, totalGot: 0 };

      // Summary Box on Right
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(125, 22, 75, 28, 2, 2, 'FD');

      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text('Kul Udhar Diya:', 130, 28);
      doc.setTextColor(225, 29, 72);
      doc.setFont('helvetica', 'bold');
      doc.text(`Rs. ${formatINR(balInfo.totalGave, { showSymbol: false })}`, 190, 28, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text('Kul Jama Hua:', 130, 35);
      doc.setTextColor(5, 150, 105);
      doc.setFont('helvetica', 'bold');
      doc.text(`Rs. ${formatINR(balInfo.totalGot, { showSymbol: false })}`, 190, 35, { align: 'right' });

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text('Net Baaki (Lena Hai):', 130, 44);
      doc.setTextColor(balInfo.balance > 0 ? 225 : 5, balInfo.balance > 0 ? 29 : 150, balInfo.balance > 0 ? 72 : 105);
      doc.setFontSize(10);
      doc.text(`Rs. ${formatINR(balInfo.balance, { showSymbol: false })}`, 190, 44, { align: 'right' });

      // Table rows with items
      const tableRows = customer.transactions.map((tx, idx) => {
        let desc = tx.note || (tx.type === 'gave' ? 'Udhar Diya' : 'Jama Hua');
        if (tx.items && tx.items.length > 0) {
          const itemStr = tx.items.map(it => `${it.name} (${it.qty} ${it.unit || 'pcs'} x Rs.${it.rate})`).join(', ');
          desc = `${desc}\n[Saman: ${itemStr}]`;
        }
        return [
          idx + 1,
          formatDateDDMMYYYY(tx.date),
          desc,
          tx.type === 'gave' ? 'Udhar (+)' : 'Jama (-)',
          `Rs. ${formatINR(tx.amount, { showSymbol: false })}`
        ];
      });

      autoTable(doc, {
        startY: customer.address ? 54 : 50,
        head: [['#', 'Tarikh', 'Vivaran / Saman List', 'Prakar', 'Rashi']],
        body: tableRows.length > 0 ? tableRows : [['-', '-', 'Koi transaction record nahi mila', '-', '-']],
        theme: 'grid',
        headStyles: {
          fillColor: [15, 23, 42],
          textColor: 255,
          fontStyle: 'bold',
          fontSize: 8.5,
        },
        styles: {
          fontSize: 8,
          cellPadding: 2.5,
        },
        columnStyles: {
          0: { cellWidth: 10, halign: 'center' },
          1: { cellWidth: 25 },
          2: { cellWidth: 'auto' },
          3: { cellWidth: 25, halign: 'center' },
          4: { cellWidth: 30, halign: 'right', fontStyle: 'bold' },
        },
        didParseCell: (data) => {
          if (data.section === 'body' && data.column.index === 3) {
            if (data.cell.raw === 'Udhar (+)') {
              data.cell.styles.textColor = [225, 29, 72];
            } else if (data.cell.raw === 'Jama (-)') {
              data.cell.styles.textColor = [5, 150, 105];
            }
          }
        }
      });

      const finalY = (doc as any).lastAutoTable ? (doc as any).lastAutoTable.finalY + 10 : 150;
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(140);
      doc.text(`Yeh hisab ${shopName} dwara taiyar kiya gaya hai. Kisi bhi sawal ke liye sampark karein.`, 12, Math.min(finalY, pageHeight - 15));

      doc.save(`Khata_${customer.name.replace(/\s+/g, '_')}_${today.replace(/\s+/g, '_')}.pdf`);
      showToast(`✓ ${customer.name} ka Khata PDF Slip download ho gaya!`);
    } catch (err) {
      console.error('PDF error:', err);
      showToast('PDF download karne me truti aayi.');
    }
  };

  // WhatsApp Reminder Sender (Includes itemized list if available)
  const sendWhatsAppReminder = (customer: KhataCustomer) => {
    if (!customer.phone || !customer.phone.trim()) {
      showToast('Kripya grahak ka WhatsApp number daalein!');
      return;
    }

    let cleanPhone = customer.phone.replace(/\D/g, '');
    if (cleanPhone.length === 10) cleanPhone = '91' + cleanPhone;

    const balInfo = customerBalances[customer.id] || { balance: 0, totalGave: 0, totalGot: 0 };
    const pendingAmount = balInfo.balance;
    const todayStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    // Collect all items from transactions
    const allItems: string[] = [];
    customer.transactions.forEach(t => {
      if (t.items && t.items.length > 0) {
        t.items.forEach(it => {
          allItems.push(`• ${it.name || 'Saman'} (${it.qty} ${it.unit || 'pcs'} × Rs. ${it.rate} = Rs. ${(Number(it.qty) * Number(it.rate)).toFixed(0)})`);
        });
      }
    });

    let itemsSnippet = '';
    if (allItems.length > 0) {
      itemsSnippet = `\n\n📦 *Saman Vivaran:*\n${allItems.slice(0, 6).join('\n')}`;
    }

    let message = '';
    if (pendingAmount > 0) {
      // Overdue reminder
      message = `Namaste *${customer.name}* ji,\n\nYeh *${shopName}* ki taraf se yaad dilaane ke liye hai ki aapka khata hisab:\n• Kul Udhar Diya: *Rs. ${formatINR(balInfo.totalGave, { showSymbol: false })}*\n• Kul Jama Mila: *Rs. ${formatINR(balInfo.totalGot, { showSymbol: false })}*\n👉 *Net Baaki Rashi (Due): Rs. ${formatINR(pendingAmount, { showSymbol: false })}*${itemsSnippet}\n\n📅 Tarikh: ${todayStr}\n\nKripya baaki rashi ka bhugtan samay par karein.\nKisi bhi sawal ke liye sampark karein.\nDhanyawad! 🙏`;
    } else if (pendingAmount === 0) {
      // Settled confirmation
      message = `Namaste *${customer.name}* ji,\n\n*${shopName}* me aapka poora hisab chukta ho gaya hai (*Rs. 0 Baaki*).\n• Kul Jama: Rs. ${formatINR(balInfo.totalGot, { showSymbol: false })}\nHumse judne ke liye dhanyawad! 🙏`;
    } else {
      // Advance balance
      message = `Namaste *${customer.name}* ji,\n\n*${shopName}* me aapka *Rs. ${formatINR(Math.abs(pendingAmount), { showSymbol: false })}* ka advance jama balance hai.\nDhanyawad! 🙏`;
    }

    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    // Open via anchor tag
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`✓ ${customer.name} ko WhatsApp par hisab bhej diya gaya!`);
  };

  // Add new customer handler
  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName.trim()) {
      showToast('Grahak ka naam daalna zaroori hai!');
      return;
    }

    const newCustId = 'c_' + Date.now();
    const initialTxs: KhataTransaction[] = [];

    const openingBalNum = Number(newCustOpeningBal) || 0;
    if (openingBalNum > 0) {
      initialTxs.push({
        id: 'tx_' + Date.now(),
        date: getTodayLocalIso(),
        type: 'gave',
        amount: openingBalNum,
        note: 'Purana Baaki Udhar (Opening Balance)',
      });
    }

    const newCustomer: KhataCustomer = {
      id: newCustId,
      name: newCustName.trim(),
      phone: newCustPhone.trim(),
      address: newCustAddress.trim(),
      transactions: initialTxs,
    };

    setCustomers(prev => [newCustomer, ...prev]);
    setIsAddCustomerOpen(false);
    setNewCustName('');
    setNewCustPhone('');
    setNewCustAddress('');
    setNewCustOpeningBal('');
    showToast(`Naya Grahak "${newCustomer.name}" joda gaya!`);
  };

  // Item row operations inside transaction modal
  const handleAddItemRow = () => {
    const newItem: KhataItem = {
      id: 'i_' + Date.now() + Math.random().toString(36).substring(2, 6),
      name: '',
      qty: 1,
      rate: 0,
      unit: 'pcs',
    };
    setTxItems(prev => [...prev, newItem]);
  };

  const handleUpdateItem = (id: string, field: keyof KhataItem, value: string | number) => {
    setTxItems(prev => {
      const updated = prev.map(item => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      });

      // Recalculate total if rate or qty is updated
      if (field === 'qty' || field === 'rate') {
        const sum = updated.reduce(
          (acc, it) => acc + (Number(it.qty) || 0) * (Number(it.rate) || 0),
          0
        );
        if (sum > 0) setTxAmount(sum.toString());
      }

      return updated;
    });
  };

  const handleItemQtyChange = (id: string, delta: number) => {
    setTxItems(prev => {
      const updated = prev.map(item => {
        if (item.id === id) {
          const currentQty = Number(item.qty) || 0;
          const nextQty = Math.max(0.1, Math.round((currentQty + delta) * 10) / 10);
          return { ...item, qty: nextQty };
        }
        return item;
      });

      const sum = updated.reduce(
        (acc, it) => acc + (Number(it.qty) || 0) * (Number(it.rate) || 0),
        0
      );
      if (sum > 0) setTxAmount(sum.toString());

      return updated;
    });
  };

  const handleRemoveItem = (id: string) => {
    setTxItems(prev => {
      const filtered = prev.filter(it => it.id !== id);
      const sum = filtered.reduce(
        (acc, it) => acc + (Number(it.qty) || 0) * (Number(it.rate) || 0),
        0
      );
      if (filtered.length > 0 && sum > 0) {
        setTxAmount(sum.toString());
      }
      return filtered;
    });
  };

  // Quick Amount +/- adjuster
  const handleQuickAdjustAmount = (delta: number) => {
    const current = parseFloat(txAmount) || 0;
    const next = Math.max(0, current + delta);
    setTxAmount(next > 0 ? next.toString() : '');
  };

  // Open Add transaction (Gave / Got) modal
  const handleOpenAddTx = (custId: string, type: 'gave' | 'got') => {
    setTxCustomerId(custId);
    setEditingTxId(null);
    setTxType(type);
    setTxAmount('');
    setTxNote(type === 'gave' ? 'Saman Udhar Diya' : 'Paisa Jama Hua');
    setTxDate(getTodayLocalIso());
    // Pre-populate with one item row if giving goods on credit
    setTxItems(
      type === 'gave'
        ? [{ id: 'i_' + Date.now(), name: '', qty: 1, rate: 0, unit: 'pcs' }]
        : []
    );
    setIsAddTxOpen(true);
  };

  // Open Edit existing transaction modal
  const handleOpenEditTx = (customer: KhataCustomer, tx: KhataTransaction) => {
    setTxCustomerId(customer.id);
    setEditingTxId(tx.id);
    setTxType(tx.type);
    setTxAmount(tx.amount.toString());
    setTxNote(tx.note || '');
    setTxDate(tx.date || getTodayLocalIso());
    setTxItems(tx.items && tx.items.length > 0 ? JSON.parse(JSON.stringify(tx.items)) : []);
    setIsAddTxOpen(true);
  };

  // Save Transaction (handles both Add and Edit)
  const handleSaveTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(txAmount);
    if (isNaN(num) || num <= 0) {
      showToast('Kripya sahi raashi (amount) daalein!');
      return;
    }

    // Filter & normalize valid items
    const validItems = txItems
      .filter(
        it => (it.name && it.name.trim() !== '') || ((Number(it.rate) || 0) > 0 && (Number(it.qty) || 0) > 0)
      )
      .map(it => ({
        ...it,
        qty: Math.max(0.1, Number(it.qty) || 1),
        rate: Math.max(0, Number(it.rate) || 0),
      }));

    // Auto-generate note from items if note is empty or default
    let finalNote = txNote.trim();
    if (
      validItems.length > 0 &&
      (!finalNote ||
        finalNote === 'Saman Udhar Diya' ||
        finalNote === 'Udhar Diya' ||
        finalNote === 'Paisa Jama Hua' ||
        finalNote === 'Jama Hua')
    ) {
      finalNote = validItems
        .map(it => `${it.name || 'Saman'} (${it.qty} ${it.unit || 'pcs'})`)
        .join(', ');
    }

    if (editingTxId) {
      // UPDATE EXISTING TRANSACTION
      setCustomers(prev =>
        prev.map(c => {
          if (c.id !== txCustomerId) return c;
          return {
            ...c,
            transactions: c.transactions.map(t => {
              if (t.id !== editingTxId) return t;
              return {
                ...t,
                date: txDate,
                type: txType,
                amount: num,
                note: finalNote || (txType === 'gave' ? 'Udhar Diya' : 'Jama Hua'),
                items: validItems.length > 0 ? validItems : undefined,
              };
            }),
          };
        })
      );
      setIsAddTxOpen(false);
      setEditingTxId(null);
      showToast('✓ Transaction aur Saman safalta-purvak update ho gaye!');
    } else {
      // ADD NEW TRANSACTION
      const newTx: KhataTransaction = {
        id: 'tx_' + Date.now(),
        date: txDate,
        type: txType,
        amount: num,
        note: finalNote || (txType === 'gave' ? 'Udhar Diya' : 'Jama Hua'),
        items: validItems.length > 0 ? validItems : undefined,
      };

      setCustomers(prev =>
        prev.map(c => (c.id === txCustomerId ? { ...c, transactions: [newTx, ...c.transactions] } : c))
      );
      setIsAddTxOpen(false);
      showToast(txType === 'gave' ? `✓ Rs. ${num} Udhar Darj Hua` : `✓ Rs. ${num} Jama Hua!`);
    }
  };

  // Open Edit Customer modal
  const handleOpenEditCustomer = (cust: KhataCustomer) => {
    setEditCustId(cust.id);
    setEditCustName(cust.name);
    setEditCustPhone(cust.phone || '');
    setEditCustAddress(cust.address || '');
    setIsEditCustomerOpen(true);
  };

  // Save Edit Customer details
  const handleSaveEditCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCustName.trim()) {
      showToast('Grahak ka naam daalna zaroori hai!');
      return;
    }

    setCustomers(prev =>
      prev.map(c =>
        c.id === editCustId
          ? {
              ...c,
              name: editCustName.trim(),
              phone: editCustPhone.trim(),
              address: editCustAddress.trim(),
            }
          : c
      )
    );
    setIsEditCustomerOpen(false);
    showToast('✓ Grahak ki details update ho gayi!');
  };

  // Delete transaction
  const handleDeleteTx = (custId: string, txId: string) => {
    setConfirmDialog({
      title: 'Entry Delete Karein?',
      message: 'Kya aap yeh len-den entry delete karna chahte hain?',
      confirmLabel: 'Haan, Delete Karein',
      onConfirm: () => {
        setCustomers(prev =>
          prev.map(c =>
            c.id === custId
              ? { ...c, transactions: c.transactions.filter(t => t.id !== txId) }
              : c
          )
        );
        showToast('Entry delete kar di gayi');
      },
    });
  };

  // Delete Customer
  const handleDeleteCustomer = (custId: string) => {
    setConfirmDialog({
      title: 'Grahak Khata Delete Karein?',
      message: 'Kya aap is grahak aur unka poora khata record delete karna chahte hain?',
      confirmLabel: 'Haan, Delete Karein',
      onConfirm: () => {
        setCustomers(prev => prev.filter(c => c.id !== custId));
        if (selectedCustomerId === custId) setSelectedCustomerId(null);
        showToast('Grahak ka khata delete ho gaya');
      },
    });
  };

  // Reset demo data
  const handleResetDemoData = () => {
    setConfirmDialog({
      title: 'Demo Data Load Karein?',
      message: 'Kya aap demo sample khata data wapas load karna chahte hain?',
      confirmLabel: 'Haan, Load Karein',
      onConfirm: () => {
        setCustomers(INITIAL_CUSTOMERS);
        showToast('Demo Khata Data Load Ho Gaya');
      },
    });
  };

  const restoreKhataInputRef = useRef<HTMLInputElement>(null);

  // Manual save to localStorage with confirmation toast
  const handleManualSaveKhata = () => {
    try {
      localStorage.setItem('gstcalc_khatabook_customers', JSON.stringify(customers));
      localStorage.setItem('gstcalc_khatabook_shopname', shopName);
      showToast('✓ Khata data safalta-purvak aapke device me save ho gaya!');
    } catch {
      showToast('Khata save karne me truti aayi.');
    }
  };

  // Download all khata records backup as JSON file
  const handleDownloadKhataBackup = () => {
    const backupData = {
      shopName,
      exportedAt: new Date().toISOString(),
      customers,
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute('download', `KhataBook_Backup_${shopName.replace(/\s+/g, '_')}_${getTodayLocalIso()}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('✓ Backup download ho gaya! Hafte mein ek baar Backup download karke apne WhatsApp par bhej lein, taaki phone khone ya badalne par hisaab safe rahe.');
  };

  // Core restore logic that parses, normalizes and applies Khata backup data
  const applyRestoreData = (rawText: string): boolean => {
    setRestoreError(null);
    if (!rawText || !rawText.trim()) {
      setRestoreError('Kripya backup file chunein ya text paste karein.');
      return false;
    }

    try {
      let clean = rawText.trim();
      // Remove possible markdown wraps if copied from chat
      if (clean.startsWith('```json')) {
        clean = clean.replace(/^```json/, '').replace(/```$/, '').trim();
      } else if (clean.startsWith('```')) {
        clean = clean.replace(/^```/, '').replace(/```$/, '').trim();
      }

      const parsed = JSON.parse(clean);
      let rawCustomers: any[] = [];
      let importedShopName = '';

      if (parsed && typeof parsed === 'object') {
        if (typeof parsed.shopName === 'string' && parsed.shopName.trim()) {
          importedShopName = parsed.shopName.trim();
        }
        if (Array.isArray(parsed.customers)) {
          rawCustomers = parsed.customers;
        } else if (Array.isArray(parsed.parties)) {
          rawCustomers = parsed.parties;
        } else if (Array.isArray(parsed.data)) {
          rawCustomers = parsed.data;
        } else if (Array.isArray(parsed)) {
          rawCustomers = parsed;
        } else if (parsed.backup && Array.isArray(parsed.backup.customers)) {
          rawCustomers = parsed.backup.customers;
        }
      }

      if (!Array.isArray(rawCustomers) || rawCustomers.length === 0) {
        setRestoreError('Is backup me koi grahak record nahi mila. Kripya sahi KhataBook JSON file chunein.');
        return false;
      }

      let totalEntries = 0;
      const validated: KhataCustomer[] = rawCustomers.map((c: any, cIdx: number) => {
        const custId = String(c.id || `c_restored_${Date.now()}_${cIdx}`);
        const custName = String(c.name || `Grahak ${cIdx + 1}`).trim();
        const custPhone = String(c.phone || '').trim();
        const custAddress = String(c.address || '').trim();

        const rawTxs = Array.isArray(c.transactions)
          ? c.transactions
          : Array.isArray(c.entries)
          ? c.entries
          : [];

        const normalizedTxs: KhataTransaction[] = rawTxs.map((t: any, tIdx: number) => {
          totalEntries++;
          const txId = String(t.id || `tx_restored_${Date.now()}_${cIdx}_${tIdx}`);
          const date = String(t.date || getTodayLocalIso());

          const rawType = String(t.type || '').toLowerCase().trim();
          const isGot =
            rawType === 'got' ||
            rawType === 'jama' ||
            rawType === 'credit' ||
            rawType === 'cr' ||
            rawType === 'liya' ||
            rawType === 'received' ||
            rawType === 'in';

          let amt = 0;
          if (typeof t.amount === 'number') {
            amt = t.amount;
          } else if (typeof t.amount === 'string') {
            amt = parseFloat(t.amount.replace(/,/g, '')) || 0;
          }

          let items: KhataItem[] | undefined = undefined;
          if (Array.isArray(t.items) && t.items.length > 0) {
            items = t.items.map((it: any, itIdx: number) => ({
              id: String(it.id || `it_${tIdx}_${itIdx}`),
              name: String(it.name || 'Saman').trim(),
              qty: Number(it.qty) || 1,
              rate: Number(it.rate) || 0,
              unit: String(it.unit || 'pcs').trim(),
            }));
          }

          return {
            id: txId,
            date,
            type: (isGot ? 'got' : 'gave') as 'gave' | 'got',
            amount: Math.abs(amt),
            note: String(t.note || (isGot ? 'Jama Hua' : 'Udhar Diya')).trim(),
            items,
          };
        });

        return {
          id: custId,
          name: custName,
          phone: custPhone,
          address: custAddress,
          transactions: normalizedTxs,
        };
      });

      // Update state
      setCustomers(validated);
      if (importedShopName) setShopName(importedShopName);
      if (validated.length > 0) {
        setSelectedCustomerId(validated[0].id);
        setExpandedCustomerId(validated[0].id);
      }

      // Immediate write to localStorage for guaranteed cross-device persistence
      try {
        localStorage.setItem('gstcalc_khatabook_customers', JSON.stringify(validated));
        localStorage.setItem('billvyapar_khatabook_customers', JSON.stringify(validated));
        if (importedShopName) {
          localStorage.setItem('gstcalc_khatabook_shopname', importedShopName);
          localStorage.setItem('billvyapar_khatabook_shopname', importedShopName);
        }
      } catch (e) {
        console.error('LocalStorage write error:', e);
      }

      setIsRestoreModalOpen(false);
      setRestoreJsonInput('');
      setRestoreSelectedFileName('');
      setRestoreError(null);
      showToast(`✓ Safalta! ${validated.length} Grahakon ka khata (kul ${totalEntries} len-den) restore ho gaya!`);
      return true;
    } catch (err: any) {
      console.error('Restore error:', err);
      setRestoreError('JSON file padhne me truti aayi. Kripya valid backup file chunein ya text check karein.');
      return false;
    }
  };

  // Restore khata records from backup JSON file
  const handleRestoreKhataBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setRestoreSelectedFileName(file.name);
    setRestoreError(null);

    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const content = ev.target?.result as string;
        if (!content || !content.trim()) {
          setRestoreError('File khali (empty) hai.');
          return;
        }
        setRestoreJsonInput(content);
        // Automatically apply the restore
        applyRestoreData(content);
      } catch {
        setRestoreError('File data process karne me truti aayi.');
      } finally {
        if (restoreKhataInputRef.current) {
          restoreKhataInputRef.current.value = '';
        }
      }
    };

    reader.onerror = () => {
      setRestoreError('File read karne me asafal rahe. Kripya file dubara chunein.');
      if (restoreKhataInputRef.current) {
        restoreKhataInputRef.current.value = '';
      }
    };

    reader.readAsText(file);
  };

  // Copy SMS / Text reminder without WhatsApp
  const copyReminderMessage = async (customer: KhataCustomer) => {
    const balInfo = customerBalances[customer.id];
    const pendingAmount = balInfo ? balInfo.balance : 0;
    const todayStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const msg =
      pendingAmount > 0
        ? `Namaste ${customer.name} ji,\nYeh ${shopName} ki taraf se yaad dilaane ke liye hai ki aapka kul baaki hisab Rs. ${formatINR(pendingAmount, { showSymbol: false })} banta hai (${todayStr}).\nKripya baaki rashi ka bhugtan karein. Dhanyawad!`
        : `Namaste ${customer.name} ji,\n${shopName} me aapka poora hisab chukta hai (Rs. 0 Baaki). Dhanyawad!`;
    try {
      await navigator.clipboard.writeText(msg);
      showToast('✓ Hisab SMS text copy ho gaya!');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = msg;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('✓ Hisab SMS text copy ho gaya!');
      } catch {
        showToast('SMS text copy nahi ho paya.');
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hidden file input for Khata JSON restore */}
      <input
        type="file"
        ref={restoreKhataInputRef}
        onChange={handleRestoreKhataBackup}
        accept=".json,application/json,text/plain,text/json,*/*"
        className="hidden"
      />

      {/* Top Banner & Header */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Vyapar Khata Book (खाता बुक)</span>
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">• 1-Click WhatsApp Reminders</span>
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1 flex items-center gap-2">
              <span>Digital Khata &amp; WhatsApp Bahi-Khata</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Grahak ka udhar-jama hisab rakhein aur seedhe WhatsApp ya SMS par payment reminder bhejein.
            </p>

            <p className="text-[11px] sm:text-xs text-emerald-800 mt-1 flex items-center gap-1 font-medium bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 w-fit">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>100% Offline Device Storage: Isme koi cloud server nahi hai — sara data aapke phone/browser me safe rehta hai.</span>
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-auto flex-wrap">
            {/* 1. SAVE KHATA BUTTON */}
            <button
              type="button"
              onClick={handleManualSaveKhata}
              className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow-sm active:scale-95 cursor-pointer"
              title="Khata data device me save karein"
            >
              <Save className="w-4 h-4" />
              <span>Save Khata (सेव करें)</span>
            </button>

            {/* 2. BACKUP DOWNLOAD */}
            <button
              type="button"
              onClick={handleDownloadKhataBackup}
              className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1 transition border border-slate-300"
              title="Download Khata backup JSON file"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Backup</span>
            </button>

            {/* 3. RESTORE BACKUP */}
            <button
              type="button"
              onClick={() => {
                setRestoreError(null);
                setRestoreJsonInput('');
                setRestoreSelectedFileName('');
                setIsRestoreModalOpen(true);
              }}
              className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1 transition border border-slate-300 cursor-pointer active:scale-95"
              title="Restore Khata from backup JSON file or WhatsApp text"
            >
              <Upload className="w-3.5 h-3.5 text-blue-600" />
              <span>Restore</span>
            </button>

            <button
              type="button"
              onClick={handleResetDemoData}
              className="px-2 py-2 text-slate-500 hover:text-slate-800 text-xs font-semibold rounded-xl flex items-center gap-1 transition"
              title="Reset Sample Records"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Sample</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAddCustomerOpen(true)}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow-sm active:scale-95 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>+ Naya Grahak</span>
            </button>
          </div>
        </div>

        {/* Shop Name In-place edit */}
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500">Dukan Ka Naam:</span>
          <input
            type="text"
            value={shopName}
            onChange={e => setShopName(e.target.value)}
            className="border-b border-dashed border-slate-300 font-bold text-slate-900 focus:outline-none focus:border-emerald-600 bg-transparent px-1 py-0.5"
            placeholder="Apni Dukan Ka Naam"
          />
        </div>
      </div>

      {/* Vyapari Suraksha Salah (Backup to WhatsApp Reminder) */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/90 rounded-xl p-3 sm:p-3.5 flex items-start gap-2.5 text-xs text-amber-950 shadow-2xs">
        <span className="p-1.5 bg-amber-100 rounded-lg text-amber-800 shrink-0 mt-0.5">
          <MessageCircle className="w-4 h-4 text-emerald-600" />
        </span>
        <div className="flex-1 space-y-0.5">
          <div className="font-bold text-slate-900 flex items-center gap-1.5 flex-wrap">
            <span className="bg-amber-200 text-amber-900 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md">
              Vyapari Salah
            </span>
            <span>Phone Badalne Ya Khone Se Suraksha</span>
          </div>
          <p className="text-amber-900 font-semibold leading-relaxed">
            "Hafte mein ek baar Backup download karke apne WhatsApp par bhej lein, taaki phone khone ya badalne par hisaab safe rahe."
          </p>
        </div>
      </div>

      {/* 3 Overview Dashboard Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {/* Card 1: Market Me Baaki (Total Pending Udhar) */}
        <div className="bg-gradient-to-br from-rose-50 to-white rounded-2xl p-4 sm:p-5 border border-rose-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-rose-700 uppercase tracking-wide">
            <span>Market Me Baaki (Lena Hai)</span>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-rose-900 font-mono-numbers">
            {formatINR(overallTotals.totalPendingUdhar)}
          </div>
          <p className="text-[11px] text-slate-500">
            Kul {customers.filter(c => (customerBalances[c.id]?.balance || 0) > 0).length} grahakon par udhar baaki hai
          </p>
        </div>

        {/* Card 2: Total Jama Hua (You Received) */}
        <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-4 sm:p-5 border border-emerald-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-700 uppercase tracking-wide">
            <span>Kul Jama Hua (Vasooli)</span>
            <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-900 font-mono-numbers">
            {formatINR(overallTotals.totalJama)}
          </div>
          <p className="text-[11px] text-slate-500">Ab tak receive hui payment collection</p>
        </div>

        {/* Card 3: Total Grahak (Active Accounts) */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-4 sm:p-5 border border-blue-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-blue-700 uppercase tracking-wide">
            <span>Kul Khate (Grahak)</span>
            <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-900 font-mono-numbers">
            {overallTotals.activeCount} <span className="text-xs font-normal text-slate-500">Parties</span>
          </div>
          <p className="text-[11px] text-slate-500">100% Client-side saved ledger</p>
        </div>
      </div>

      {/* Main Khata Section: Search, Filter, Customer List & Statement View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Side: Customer Khata List (7 cols on lg) */}
        <div id="customer-list-section" className="lg:col-span-7 bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Grahak ka naam ya phone khojein..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  filterType === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                Sabhi ({customers.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterType('pending')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  filterType === 'pending' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-500'
                }`}
              >
                Baaki Udhar
              </button>
              <button
                type="button"
                onClick={() => setFilterType('settled')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  filterType === 'settled' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
                }`}
              >
                Chukta (Zero)
              </button>
            </div>
          </div>

          {/* Customer Cards List */}
          <div className="space-y-3">
            {filteredCustomers.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-xs sm:text-sm">
                <BookOpen className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p>Koi grahak nahi mila.</p>
                <button
                  type="button"
                  onClick={() => setIsAddCustomerOpen(true)}
                  className="mt-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 underline"
                >
                  + Naya Grahak Khata banayein
                </button>
              </div>
            ) : (
              filteredCustomers.map(cust => {
                const balInfo = customerBalances[cust.id] || { balance: 0, totalGave: 0, totalGot: 0 };
                const isOverdue = balInfo.balance > 0;
                const isSelected = selectedCustomerId === cust.id;
                const isExpanded = expandedCustomerId === cust.id;

                return (
                  <div
                    key={cust.id}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isExpanded
                        ? 'border-emerald-500 bg-white shadow-md ring-2 ring-emerald-500/20'
                        : isSelected
                        ? 'border-emerald-400 bg-white shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    {/* CUSTOMER HEADER ROW - CLICKING NAME OR TOGGLE OPENS KHATA (+ / - INDICATOR) */}
                    <div
                      onClick={() => toggleCustomerExpand(cust.id)}
                      className="p-3.5 sm:p-4 cursor-pointer hover:bg-slate-50/80 transition flex items-start justify-between gap-3 select-none"
                    >
                      <div className="flex items-start gap-2.5">
                        {/* +/- Toggle Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCustomerExpand(cust.id);
                          }}
                          className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center font-black text-sm shrink-0 transition ${
                            isExpanded
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300'
                          }`}
                          title={isExpanded ? 'Khata band karein (-)' : 'Khata kholein (+)'}
                        >
                          {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </button>

                        <div>
                          {/* CUSTOMER NAME - CLICK KARTE HI KHUL JAYE */}
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-bold text-slate-900 text-sm sm:text-base hover:text-emerald-700 transition">
                              {cust.name}
                            </span>
                            {isOverdue && (
                              <span className="text-[10px] bg-rose-100 text-rose-800 font-extrabold px-1.5 py-0.2 rounded">
                                Baaki
                              </span>
                            )}
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded font-bold border flex items-center gap-0.5 transition ${
                                isExpanded
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                              }`}
                            >
                              <span>{isExpanded ? '− Khata Khula Hai' : '+ Khata Kholein'}</span>
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-slate-400" />
                              <span>{cust.phone || 'No Phone'}</span>
                            </span>
                            {cust.address && (
                              <>
                                <span>•</span>
                                <span className="truncate max-w-[150px]">{cust.address}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Outstanding Balance */}
                      <div className="text-right shrink-0">
                        <div className="text-[10px] uppercase font-bold text-slate-400">
                          {isOverdue ? 'Baaki Raashi' : balInfo.balance < 0 ? 'Advance Jama' : 'Chukta'}
                        </div>
                        <div
                          className={`text-base sm:text-lg font-black font-mono-numbers ${
                            isOverdue
                              ? 'text-rose-600'
                              : balInfo.balance < 0
                              ? 'text-blue-600'
                              : 'text-emerald-600'
                          }`}
                        >
                          {formatINR(Math.abs(balInfo.balance))}
                        </div>
                      </div>
                    </div>

                    {/* TOP ACTION STRIP (ALWAYS ACCESSIBLE: WHATSAPP, SAVE, + DILE, - MILE) */}
                    <div className="px-3.5 py-2.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {/* WhatsApp button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            sendWhatsAppReminder(cust);
                          }}
                          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition active:scale-95 shadow-xs"
                          title="Grahak ko WhatsApp par reminder bhejein"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </button>

                        {/* Save Khata button right here */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSaveCustomerKhata(cust);
                          }}
                          className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg transition active:scale-95 shadow-xs"
                          title="Is grahak ka khata save karein"
                        >
                          <Save className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Save</span>
                        </button>

                        {/* PDF Slip */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadCustomerPDF(cust);
                          }}
                          className="inline-flex items-center gap-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold px-2 py-1.5 rounded-lg transition"
                          title="PDF slip download karein"
                        >
                          <FileDown className="w-3.5 h-3.5 text-slate-500" />
                          <span>PDF</span>
                        </button>

                        {/* Copy SMS */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyReminderMessage(cust);
                          }}
                          className="inline-flex items-center gap-1 bg-slate-200/70 hover:bg-slate-200 text-slate-700 text-xs font-medium px-2 py-1.5 rounded-lg transition"
                          title="Bina WhatsApp - Hisab SMS text copy karein"
                        >
                          <Copy className="w-3 h-3 text-slate-500" />
                          <span>SMS</span>
                        </button>
                      </div>

                      {/* + AND - DONO BUTTONS: Diye (+) aur Mile (-) */}
                      <div className="flex items-center gap-1.5">
                        {/* - Got / Jama Mile */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenAddTx(cust.id, 'got');
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2.5 py-1.5 rounded-lg transition active:scale-95 shadow-2xs"
                          title="Paisa Jama Hua (-)"
                        >
                          <MinusCircle className="w-3.5 h-3.5 text-emerald-700" />
                          <span>- Mile (Jama)</span>
                        </button>

                        {/* + Gave / Udhar Diye */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenAddTx(cust.id, 'gave');
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-300 px-2.5 py-1.5 rounded-lg transition active:scale-95 shadow-2xs"
                          title="Saman Udhar Diya (+)"
                        >
                          <Plus className="w-3.5 h-3.5 text-rose-600" />
                          <span>+ Diye (Udhar)</span>
                        </button>
                      </div>
                    </div>

                    {/* EXPANDED SECTION: GRAHAK KE UNDER HI SARA SAMAN SHOW HO, BAKAYA & JAMA SHOW HO */}
                    {isExpanded && (
                      <div className="p-3.5 sm:p-5 bg-white border-t border-slate-200 space-y-4 animate-in fade-in slide-in-from-top-2">
                        {/* 1. HISAB BREAKDOWN: ITNA JAMA, ITNA UDHAR, ITNA BAKI */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] font-bold uppercase text-slate-500 tracking-wide">
                            <span>Hisab Ka Hisab (खाता सारांश)</span>
                            <span className="text-emerald-700 font-bold normal-case">✓ Live Ledger</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                            {/* Card A: Itna Udhar Diya */}
                            <div className="p-3 rounded-xl bg-gradient-to-br from-rose-50 to-white border border-rose-200 shadow-2xs flex items-center justify-between">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-rose-700 block">Itna Udhar Diya</span>
                                <span className="text-base sm:text-lg font-black text-rose-900 font-mono-numbers">
                                  +₹{formatINR(balInfo.totalGave, { showSymbol: false })}
                                </span>
                              </div>
                              <ArrowUpRight className="w-5 h-5 text-rose-600 shrink-0" />
                            </div>

                            {/* Card B: Itna Jama Hua */}
                            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 shadow-2xs flex items-center justify-between">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-emerald-700 block">Itna Jama Hua</span>
                                <span className="text-base sm:text-lg font-black text-emerald-900 font-mono-numbers">
                                  -₹{formatINR(balInfo.totalGot, { showSymbol: false })}
                                </span>
                              </div>
                              <ArrowDownLeft className="w-5 h-5 text-emerald-600 shrink-0" />
                            </div>

                            {/* Card C: Itna Baaki Hai */}
                            <div className={`p-3 rounded-xl border shadow-2xs flex items-center justify-between ${
                              balInfo.balance > 0
                                ? 'bg-gradient-to-br from-amber-50 to-white border-amber-300'
                                : balInfo.balance < 0
                                ? 'bg-gradient-to-br from-blue-50 to-white border-blue-200'
                                : 'bg-gradient-to-br from-emerald-50 to-white border-emerald-200'
                            }`}>
                              <div>
                                <span className={`text-[10px] uppercase font-bold block ${
                                  balInfo.balance > 0 ? 'text-amber-800' : balInfo.balance < 0 ? 'text-blue-800' : 'text-emerald-800'
                                }`}>
                                  {balInfo.balance > 0 ? 'Itna Baaki Hai (Lena)' : balInfo.balance < 0 ? 'Advance Jama' : 'Poora Chukta (0)'}
                                </span>
                                <span className={`text-base sm:text-lg font-black font-mono-numbers ${
                                  balInfo.balance > 0 ? 'text-rose-700' : balInfo.balance < 0 ? 'text-blue-700' : 'text-emerald-700'
                                }`}>
                                  ₹{formatINR(Math.abs(balInfo.balance), { showSymbol: false })}
                                </span>
                              </div>
                              <CheckCircle2 className={`w-5 h-5 shrink-0 ${balInfo.balance > 0 ? 'text-amber-600' : 'text-emerald-600'}`} />
                            </div>
                          </div>
                        </div>

                        {/* 2. SARA SAMAN AUR LEN-DEN VIVARAN */}
                        <div className="space-y-2 pt-2 border-t border-slate-100">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                            <span className="flex items-center gap-1.5">
                              <Package className="w-4 h-4 text-emerald-600" />
                              <span>Grahak Ka Sara Saman &amp; Len-Den ({cust.transactions.length})</span>
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleOpenAddTx(cust.id, 'gave')}
                                className="text-[11px] text-rose-600 hover:text-rose-800 font-bold flex items-center gap-0.5 bg-rose-50 px-2 py-0.5 rounded border border-rose-200"
                              >
                                <Plus className="w-3 h-3" />
                                <span>+ Saman/Udhar</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenAddTx(cust.id, 'got')}
                                className="text-[11px] text-emerald-600 hover:text-emerald-800 font-bold flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200"
                              >
                                <Plus className="w-3 h-3" />
                                <span>+ Jama</span>
                              </button>
                            </div>
                          </div>

                          {cust.transactions.length === 0 ? (
                            <div className="py-8 text-center text-xs text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-2">
                              <p>Abhi is grahak ka koi saman ya len-den darj nahi hai.</p>
                              <div className="flex items-center justify-center gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => handleOpenAddTx(cust.id, 'gave')}
                                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg shadow-xs cursor-pointer"
                                >
                                  + Saman Udhar Diya
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenAddTx(cust.id, 'got')}
                                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs cursor-pointer"
                                >
                                  + Paisa Jama Mila
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                              {cust.transactions.map((tx) => {
                                const isGave = tx.type === 'gave';
                                return (
                                  <div
                                    key={tx.id}
                                    className="p-3 sm:p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition space-y-2.5 text-xs shadow-2xs"
                                  >
                                    <div className="flex items-start justify-between gap-3">
                                      <div className="flex items-start gap-2.5">
                                        <div
                                          className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                                            isGave ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                                          }`}
                                        >
                                          {isGave ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                                        </div>
                                        <div>
                                          <div className="font-bold text-slate-900 text-xs sm:text-sm">
                                            {tx.note || (isGave ? 'Udhar Diya' : 'Jama Hua')}
                                          </div>
                                          <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                                            <span>📅 {formatDateDDMMYYYY(tx.date)}</span>
                                            <span className={`font-semibold ${isGave ? 'text-rose-600' : 'text-emerald-600'}`}>
                                              • {isGave ? 'Udhar (Saman Diya)' : 'Jama (Payment Mili)'}
                                            </span>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-1.5 shrink-0">
                                        <span
                                          className={`font-mono-numbers font-black text-sm sm:text-base ${
                                            isGave ? 'text-rose-600' : 'text-emerald-700'
                                          }`}
                                        >
                                          {isGave ? '+' : '-'}₹{formatINR(tx.amount, { showSymbol: false })}
                                        </span>

                                        {/* EDIT BUTTON (सामान व राशि बदलें / घटाएं-बढ़ाएं) */}
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleOpenEditTx(cust, tx);
                                          }}
                                          className="p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition border border-blue-200/80 cursor-pointer"
                                          title="Saman / Rashi Edit Karein (सामान घटाएं-बढ़ाएं)"
                                        >
                                          <Edit3 className="w-3.5 h-3.5" />
                                        </button>

                                        {/* DELETE BUTTON */}
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleDeleteTx(cust.id, tx.id);
                                          }}
                                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition border border-slate-200 cursor-pointer"
                                          title="Delete entry"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>

                                    {/* DISPLAY ALL SAMAN / ITEMS DETAILS UNDER THIS ENTRY */}
                                    {tx.items && tx.items.length > 0 && (
                                      <div className="pt-2 border-t border-slate-200/80 bg-white/70 p-2 rounded-lg">
                                        <div className="text-[10px] font-bold uppercase text-slate-500 mb-1.5 flex items-center gap-1">
                                          <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
                                          <span>Is Bill Ka Saman ({tx.items.length} Items):</span>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                          {tx.items.map((it) => (
                                            <div
                                              key={it.id}
                                              className="bg-white border border-slate-200 rounded-md p-1.5 flex items-center justify-between text-[11px] shadow-2xs"
                                            >
                                              <span className="font-bold text-slate-800 truncate mr-2">
                                                📦 {it.name || 'Saman'}
                                              </span>
                                              <span className="text-slate-600 font-mono-numbers shrink-0 font-medium">
                                                {it.qty} {it.unit || 'pcs'} × ₹{it.rate} = <strong className="text-slate-900 font-bold">₹{((Number(it.qty) || 0) * (Number(it.rate) || 0)).toFixed(0)}</strong>
                                              </span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* BOTTOM ACTION BAR INSIDE CUSTOMER */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <button
                              type="button"
                              onClick={() => sendWhatsAppReminder(cust)}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition active:scale-95 shadow-xs cursor-pointer"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>WhatsApp Reminder</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleSaveCustomerKhata(cust)}
                              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition active:scale-95 shadow-xs cursor-pointer"
                            >
                              <Save className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Save Grahak Khata</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDownloadCustomerPDF(cust)}
                              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1 transition border border-slate-300 cursor-pointer"
                            >
                              <FileDown className="w-3.5 h-3.5" />
                              <span>PDF Parchi</span>
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleOpenEditCustomer(cust)}
                              className="px-2.5 py-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-semibold rounded-lg flex items-center gap-1 transition cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit Grahak</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleCustomerExpand(cust.id)}
                              className="px-2.5 py-1.5 text-slate-600 hover:text-slate-800 bg-slate-100 text-xs font-semibold rounded-lg flex items-center gap-1 transition cursor-pointer"
                            >
                              <ChevronUp className="w-3.5 h-3.5" />
                              <span>Band Karein</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Detailed Customer Statement / Ledger (5 cols on lg) */}
        <div id="customer-statement-section" className="lg:col-span-5 bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-4 scroll-mt-20">
          {activeCustomer ? (
            <div className="space-y-4">
              {/* Mobile Back / Active Indicator */}
              <div className="lg:hidden pb-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Khata Khul Gaya: {activeCustomer.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('customer-list-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 underline font-medium"
                >
                  ↑ Wapas Grahak List
                </button>
              </div>

              {/* Active Customer Header */}
              <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Khata Statement (खाता विवरण)
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                    {activeCustomer.name}
                  </h3>
                  <p className="text-xs text-slate-500">{activeCustomer.phone || 'Phone not set'}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEditCustomer(activeCustomer)}
                    className="px-2.5 py-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                    title="Grahak ka naam ya phone edit karein"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Grahak</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCustomer(activeCustomer.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 text-xs transition border border-slate-200"
                    title="Delete this customer khata"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Balance Summary Box */}
              <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="text-[11px] text-slate-400 font-semibold uppercase">Net Baaki Balance (कुल हिसाब)</div>
                    <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono-numbers">
                      {formatINR(customerBalances[activeCustomer.id]?.balance || 0)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handleSaveCustomerKhata(activeCustomer)}
                      className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-2.5 py-2 rounded-lg flex items-center gap-1 transition active:scale-95 border border-slate-700 cursor-pointer"
                      title="Save this customer khata"
                    >
                      <Save className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Save</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadCustomerPDF(activeCustomer)}
                      className="bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs px-2.5 py-2 rounded-lg flex items-center gap-1 transition active:scale-95 border border-slate-700 cursor-pointer"
                      title="Download PDF slip"
                    >
                      <FileDown className="w-3.5 h-3.5 text-slate-300" />
                      <span>PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => copyReminderMessage(activeCustomer)}
                      className="bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs px-2.5 py-2 rounded-lg flex items-center gap-1 transition active:scale-95 border border-slate-700 cursor-pointer"
                      title="Copy statement SMS text"
                    >
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>SMS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => sendWhatsAppReminder(activeCustomer)}
                      className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition active:scale-95 shadow-sm cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>

                {/* 2 Overview Badges in Statement Box */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
                  <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/60">
                    <span className="text-[10px] text-rose-400 font-bold uppercase block">Itna Udhar Diya</span>
                    <span className="text-sm sm:text-base font-black text-rose-200 font-mono-numbers">
                      +₹{formatINR(customerBalances[activeCustomer.id]?.totalGave || 0, { showSymbol: false })}
                    </span>
                  </div>
                  <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/60">
                    <span className="text-[10px] text-emerald-400 font-bold uppercase block">Itna Jama Hua</span>
                    <span className="text-sm sm:text-base font-black text-emerald-200 font-mono-numbers">
                      -₹{formatINR(customerBalances[activeCustomer.id]?.totalGot || 0, { showSymbol: false })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Transactions Timeline */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                  <span className="flex items-center gap-1">
                    <History className="w-3.5 h-3.5" />
                    <span>Transaction History ({activeCustomer.transactions.length})</span>
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenAddTx(activeCustomer.id, 'gave')}
                      className="text-[11px] text-rose-600 hover:underline font-bold"
                    >
                      + Udhar Diya
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenAddTx(activeCustomer.id, 'got')}
                      className="text-[11px] text-emerald-600 hover:underline font-bold"
                    >
                      + Jama Hua
                    </button>
                  </div>
                </div>

                {activeCustomer.transactions.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">
                    Abhi koi transaction nahi hai.
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                    {activeCustomer.transactions.map(tx => {
                      const isGave = tx.type === 'gave';
                      return (
                        <div
                          key={tx.id}
                          className="p-3 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition shadow-2xs space-y-2 text-xs"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5">
                              <div
                                className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                                  isGave ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                                }`}
                              >
                                {isGave ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                              </div>
                              <div>
                                <div className="font-bold text-slate-900 text-sm">{tx.note || (isGave ? 'Udhar Diya' : 'Jama Hua')}</div>
                                <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                                  <span>📅 {formatDateDDMMYYYY(tx.date)}</span>
                                  <span className={`font-semibold ${isGave ? 'text-rose-600' : 'text-emerald-600'}`}>
                                    • {isGave ? 'Udhar (Saman Diya)' : 'Jama (Payment Mili)'}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <span
                                className={`font-mono-numbers font-extrabold text-base ${
                                  isGave ? 'text-rose-600' : 'text-emerald-700'
                                }`}
                              >
                                {isGave ? '+' : '-'}
                                {formatINR(tx.amount)}
                              </span>

                              {/* EDIT BUTTON (सामान व राशि बदलें / घटाएं-बढ़ाएं) */}
                              <button
                                type="button"
                                onClick={() => handleOpenEditTx(activeCustomer, tx)}
                                className="p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition border border-blue-200/60"
                                title="Edit Karein (सामान / राशि बदलें)"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {/* DELETE BUTTON */}
                              <button
                                type="button"
                                onClick={() => handleDeleteTx(activeCustomer.id, tx.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition border border-slate-200"
                                title="Delete entry"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Display Items List if transaction has item breakdown */}
                          {tx.items && tx.items.length > 0 && (
                            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                              {tx.items.map(it => (
                                <span
                                  key={it.id}
                                  className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 text-slate-700 px-2 py-0.5 rounded text-[11px]"
                                >
                                  <Package className="w-3 h-3 text-emerald-600 shrink-0" />
                                  <span className="font-semibold text-slate-800">{it.name || 'Saman'}</span>
                                  <span className="text-slate-500 font-mono-numbers">
                                    ({it.qty} {it.unit || 'pcs'} × ₹{it.rate} = ₹{((Number(it.qty) || 0) * (Number(it.rate) || 0)).toFixed(0)})
                                  </span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="py-16 text-center text-slate-400 space-y-2">
              <Receipt className="w-10 h-10 text-slate-300 mx-auto" />
              <h4 className="font-bold text-slate-700 text-sm">Grahak Chunein (Select Customer)</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Left list me se kisi bhi grahak par click karke unka pura len-den aur statement yahan dekhein.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: Naya Grahak Jodein */}
      {isAddCustomerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                <UserPlus className="w-4 h-4 text-emerald-600" />
                <span>Naya Grahak Khata Jodein</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddCustomerOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddCustomer} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Grahak Ka Naam (Name) *</label>
                <input
                  type="text"
                  required
                  value={newCustName}
                  onChange={e => setNewCustName(e.target.value)}
                  placeholder="e.g. Ramesh Patel"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">WhatsApp Number (10 Digit) *</label>
                <input
                  type="tel"
                  required
                  value={newCustPhone}
                  onChange={e => setNewCustPhone(e.target.value)}
                  placeholder="e.g. 9820112345"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pata / Address (Optional)</label>
                <input
                  type="text"
                  value={newCustAddress}
                  onChange={e => setNewCustAddress(e.target.value)}
                  placeholder="e.g. Shop No. 12, Main Market"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Purana Baaki Udhar (Opening Balance ₹)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={newCustOpeningBal}
                  onChange={e => {
                    const raw = e.target.value
                      .replace(/[^0-9.]/g, '')
                      .replace(/(\..*)\./g, '$1')
                      .replace(/^0+(?=\d)/, '');
                    setNewCustOpeningBal(raw);
                  }}
                  placeholder="0.00"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-bold font-mono-numbers text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddCustomerOpen(false)}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-xs active:scale-95"
                >
                  Save Grahak
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Add or Edit Transaction (With Saman List & Ghatane-Badhane ke options) */}
      {isAddTxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <div className="flex items-center gap-2">
                <div
                  className={`p-1.5 rounded-lg ${
                    txType === 'gave' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {txType === 'gave' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {editingTxId ? 'Entry Edit Karein (सामान / राशि बदलें)' : (txType === 'gave' ? 'Udhar Diya (सामान बेचा)' : 'Paisa Jama Hua (पेमेंट मिली)')}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {editingTxId ? 'Saman ki sankhya ghatayein ya badhayein aur save karein' : 'Naya len-den aur saman ki detail darj karein'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsAddTxOpen(false);
                  setEditingTxId(null);
                }}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTransaction} className="space-y-4 text-xs">
              {/* Type Switcher (Udhar Diya vs Jama Hua) */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setTxType('gave')}
                  className={`py-2 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                    txType === 'gave'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>Udhar Diya (Diye)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTxType('got')}
                  className={`py-2 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                    txType === 'got'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ArrowDownLeft className="w-3.5 h-3.5" />
                  <span>Jama Mila (Mile)</span>
                </button>
              </div>

              {/* SAMAN / ITEMS SECTION (सामान जोड़ें / घटाएं / बढ़ाएं) */}
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-bold text-slate-800 text-xs">
                    <Package className="w-4 h-4 text-emerald-600" />
                    <span>Saman Ki List (Items जोड़ें / घटाएं)</span>
                    <span className="text-[10px] font-normal text-slate-500">
                      ({txItems.length} Saman)
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddItemRow}
                    className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-[11px] font-bold shadow-2xs active:scale-95 transition"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Saman Jodein</span>
                  </button>
                </div>

                {/* Items Rows */}
                {txItems.length === 0 ? (
                  <div className="text-center py-3 bg-white rounded-lg border border-dashed border-slate-200 text-slate-400 text-[11px]">
                    <p>Koi saman list nahi hai. Seedhe raashi bhi daal sakte hain,</p>
                    <button
                      type="button"
                      onClick={handleAddItemRow}
                      className="text-emerald-700 font-bold underline mt-1 hover:text-emerald-800"
                    >
                      ya yahan click karke Saman (Items) jodein
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {txItems.map((item, idx) => {
                      const itemSubtotal = (Number(item.qty) || 0) * (Number(item.rate) || 0);
                      return (
                        <div
                          key={item.id}
                          className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs space-y-2"
                        >
                          {/* Row 1: Item Name & Delete */}
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-slate-400 w-4">{idx + 1}.</span>
                            <input
                              type="text"
                              value={item.name}
                              onChange={e => handleUpdateItem(item.id, 'name', e.target.value)}
                              placeholder="Saman Ka Naam (e.g. Chawal, Tel, Sugar)"
                              className="flex-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md font-semibold text-slate-900 text-xs focus:bg-white focus:ring-1 focus:ring-emerald-500"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(item.id)}
                              className="text-slate-300 hover:text-rose-600 p-1"
                              title="Saman hatayein"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Row 2: Qty with +/- buttons (Ghatana / Badhana), Unit, Rate, Total */}
                          <div className="grid grid-cols-12 gap-1.5 items-center">
                            {/* Quantity Controls: [-] [qty] [+] */}
                            <div className="col-span-5 flex items-center bg-slate-100 rounded-md border border-slate-200 p-0.5">
                              <button
                                type="button"
                                onClick={() => handleItemQtyChange(item.id, -1)}
                                className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-200 rounded font-bold text-xs active:scale-95"
                                title="Quantity ghatayein (-1)"
                              >
                                -
                              </button>
                              <input
                                type="text"
                                inputMode="decimal"
                                value={item.qty}
                                onChange={e => {
                                  const raw = e.target.value
                                    .replace(/[^0-9.]/g, '')
                                    .replace(/(\..*)\./g, '$1')
                                    .replace(/^0+(?=\d)/, '');
                                  handleUpdateItem(item.id, 'qty', raw);
                                }}
                                onBlur={() => {
                                  const parsed = Number(item.qty);
                                  handleUpdateItem(item.id, 'qty', !Number.isFinite(parsed) || parsed <= 0 ? 1 : parsed);
                                }}
                                className="w-full text-center bg-transparent font-bold font-mono-numbers text-xs text-slate-900 focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => handleItemQtyChange(item.id, 1)}
                                className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-200 rounded font-bold text-xs active:scale-95"
                                title="Quantity badhayein (+1)"
                              >
                                +
                              </button>
                            </div>

                            {/* Unit selector */}
                            <div className="col-span-3">
                              <select
                                value={item.unit || 'pcs'}
                                onChange={e => handleUpdateItem(item.id, 'unit', e.target.value)}
                                className="w-full px-1.5 py-1 bg-slate-50 border border-slate-200 rounded-md text-[11px] text-slate-700"
                              >
                                <option value="pcs">Pcs</option>
                                <option value="kg">Kg</option>
                                <option value="gram">Gram</option>
                                <option value="litre">Ltr</option>
                                <option value="packet">Pkt</option>
                                <option value="bori">Bori</option>
                                <option value="box">Box</option>
                                <option value="meter">Mtr</option>
                              </select>
                            </div>

                            {/* Rate input */}
                            <div className="col-span-4 relative">
                              <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">₹</span>
                              <input
                                type="text"
                                inputMode="decimal"
                                value={item.rate}
                                onFocus={() => {
                                  if (item.rate === 0 || item.rate === '0') {
                                    handleUpdateItem(item.id, 'rate', '');
                                  }
                                }}
                                onChange={e => {
                                  const raw = e.target.value
                                    .replace(/[^0-9.]/g, '')
                                    .replace(/(\..*)\./g, '$1')
                                    .replace(/^0+(?=\d)/, '');
                                  handleUpdateItem(item.id, 'rate', raw);
                                }}
                                onBlur={() => {
                                  const parsed = Number(item.rate);
                                  handleUpdateItem(item.id, 'rate', !Number.isFinite(parsed) || parsed < 0 ? 0 : parsed);
                                }}
                                placeholder="0"
                                className="w-full pl-4 pr-1.5 py-1 bg-slate-50 border border-slate-200 rounded-md font-mono-numbers text-xs text-slate-900 focus:bg-white"
                              />
                            </div>
                          </div>

                          {/* Item Subtotal display */}
                          {itemSubtotal > 0 && (
                            <div className="text-right text-[11px] font-semibold text-slate-500 pt-0.5">
                              Kul: <span className="font-mono-numbers font-bold text-emerald-700">₹{itemSubtotal.toFixed(2)}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* RAASHI / AMOUNT SECTION (With Quick +/- Adjuster Buttons) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">Kul Raashi (Total Amount in ₹) *</label>
                  {txItems.length > 0 && (
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                      Saman se auto-sum: ₹
                      {txItems
                        .reduce((acc, it) => acc + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0)
                        .toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-lg">₹</span>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    required
                    value={txAmount}
                    onChange={e => setTxAmount(e.target.value)}
                    placeholder="e.g. 1500"
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-lg font-black font-mono-numbers text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Quick Ghatana / Badhana buttons for amount */}
                <div className="mt-1.5 flex items-center gap-1 flex-wrap">
                  <span className="text-[10px] text-slate-400 font-semibold mr-1">Rashi Badlein:</span>
                  <button
                    type="button"
                    onClick={() => handleQuickAdjustAmount(-100)}
                    className="px-2 py-0.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded text-[10px] font-bold"
                  >
                    -₹100
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAdjustAmount(-50)}
                    className="px-2 py-0.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded text-[10px] font-bold"
                  >
                    -₹50
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAdjustAmount(-10)}
                    className="px-2 py-0.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded text-[10px] font-bold"
                  >
                    -₹10
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAdjustAmount(10)}
                    className="px-2 py-0.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-[10px] font-bold"
                  >
                    +₹10
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAdjustAmount(50)}
                    className="px-2 py-0.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-[10px] font-bold"
                  >
                    +₹50
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAdjustAmount(100)}
                    className="px-2 py-0.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-[10px] font-bold"
                  >
                    +₹100
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAdjustAmount(500)}
                    className="px-2 py-0.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-[10px] font-bold"
                  >
                    +₹500
                  </button>
                </div>
              </div>

              {/* DATE & NOTE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tarikh (Date)</label>
                  <input
                    type="date"
                    value={txDate}
                    onChange={e => setTxDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Vivaran / Note</label>
                  <input
                    type="text"
                    value={txNote}
                    onChange={e => setTxNote(e.target.value)}
                    placeholder="e.g. 5 Bori Chawal, UPI"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white text-xs"
                  />
                </div>
              </div>

              {/* SUBMIT & CANCEL BUTTONS */}
              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddTxOpen(false);
                    setEditingTxId(null);
                  }}
                  className="px-3.5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 text-white rounded-lg font-bold shadow-xs active:scale-95 transition ${
                    txType === 'gave' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {editingTxId
                    ? '✓ Badlaav Save Karein (Update Entry)'
                    : txType === 'gave'
                    ? 'Udhar Darj Karein'
                    : 'Jama Darj Karein'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Edit Customer Details */}
      {isEditCustomerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                <Edit3 className="w-4 h-4 text-blue-600" />
                <span>Grahak Ki Detail Badlein (Edit Customer)</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsEditCustomerOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEditCustomer} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Grahak Ka Naam (Name) *</label>
                <input
                  type="text"
                  required
                  value={editCustName}
                  onChange={e => setEditCustName(e.target.value)}
                  placeholder="e.g. Ramesh Patel"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">WhatsApp / Phone Number</label>
                <input
                  type="tel"
                  value={editCustPhone}
                  onChange={e => setEditCustPhone(e.target.value)}
                  placeholder="e.g. 9820112345"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pata / Address (Optional)</label>
                <input
                  type="text"
                  value={editCustAddress}
                  onChange={e => setEditCustAddress(e.target.value)}
                  placeholder="e.g. Shop No. 12, Main Market"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditCustomerOpen(false)}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-xs active:scale-95"
                >
                  ✓ Detail Save Karein
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: RESTORE KHATA BACKUP (Dual Mode: File Upload or WhatsApp Text Paste) */}
      {isRestoreModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-50 text-blue-700 rounded-xl">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Khata Data Restore Karein (बैकअप लोड करें)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Phone badalne ya purana hisaab wapas laane ke liye
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsRestoreModalOpen(false);
                  setRestoreError(null);
                  setRestoreJsonInput('');
                  setRestoreSelectedFileName('');
                }}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Error Banner */}
            {restoreError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2 text-xs text-rose-800 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="font-semibold">{restoreError}</span>
              </div>
            )}

            {/* Live Detected Preview Banner */}
            {restorePreview && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2 text-xs text-emerald-900 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">✓ Valid Backup Data Mila: </span>
                  <span>
                    <strong>{restorePreview.customerCount}</strong> Grahak aur kul{' '}
                    <strong>{restorePreview.txCount}</strong> len-den entries
                    {restorePreview.shopName ? ` (${restorePreview.shopName})` : ''} restore hone ke liye taiyar hain.
                  </span>
                </div>
              </div>
            )}

            {/* Method 1: File Upload */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <FileDown className="w-4 h-4 text-blue-600" />
                <span>Tarika 1: Phone / Computer Se File Chunein</span>
              </span>
              <p className="text-[11px] text-slate-500">
                Aapke phone me download hui <strong>.JSON</strong> backup file chunein.
              </p>

              <div className="pt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => restoreKhataInputRef.current?.click()}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm transition active:scale-95 cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-emerald-400" />
                  <span>Backup File Chunein (.json)</span>
                </button>
                {restoreSelectedFileName && (
                  <span className="text-xs font-semibold text-slate-700 truncate max-w-[200px]">
                    📄 {restoreSelectedFileName}
                  </span>
                )}
              </div>
            </div>

            {/* Method 2: Direct WhatsApp Paste */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Copy className="w-4 h-4 text-emerald-600" />
                <span>Tarika 2: Ya WhatsApp Ka Text Yahan Paste Karein</span>
              </span>
              <p className="text-[11px] text-slate-500">
                Agar phone me file nahi mil rahi hai, toh WhatsApp se backup text copy karke seedhe yahan paste karein:
              </p>

              <textarea
                rows={4}
                value={restoreJsonInput}
                onChange={e => {
                  setRestoreJsonInput(e.target.value);
                  setRestoreError(null);
                }}
                placeholder="WhatsApp par aayi JSON backup file ka text yahan paste karein..."
                className="w-full p-2.5 text-xs font-mono bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setIsRestoreModalOpen(false);
                  setRestoreError(null);
                  setRestoreJsonInput('');
                  setRestoreSelectedFileName('');
                }}
                className="px-3.5 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-semibold text-xs"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => applyRestoreData(restoreJsonInput)}
                disabled={!restoreJsonInput.trim()}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl shadow-xs transition active:scale-95 flex items-center gap-1.5 ${
                  restoreJsonInput.trim()
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>✓ Data Restore Karein</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: In-App Confirm Action Modal (replaces iframe-blocked window.confirm) */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">{confirmDialog.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{confirmDialog.message}</p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = confirmDialog.onConfirm;
                  setConfirmDialog(null);
                  action();
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-xs transition cursor-pointer"
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: In-App Confirm Action Modal (replaces iframe-blocked window.confirm) */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">{confirmDialog.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{confirmDialog.message}</p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = confirmDialog.onConfirm;
                  setConfirmDialog(null);
                  action();
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-xs transition cursor-pointer"
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Google AdSense In-Feed Slot (Hidden until filled) */}
      <div className="adsense-slot-wrapper no-print" data-slot-key="khata-book-infeed" aria-hidden="true">
        <ins
          className="adsbygoogle hidden"
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          data-ad-slot="khata-book-infeed"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>

      {/* Share Khata Book Tool on WhatsApp */}
      <WhatsAppShareButton variant="banner" />

      {/* FAQs Section (Khata Book & WhatsApp Reminder FAQs) */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4 sm:p-6 space-y-4 no-print">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <HelpCircle className="w-4 h-4 text-emerald-600" />
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Frequently Asked Questions (Udhar Khata Book &amp; WhatsApp FAQs)
          </h2>
        </div>

        <div className="space-y-2.5">
          {KHATA_BOOK_FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-xl transition-all ${
                  isOpen ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full text-left p-3 sm:p-3.5 flex items-center justify-between gap-3 font-semibold text-xs sm:text-sm text-slate-900"
                >
                  <span className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">Q.</span>
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-3 sm:px-3.5 pb-3 sm:pb-3.5 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-emerald-100/60 mt-1 pl-8">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default KhataBookApp;
