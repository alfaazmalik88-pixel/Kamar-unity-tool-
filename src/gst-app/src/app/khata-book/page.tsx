'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  RotateCcw,
  History,
  Save,
  FileDown,
  Upload,
  Copy,
  ShieldCheck,
  Edit3,
  Package,
  PlusCircle,
  MinusCircle,
  ShoppingBag,
  ChevronUp,
  X,
} from 'lucide-react';

export interface KhataItem {
  id: string;
  name: string;
  qty: number;
  rate: number;
  unit?: string;
}

export interface KhataTransaction {
  id: string;
  date: string;
  type: 'udhar' | 'jama'; // 'udhar' = Diya / Debit, 'jama' = Liya / Credit
  amount: number;
  note: string;
  items?: KhataItem[];
}

export interface KhataCustomer {
  id: string;
  name: string;
  phone: string;
  address?: string;
  transactions: KhataTransaction[];
}

export interface KhataBackupData {
  version: string;
  exportedAt: string;
  shopName: string;
  customers: KhataCustomer[];
}

const STORAGE_KEY_CUSTOMERS = 'billvyapar_khatabook_customers';
const STORAGE_KEY_SHOPNAME = 'billvyapar_khatabook_shopname';

const INITIAL_DEMO_CUSTOMERS: KhataCustomer[] = [
  {
    id: 'c1',
    name: 'Ramesh Patel (Patel Kirana)',
    phone: '9820112345',
    address: 'Shop No. 5, Main Market, Mumbai',
    transactions: [
      {
        id: 't1',
        date: '2026-10-15',
        type: 'udhar',
        amount: 5500,
        note: '5 Bori Basmati Chawal',
        items: [{ id: 'i1', name: 'Basmati Chawal', qty: 5, rate: 1100, unit: 'bori' }],
      },
      {
        id: 't2',
        date: '2026-10-18',
        type: 'jama',
        amount: 2000,
        note: 'UPI Payment mili',
      },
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
        type: 'udhar',
        amount: 3200,
        note: 'Electrical items & switch sockets',
        items: [
          { id: 'i2', name: 'LED Bulbs (9W)', qty: 10, rate: 120, unit: 'pcs' },
          { id: 'i3', name: 'Switch Socket Board', qty: 4, rate: 500, unit: 'pcs' },
        ],
      },
      {
        id: 't4',
        date: '2026-10-19',
        type: 'jama',
        amount: 1500,
        note: 'Cash vasooli jama',
      },
    ],
  },
];

export default function KhataBookPage() {
  const [customers, setCustomers] = useState<KhataCustomer[]>(() => {
    if (typeof window === 'undefined') return INITIAL_DEMO_CUSTOMERS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CUSTOMERS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('LocalStorage read error:', e);
    }
    return INITIAL_DEMO_CUSTOMERS;
  });

  const [shopName, setShopName] = useState<string>(() => {
    if (typeof window === 'undefined') return 'Sharma General Store';
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SHOPNAME);
      if (saved) return saved;
    } catch {
      // fallback
    }
    return 'Sharma General Store';
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'pending' | 'settled'>('all');
  const [expandedCustomerId, setExpandedCustomerId] = useState<string | null>('c1');

  // Customer Modal state
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [newCustAddress, setNewCustAddress] = useState('');
  const [newCustOpeningBal, setNewCustOpeningBal] = useState<number>(0);

  // Edit Customer Modal
  const [isEditCustomerOpen, setIsEditCustomerOpen] = useState(false);
  const [editCustId, setEditCustId] = useState('');
  const [editCustName, setEditCustName] = useState('');
  const [editCustPhone, setEditCustPhone] = useState('');
  const [editCustAddress, setEditCustAddress] = useState('');

  // Transaction Modal state
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTxId, setEditingTxId] = useState<string | null>(null);
  const [txCustomerId, setTxCustomerId] = useState<string>('');
  const [txType, setTxType] = useState<'udhar' | 'jama'>('udhar');
  const [txAmount, setTxAmount] = useState<string>('');
  const [txNote, setTxNote] = useState<string>('');
  const [txDate, setTxDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [txItems, setTxItems] = useState<KhataItem[]>([]);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOMERS, JSON.stringify(customers));
      localStorage.setItem(STORAGE_KEY_SHOPNAME, shopName);
    } catch (e) {
      console.error('LocalStorage write error:', e);
    }
  }, [customers, shopName]);

  // Balance calculation for each customer
  const customerBalances = useMemo(() => {
    const map: Record<string, { totalUdhar: number; totalJama: number; balance: number }> = {};
    customers.forEach(cust => {
      let totalUdhar = 0;
      let totalJama = 0;
      cust.transactions.forEach(tx => {
        const val = Number(tx.amount) || 0;
        if (tx.type === 'udhar') totalUdhar += val;
        if (tx.type === 'jama') totalJama += val;
      });
      map[cust.id] = {
        totalUdhar,
        totalJama,
        balance: totalUdhar - totalJama,
      };
    });
    return map;
  }, [customers]);

  // Overall dashboard totals
  const overallTotals = useMemo(() => {
    let totalPendingUdhar = 0;
    let totalCollectedJama = 0;
    Object.values(customerBalances).forEach(b => {
      if (b.balance > 0) totalPendingUdhar += b.balance;
      totalCollectedJama += b.totalJama;
    });
    return {
      totalPendingUdhar,
      totalCollectedJama,
      totalCustomers: customers.length,
    };
  }, [customerBalances, customers]);

  // Filtered customer list
  const filteredCustomers = useMemo(() => {
    return customers
      .filter(c => {
        const query = searchTerm.toLowerCase();
        const matches = c.name.toLowerCase().includes(query) || (c.phone && c.phone.includes(query));
        if (!matches) return false;
        const bal = customerBalances[c.id]?.balance || 0;
        if (filterType === 'pending') return bal > 0;
        if (filterType === 'settled') return bal <= 0;
        return true;
      })
      .sort((a, b) => {
        const balA = customerBalances[a.id]?.balance || 0;
        const balB = customerBalances[b.id]?.balance || 0;
        return balB - balA;
      });
  }, [customers, searchTerm, filterType, customerBalances]);

  // Expand / collapse customer accordion
  const toggleCustomer = (id: string) => {
    setExpandedCustomerId(prev => (prev === id ? null : id));
  };

  // 1. BACKUP / DOWNLOAD KHATA (.JSON)
  const handleDownloadBackup = () => {
    try {
      const backupPayload: KhataBackupData = {
        version: '1.0',
        exportedAt: new Date().toISOString(),
        shopName: shopName || 'BillVyapar Shop',
        customers,
      };

      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupPayload, null, 2));
      const today = new Date().toISOString().split('T')[0];
      const filename = `KhataBook_Backup_${today}.json`;

      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', filename);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();

      showToast('✓ Backup file download ho gayi! Hafte mein ek baar Backup download karke apne WhatsApp par bhej lein, taaki phone khone ya badalne par hisaab safe rahe.');
    } catch {
      showToast('Backup download karne me truti aayi.');
    }
  };

  // 2. RESTORE / LOAD IN NEW PHONE (.JSON) WITH EXACT VALIDATION & BROAD COMPATIBILITY
  const handleRestoreBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      try {
        let rawContent = (event.target?.result as string || '').trim();
        if (rawContent.startsWith('```json')) {
          rawContent = rawContent.replace(/^```json/, '').replace(/```$/, '').trim();
        } else if (rawContent.startsWith('```')) {
          rawContent = rawContent.replace(/^```/, '').replace(/```$/, '').trim();
        }

        const parsed = JSON.parse(rawContent);

        let importedCustomers: any[] = [];
        let importedShopName: string | null = null;

        if (parsed && typeof parsed === 'object') {
          if (parsed.shopName && typeof parsed.shopName === 'string') {
            importedShopName = parsed.shopName;
          }
          if (Array.isArray(parsed.customers)) {
            importedCustomers = parsed.customers;
          } else if (Array.isArray(parsed.parties)) {
            importedCustomers = parsed.parties;
          } else if (Array.isArray(parsed.data)) {
            importedCustomers = parsed.data;
          } else if (Array.isArray(parsed)) {
            importedCustomers = parsed;
          } else if (parsed.backup && Array.isArray(parsed.backup.customers)) {
            importedCustomers = parsed.backup.customers;
          }
        }

        if (!Array.isArray(importedCustomers) || importedCustomers.length === 0) {
          showToast('Galat format! Kripya valid KhataBook .JSON backup file upload karein.');
          return;
        }

        let totalTxs = 0;
        // Validate customer and transaction structure
        const validated: KhataCustomer[] = importedCustomers.map((c: any, idx: number) => {
          const rawTxs = Array.isArray(c.transactions)
            ? c.transactions
            : Array.isArray(c.entries)
            ? c.entries
            : [];

          return {
            id: c.id || `c_restored_${Date.now()}_${idx}`,
            name: c.name || `Grahak ${idx + 1}`,
            phone: c.phone || '',
            address: c.address || '',
            transactions: rawTxs.map((t: any, tIdx: number) => {
              totalTxs++;
              const rawType = String(t.type || '').toLowerCase().trim();
              const isJama =
                rawType === 'jama' ||
                rawType === 'got' ||
                rawType === 'credit' ||
                rawType === 'cr' ||
                rawType === 'liya' ||
                rawType === 'in' ||
                rawType === 'received';

              let amt = 0;
              if (typeof t.amount === 'number') amt = t.amount;
              else if (typeof t.amount === 'string') amt = parseFloat(t.amount.replace(/,/g, '')) || 0;

              return {
                id: t.id || `tx_restored_${Date.now()}_${tIdx}`,
                date: t.date || new Date().toISOString().split('T')[0],
                type: (isJama ? 'jama' : 'udhar') as 'jama' | 'udhar',
                amount: Math.abs(amt),
                note: t.note || (isJama ? 'Jama Hua' : 'Udhar Diya'),
                items: Array.isArray(t.items) ? t.items : undefined,
              };
            }),
          };
        });

        setCustomers(validated);
        if (importedShopName) setShopName(importedShopName);

        // Immediate write to localStorage for guaranteed cross-device persistence
        try {
          localStorage.setItem(STORAGE_KEY_CUSTOMERS, JSON.stringify(validated));
          localStorage.setItem('gstcalc_khatabook_customers', JSON.stringify(validated));
          if (importedShopName) {
            localStorage.setItem(STORAGE_KEY_SHOPNAME, importedShopName);
            localStorage.setItem('gstcalc_khatabook_shopname', importedShopName);
          }
        } catch (e) {
          console.error('LocalStorage write error:', e);
        }

        showToast(`✓ Safalta! ${validated.length} Grahakon ka poora khata (${totalTxs} len-den) restore ho gaya.`);
        if (validated.length > 0) {
          setExpandedCustomerId(validated[0].id);
        }
      } catch (err) {
        console.error('Restore error:', err);
        showToast('JSON backup file padhne me truti aayi. Kripya sahi file chunein.');
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };

    reader.onerror = () => {
      showToast('File read nahi ho saki. Kripya dubara koshish karein.');
      if (fileInputRef.current) fileInputRef.current.value = '';
    };

    reader.readAsText(file);
  };

  // 3. SHARE / REMINDER ON WHATSAPP
  const sendWhatsAppReminder = (customer: KhataCustomer) => {
    if (!customer.phone || !customer.phone.trim()) {
      showToast('Kripya pehle grahak ka WhatsApp number darj karein!');
      return;
    }

    let cleanPhone = customer.phone.replace(/\D/g, '');
    if (cleanPhone.length === 10) cleanPhone = '91' + cleanPhone;

    const balInfo = customerBalances[customer.id] || { totalUdhar: 0, totalJama: 0, balance: 0 };
    const pending = balInfo.balance;
    const todayStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    // Item summary preview
    const itemsList: string[] = [];
    customer.transactions.forEach(t => {
      if (t.items && t.items.length > 0) {
        t.items.forEach(it => {
          itemsList.push(`• ${it.name} (${it.qty} ${it.unit || 'pcs'} × ₹${it.rate} = ₹${(it.qty * it.rate).toFixed(0)})`);
        });
      }
    });

    let itemsSnippet = '';
    if (itemsList.length > 0) {
      itemsSnippet = `\n\n📦 *Saman Vivaran:*\n${itemsList.slice(0, 5).join('\n')}`;
    }

    let message = '';
    if (pending > 0) {
      message = `Namaste *${customer.name}* ji,\n\nYeh *${shopName || 'BillVyapar'}* ki taraf se aapke hisab ka vivaran hai:\n• Kul Udhar Diya: *₹${balInfo.totalUdhar.toLocaleString('en-IN')}*\n• Kul Jama Mila: *₹${balInfo.totalJama.toLocaleString('en-IN')}*\n👉 *Net Baaki Rashi (Due): ₹${pending.toLocaleString('en-IN')}*${itemsSnippet}\n\n📅 Tarikh: ${todayStr}\n\nKripya baaki rashi ka bhugtan samay par karein. Kisi bhi jaankari ke liye sampark karein.\nDhanyawad! 🙏`;
    } else if (pending === 0) {
      message = `Namaste *${customer.name}* ji,\n\n*${shopName || 'BillVyapar'}* me aapka poora hisab chukta ho gaya hai (*₹0 Baaki*).\nHumse judne ke liye dhanyawad! 🙏`;
    } else {
      message = `Namaste *${customer.name}* ji,\n\n*${shopName || 'BillVyapar'}* me aapka *₹${Math.abs(pending).toLocaleString('en-IN')}* ka advance jama balance hai.\nDhanyawad! 🙏`;
    }

    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    showToast(`✓ ${customer.name} ko WhatsApp par reminder bhej diya gaya!`);
  };

  // Add Customer Form Submit
  const handleAddCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName.trim()) {
      showToast('Grahak ka naam daalna anivarya hai.');
      return;
    }

    const newId = 'c_' + Date.now();
    const initialTxs: KhataTransaction[] = [];
    if (newCustOpeningBal > 0) {
      initialTxs.push({
        id: 'tx_' + Date.now(),
        date: new Date().toISOString().split('T')[0],
        type: 'udhar',
        amount: newCustOpeningBal,
        note: 'Purana Baaki Udhar (Opening Balance)',
      });
    }

    const newCust: KhataCustomer = {
      id: newId,
      name: newCustName.trim(),
      phone: newCustPhone.trim(),
      address: newCustAddress.trim(),
      transactions: initialTxs,
    };

    setCustomers(prev => [newCust, ...prev]);
    setExpandedCustomerId(newId);
    setIsAddCustomerOpen(false);
    setNewCustName('');
    setNewCustPhone('');
    setNewCustAddress('');
    setNewCustOpeningBal(0);
    showToast(`✓ Naya grahak "${newCust.name}" safalta-purvak joda gaya!`);
  };

  // Open Edit Customer Modal
  const handleOpenEditCustomer = (cust: KhataCustomer) => {
    setEditCustId(cust.id);
    setEditCustName(cust.name);
    setEditCustPhone(cust.phone || '');
    setEditCustAddress(cust.address || '');
    setIsEditCustomerOpen(true);
  };

  const handleSaveEditCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCustName.trim()) {
      showToast('Grahak ka naam daalna anivarya hai.');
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

  // Delete Customer
  const handleDeleteCustomer = (id: string, name: string) => {
    if (confirm(`Kya aap "${name}" aur unka poora khata record delete karna chahte hain?`)) {
      setCustomers(prev => prev.filter(c => c.id !== id));
      if (expandedCustomerId === id) setExpandedCustomerId(null);
      showToast(`Grahak "${name}" ka khata delete ho gaya.`);
    }
  };

  // Transaction Modal Handlers
  const handleOpenAddTx = (custId: string, type: 'udhar' | 'jama') => {
    setTxCustomerId(custId);
    setTxType(type);
    setEditingTxId(null);
    setTxAmount('');
    setTxNote(type === 'udhar' ? 'Saman Udhar Diya' : 'Paisa Jama Hua');
    setTxDate(new Date().toISOString().split('T')[0]);
    setTxItems([]);
    setIsTxModalOpen(true);
  };

  const handleOpenEditTx = (cust: KhataCustomer, tx: KhataTransaction) => {
    setTxCustomerId(cust.id);
    setEditingTxId(tx.id);
    setTxType(tx.type);
    setTxAmount(tx.amount.toString());
    setTxNote(tx.note);
    setTxDate(tx.date);
    setTxItems(tx.items ? JSON.parse(JSON.stringify(tx.items)) : []);
    setIsTxModalOpen(true);
  };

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

  const handleUpdateItemRow = (id: string, field: keyof KhataItem, val: string | number) => {
    setTxItems(prev => {
      const updated = prev.map(item => (item.id === id ? { ...item, [field]: val } : item));
      if (field === 'qty' || field === 'rate') {
        const sum = updated.reduce((acc, it) => acc + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
        if (sum > 0) setTxAmount(sum.toString());
      }
      return updated;
    });
  };

  const handleItemQtyDelta = (id: string, delta: number) => {
    setTxItems(prev => {
      const updated = prev.map(item => {
        if (item.id === id) {
          const next = Math.max(0.1, Math.round(((Number(item.qty) || 0) + delta) * 10) / 10);
          return { ...item, qty: next };
        }
        return item;
      });
      const sum = updated.reduce((acc, it) => acc + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
      if (sum > 0) setTxAmount(sum.toString());
      return updated;
    });
  };

  const handleRemoveItemRow = (id: string) => {
    setTxItems(prev => {
      const filtered = prev.filter(it => it.id !== id);
      const sum = filtered.reduce((acc, it) => acc + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
      if (filtered.length > 0 && sum > 0) setTxAmount(sum.toString());
      return filtered;
    });
  };

  const handleSaveTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(txAmount);
    if (isNaN(num) || num <= 0) {
      showToast('Kripya sahi rashi (Amount) darj karein!');
      return;
    }

    const validItems = txItems.filter(it => it.name.trim() !== '');

    let finalNote = txNote.trim();
    if (validItems.length > 0 && (!finalNote || finalNote === 'Saman Udhar Diya' || finalNote === 'Paisa Jama Hua')) {
      finalNote = validItems.map(it => `${it.name} (${it.qty} ${it.unit || 'pcs'})`).join(', ');
    }

    if (editingTxId) {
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
                note: finalNote || (txType === 'udhar' ? 'Udhar Diya' : 'Jama Hua'),
                items: validItems.length > 0 ? validItems : undefined,
              };
            }),
          };
        })
      );
      showToast('✓ Entry safalta-purvak update ho gayi!');
    } else {
      const newTx: KhataTransaction = {
        id: 'tx_' + Date.now(),
        date: txDate,
        type: txType,
        amount: num,
        note: finalNote || (txType === 'udhar' ? 'Udhar Diya' : 'Jama Hua'),
        items: validItems.length > 0 ? validItems : undefined,
      };

      setCustomers(prev =>
        prev.map(c => (c.id === txCustomerId ? { ...c, transactions: [newTx, ...c.transactions] } : c))
      );
      showToast(txType === 'udhar' ? `✓ ₹${num} Udhar Darj Hua` : `✓ ₹${num} Jama Hua!`);
    }

    setIsTxModalOpen(false);
  };

  const handleDeleteTx = (custId: string, txId: string) => {
    if (confirm('Kya aap yeh len-den entry delete karna chahte hain?')) {
      setCustomers(prev =>
        prev.map(c => (c.id === custId ? { ...c, transactions: c.transactions.filter(t => t.id !== txId) } : c))
      );
      showToast('Entry delete kar di gayi.');
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 sm:space-y-6 pb-12 px-2 sm:px-4">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold animate-in fade-in slide-in-from-top-3 border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hidden file input for Restore */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleRestoreBackup}
        accept=".json,application/json,text/plain,text/json,*/*"
        className="hidden"
      />

      {/* Header & Backup/Restore Action Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>BillVyapar.in Khata Book</span>
              </span>
              <span className="text-xs text-slate-500">• 100% Free &amp; Offline</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              Dukandar Udhar-Jama Bahi Khata
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Grahakon ka udhar hisab rakhein, saman jodein aur WhatsApp par 1-click payment reminder bhejein.
            </p>
          </div>

          {/* Master Action Buttons: Backup, Restore, Add Customer */}
          <div className="flex items-center gap-2 flex-wrap self-start lg:self-auto">
            {/* 1. BACKUP BUTTON */}
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition active:scale-95 shadow-sm cursor-pointer"
              title="KhataBook_Backup_YYYY-MM-DD.json download karein"
            >
              <FileDown className="w-4 h-4" />
              <span>Backup (.JSON)</span>
            </button>

            {/* 2. RESTORE BUTTON */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition active:scale-95 shadow-sm cursor-pointer"
              title="Naye phone me khata load karne ke liye JSON backup file upload karein"
            >
              <Upload className="w-4 h-4 text-emerald-400" />
              <span>Restore (.JSON)</span>
            </button>

            {/* 3. ADD CUSTOMER BUTTON */}
            <button
              type="button"
              onClick={() => setIsAddCustomerOpen(true)}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition active:scale-95 shadow-sm cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>+ Naya Grahak</span>
            </button>
          </div>
        </div>

        {/* Shop Name & Privacy Assurance */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-500">Dukan Ka Naam:</span>
            <input
              type="text"
              value={shopName}
              onChange={e => setShopName(e.target.value)}
              className="border-b border-dashed border-slate-300 font-bold text-slate-900 focus:outline-none focus:border-emerald-600 px-1 py-0.5 bg-transparent"
              placeholder="Apni Dukan Ka Naam"
            />
          </div>
          <div className="text-emerald-700 font-medium flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero Server Cost • Poora Data Aapke Phone Me Safe Rehta Hai</span>
          </div>
        </div>
      </div>

      {/* Weekly WhatsApp Backup Advisory Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/90 rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm text-amber-950 shadow-2xs flex items-start gap-3">
        <div className="p-2 bg-amber-100 text-amber-800 rounded-xl shrink-0 mt-0.5">
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
        </div>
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

      {/* 3 Overview Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Card 1: Market Me Baaki (Total Pending Udhar) */}
        <div className="bg-gradient-to-br from-rose-50 to-white rounded-2xl p-4 border border-rose-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-rose-700 uppercase tracking-wide">
            <span>Market Me Baaki (Lena Hai)</span>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          </div>
          <div className="text-2xl font-black text-rose-900 font-mono-numbers">
            ₹{overallTotals.totalPendingUdhar.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-500">
            {customers.filter(c => (customerBalances[c.id]?.balance || 0) > 0).length} grahakon par udhar baaki hai
          </p>
        </div>

        {/* Card 2: Total Jama Hua (Vasooli) */}
        <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-4 border border-emerald-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-700 uppercase tracking-wide">
            <span>Kul Jama Hua (Vasooli)</span>
            <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-900 font-mono-numbers">
            ₹{overallTotals.totalCollectedJama.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-500">Received cash &amp; online payment collection</p>
        </div>

        {/* Card 3: Total Grahak */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-4 border border-blue-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-blue-700 uppercase tracking-wide">
            <span>Kul Khate (Parties)</span>
            <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-blue-900 font-mono-numbers">
            {overallTotals.totalCustomers}
          </div>
          <p className="text-[11px] text-slate-500">Active customer ledger accounts</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Grahak ka naam ya mobile number khojein..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg transition ${
              filterType === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Sabhi ({customers.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('pending')}
            className={`px-3 py-1.5 rounded-lg transition ${
              filterType === 'pending' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Baaki Udhar
          </button>
          <button
            type="button"
            onClick={() => setFilterType('settled')}
            className={`px-3 py-1.5 rounded-lg transition ${
              filterType === 'settled' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Chukta (Zero)
          </button>
        </div>
      </div>

      {/* Customer List Accordion */}
      <div className="space-y-3">
        {filteredCustomers.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center text-slate-400 border border-slate-200 space-y-2">
            <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold text-slate-600">Koi grahak nahi mila.</p>
            <button
              type="button"
              onClick={() => setIsAddCustomerOpen(true)}
              className="text-xs font-bold text-emerald-600 hover:underline"
            >
              + Naya Grahak Khata jodein
            </button>
          </div>
        ) : (
          filteredCustomers.map(cust => {
            const balInfo = customerBalances[cust.id] || { totalUdhar: 0, totalJama: 0, balance: 0 };
            const isOverdue = balInfo.balance > 0;
            const isExpanded = expandedCustomerId === cust.id;

            return (
              <div
                key={cust.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isExpanded
                    ? 'border-emerald-500 bg-white shadow-md ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white shadow-2xs'
                }`}
              >
                {/* Header Row - Click to open/close */}
                <div
                  onClick={() => toggleCustomer(cust.id)}
                  className="p-3.5 sm:p-4 cursor-pointer hover:bg-slate-50 transition flex items-start justify-between gap-3 select-none"
                >
                  <div className="flex items-start gap-2.5">
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        toggleCustomer(cust.id);
                      }}
                      className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center font-black text-sm shrink-0 transition ${
                        isExpanded
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 border border-slate-300'
                      }`}
                    >
                      {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>

                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-900 text-sm sm:text-base hover:text-emerald-700">
                          {cust.name}
                        </span>
                        {isOverdue && (
                          <span className="text-[10px] bg-rose-100 text-rose-800 font-extrabold px-1.5 py-0.2 rounded">
                            Baaki
                          </span>
                        )}
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                            isExpanded
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {isExpanded ? '− Khata Khula Hai' : '+ Khata Kholein'}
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

                  {/* Balance Display */}
                  <div className="text-right shrink-0">
                    <div className="text-[10px] uppercase font-bold text-slate-400">
                      {isOverdue ? 'Baaki Raashi' : balInfo.balance < 0 ? 'Advance Jama' : 'Chukta'}
                    </div>
                    <div
                      className={`text-base sm:text-lg font-black font-mono-numbers ${
                        isOverdue ? 'text-rose-600' : balInfo.balance < 0 ? 'text-blue-600' : 'text-emerald-600'
                      }`}
                    >
                      ₹{Math.abs(balInfo.balance).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                {/* Always-Visible Action Bar */}
                <div className="px-3.5 py-2.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* WhatsApp Reminder */}
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        sendWhatsAppReminder(cust);
                      }}
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition active:scale-95 shadow-xs cursor-pointer"
                      title="WhatsApp par payment reminder bhejein"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Reminder</span>
                    </button>

                    {/* Edit Customer */}
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        handleOpenEditCustomer(cust);
                      }}
                      className="p-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-xs transition cursor-pointer"
                      title="Grahak details edit karein"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    {/* Delete Customer */}
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        handleDeleteCustomer(cust.id, cust.name);
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-lg text-xs transition cursor-pointer"
                      title="Grahak ka khata delete karein"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* + Udhar & - Jama Action Buttons */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        handleOpenAddTx(cust.id, 'jama');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2.5 py-1.5 rounded-lg transition active:scale-95 cursor-pointer"
                      title="Paisa Jama Hua (-)"
                    >
                      <MinusCircle className="w-3.5 h-3.5 text-emerald-700" />
                      <span>- Mile (Jama)</span>
                    </button>

                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        handleOpenAddTx(cust.id, 'udhar');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-300 px-2.5 py-1.5 rounded-lg transition active:scale-95 cursor-pointer"
                      title="Saman Udhar Diya (+)"
                    >
                      <Plus className="w-3.5 h-3.5 text-rose-600" />
                      <span>+ Diye (Udhar)</span>
                    </button>
                  </div>
                </div>

                {/* Expanded Customer Detail: Breakdown & All Items */}
                {isExpanded && (
                  <div className="p-3.5 sm:p-5 bg-white border-t border-slate-200 space-y-4 animate-in fade-in slide-in-from-top-2">
                    {/* 3-Card Summary: Udhar, Jama, Baaki */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                        Hisab Ka Breakdown (खाता सारांश)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-rose-700 block">Itna Udhar Diya</span>
                            <span className="text-base font-black text-rose-900 font-mono-numbers">
                              +₹{balInfo.totalUdhar.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <ArrowUpRight className="w-5 h-5 text-rose-600" />
                        </div>

                        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-emerald-700 block">Itna Jama Hua</span>
                            <span className="text-base font-black text-emerald-900 font-mono-numbers">
                              -₹{balInfo.totalJama.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <ArrowDownLeft className="w-5 h-5 text-emerald-600" />
                        </div>

                        <div
                          className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            balInfo.balance > 0
                              ? 'bg-amber-50 border-amber-300'
                              : balInfo.balance < 0
                              ? 'bg-blue-50 border-blue-200'
                              : 'bg-emerald-50 border-emerald-200'
                          }`}
                        >
                          <div>
                            <span
                              className={`text-[10px] uppercase font-bold block ${
                                balInfo.balance > 0 ? 'text-amber-800' : balInfo.balance < 0 ? 'text-blue-800' : 'text-emerald-800'
                              }`}
                            >
                              {balInfo.balance > 0 ? 'Itna Baaki Hai (Lena)' : balInfo.balance < 0 ? 'Advance Jama' : 'Poora Chukta (0)'}
                            </span>
                            <span
                              className={`text-base font-black font-mono-numbers ${
                                balInfo.balance > 0 ? 'text-rose-700' : balInfo.balance < 0 ? 'text-blue-700' : 'text-emerald-700'
                              }`}
                            >
                              ₹{Math.abs(balInfo.balance).toLocaleString('en-IN')}
                            </span>
                          </div>
                          <CheckCircle2 className={`w-5 h-5 ${balInfo.balance > 0 ? 'text-amber-600' : 'text-emerald-600'}`} />
                        </div>
                      </div>
                    </div>

                    {/* All Transactions & Items List */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                        <span className="flex items-center gap-1.5">
                          <Package className="w-4 h-4 text-emerald-600" />
                          <span>Sara Saman &amp; Len-Den History ({cust.transactions.length})</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenAddTx(cust.id, 'udhar')}
                            className="text-[11px] text-rose-600 hover:underline font-bold"
                          >
                            + Udhar Diya
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenAddTx(cust.id, 'jama')}
                            className="text-[11px] text-emerald-600 hover:underline font-bold"
                          >
                            + Jama Mila
                          </button>
                        </div>
                      </div>

                      {cust.transactions.length === 0 ? (
                        <div className="py-6 text-center text-xs text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                          Abhi koi transaction darj nahi hai.
                        </div>
                      ) : (
                        <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                          {cust.transactions.map(tx => {
                            const isUdhar = tx.type === 'udhar';
                            return (
                              <div
                                key={tx.id}
                                className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white transition space-y-2 text-xs"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex items-start gap-2">
                                    <div
                                      className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                                        isUdhar ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                                      }`}
                                    >
                                      {isUdhar ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                                    </div>
                                    <div>
                                      <div className="font-bold text-slate-900 text-xs sm:text-sm">
                                        {tx.note || (isUdhar ? 'Udhar Diya' : 'Jama Hua')}
                                      </div>
                                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                                        <span>📅 {tx.date}</span>
                                        <span className={`font-semibold ${isUdhar ? 'text-rose-600' : 'text-emerald-600'}`}>
                                          • {isUdhar ? 'Udhar (Debit)' : 'Jama (Credit)'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <span
                                      className={`font-mono-numbers font-black text-sm sm:text-base ${
                                        isUdhar ? 'text-rose-600' : 'text-emerald-700'
                                      }`}
                                    >
                                      {isUdhar ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                                    </span>

                                    <button
                                      type="button"
                                      onClick={() => handleOpenEditTx(cust, tx)}
                                      className="p-1.5 text-blue-600 hover:bg-blue-50 border border-blue-200 rounded-lg cursor-pointer"
                                      title="Edit Saman & Rashi"
                                    >
                                      <Edit3 className="w-3.5 h-3.5" />
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleDeleteTx(cust.id, tx.id)}
                                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-lg cursor-pointer"
                                      title="Delete entry"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>

                                {/* Items Breakdown if present */}
                                {tx.items && tx.items.length > 0 && (
                                  <div className="pt-2 border-t border-slate-200 bg-white p-2 rounded-lg">
                                    <div className="text-[10px] font-bold uppercase text-slate-500 mb-1 flex items-center gap-1">
                                      <ShoppingBag className="w-3 h-3 text-emerald-600" />
                                      <span>Is Bill Ka Saman ({tx.items.length} items):</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                      {tx.items.map(it => (
                                        <div
                                          key={it.id}
                                          className="bg-slate-50 border border-slate-200 rounded-md p-1.5 flex items-center justify-between text-[11px]"
                                        >
                                          <span className="font-semibold text-slate-800 truncate mr-2">
                                            {it.name}
                                          </span>
                                          <span className="text-slate-600 font-mono-numbers shrink-0 font-medium">
                                            {it.qty} {it.unit || 'pcs'} × ₹{it.rate} = <strong className="text-slate-900">₹{(it.qty * it.rate).toFixed(0)}</strong>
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

                    {/* Bottom Close Button */}
                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setExpandedCustomerId(null)}
                        className="px-3 py-1.5 text-slate-600 hover:text-slate-900 bg-slate-100 text-xs font-semibold rounded-lg flex items-center gap-1 transition"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span>Band Karein</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* MODAL 1: ADD NEW CUSTOMER */}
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
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddCustomerSubmit} className="space-y-3 text-xs">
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
                  placeholder="e.g. Main Bazaar, Shop #4"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Purana Baaki Udhar (₹ Opening Balance)</label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={newCustOpeningBal || ''}
                  onChange={e => setNewCustOpeningBal(parseFloat(e.target.value) || 0)}
                  placeholder="₹ 0"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers font-bold text-rose-700 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddCustomerOpen(false)}
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-sm"
                >
                  Grahak Save Karein
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EDIT CUSTOMER */}
      {isEditCustomerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                <Edit3 className="w-4 h-4 text-blue-600" />
                <span>Grahak Ki Details Edit Karein</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsEditCustomerOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEditCustomer} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Grahak Ka Naam *</label>
                <input
                  type="text"
                  required
                  value={editCustName}
                  onChange={e => setEditCustName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">WhatsApp Mobile Number</label>
                <input
                  type="tel"
                  value={editCustPhone}
                  onChange={e => setEditCustPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-numbers text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pata / Address</label>
                <input
                  type="text"
                  value={editCustAddress}
                  onChange={e => setEditCustAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                />
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditCustomerOpen(false)}
                  className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-sm"
                >
                  Update Karein
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: ADD / EDIT TRANSACTION WITH SAMAN / ITEMS LIST */}
      {isTxModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900 text-base">
                {editingTxId ? 'Entry व सामान Edit Karein' : txType === 'udhar' ? '+ Saman / Udhar Diya' : '+ Paisa Jama Hua'}
              </h3>
              <button
                type="button"
                onClick={() => setIsTxModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTxSubmit} className="space-y-4 text-xs">
              {/* Type Toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setTxType('udhar')}
                  className={`py-2 text-xs font-bold rounded-lg transition ${
                    txType === 'udhar' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  + Udhar Diya (Debit)
                </button>
                <button
                  type="button"
                  onClick={() => setTxType('jama')}
                  className={`py-2 text-xs font-bold rounded-lg transition ${
                    txType === 'jama' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  - Jama Hua (Credit)
                </button>
              </div>

              {/* Amount & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Rashi (₹ Amount) *</label>
                  <input
                    type="number"
                    required
                    min="0.1"
                    step="any"
                    value={txAmount}
                    onChange={e => setTxAmount(e.target.value)}
                    placeholder="₹ 0.00"
                    className={`w-full px-3 py-2 border rounded-lg font-mono-numbers text-base font-black ${
                      txType === 'udhar' ? 'text-rose-700 border-rose-300' : 'text-emerald-700 border-emerald-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tarikh (Date)</label>
                  <input
                    type="date"
                    required
                    value={txDate}
                    onChange={e => setTxDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              {/* Note / Vivaran */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Vivaran / Note</label>
                <input
                  type="text"
                  value={txNote}
                  onChange={e => setTxNote(e.target.value)}
                  placeholder={txType === 'udhar' ? 'Saman Udhar Diya' : 'Payment mili'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                />
              </div>

              {/* Saman (Items) Section */}
              <div className="pt-2 border-t border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Saman List (घटाएं/बढ़ाएं)</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleAddItemRow}
                    className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>+ Item Jodein</span>
                  </button>
                </div>

                {txItems.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic">
                    Koi item nahi joda gaya. Seedhe upar rashi daal kar bhi save kar sakte hain.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {txItems.map(item => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1.5"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Saman Ka Naam (e.g. Chawal)"
                            value={item.name}
                            onChange={e => handleUpdateItemRow(item.id, 'name', e.target.value)}
                            className="flex-1 px-2 py-1 bg-white border border-slate-200 rounded font-semibold text-slate-800 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveItemRow(item.id)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          {/* Qty +/- */}
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleItemQtyDelta(item.id, -1)}
                              className="w-6 h-6 bg-slate-200 hover:bg-slate-300 rounded font-bold flex items-center justify-center text-xs"
                            >
                              -
                            </button>
                            <input
                              type="number"
                              min="0.1"
                              step="any"
                              value={item.qty}
                              onChange={e => handleUpdateItemRow(item.id, 'qty', parseFloat(e.target.value) || 0)}
                              className="w-14 text-center px-1 py-0.5 bg-white border border-slate-200 rounded font-mono-numbers font-bold text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => handleItemQtyDelta(item.id, 1)}
                              className="w-6 h-6 bg-slate-200 hover:bg-slate-300 rounded font-bold flex items-center justify-center text-xs"
                            >
                              +
                            </button>
                          </div>

                          {/* Unit */}
                          <select
                            value={item.unit || 'pcs'}
                            onChange={e => handleUpdateItemRow(item.id, 'unit', e.target.value)}
                            className="px-1.5 py-1 bg-white border border-slate-200 rounded text-slate-700 text-xs"
                          >
                            <option value="pcs">Pcs</option>
                            <option value="kg">Kg</option>
                            <option value="gm">Gm</option>
                            <option value="ltr">Ltr</option>
                            <option value="bori">Bori</option>
                            <option value="packet">Packet</option>
                            <option value="box">Box</option>
                          </select>

                          {/* Rate */}
                          <div className="flex items-center gap-1 flex-1">
                            <span className="text-slate-400 text-xs">@₹</span>
                            <input
                              type="number"
                              min="0"
                              step="any"
                              placeholder="Rate"
                              value={item.rate || ''}
                              onChange={e => handleUpdateItemRow(item.id, 'rate', parseFloat(e.target.value) || 0)}
                              className="w-20 px-1.5 py-0.5 bg-white border border-slate-200 rounded font-mono-numbers text-xs"
                            />
                          </div>

                          {/* Subtotal */}
                          <div className="font-mono-numbers font-bold text-slate-900 text-xs">
                            = ₹{((Number(item.qty) || 0) * (Number(item.rate) || 0)).toFixed(0)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsTxModalOpen(false)}
                  className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex-1 py-2 text-white rounded-lg font-bold shadow-sm ${
                    txType === 'udhar' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {editingTxId ? 'Update Karein' : txType === 'udhar' ? 'Udhar Darj Karein' : 'Jama Darj Karein'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
