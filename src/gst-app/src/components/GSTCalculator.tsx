import React, { useState, useEffect, useMemo, useId } from 'react';
import jsPDF from 'jspdf';
import type { GSTCategory, CalculationMode, TransactionType } from '../types/gst';
import { calculateGST, formatINR, generateInvoiceSummaryText } from '../utils/gstCalculations';
import { AdSlot } from './AdSlot';
import WhatsAppShareButton from '../../../components/common/WhatsAppShareButton';
import {
  Copy,
  Check,
  RefreshCw,
  Printer,
  Share2,
  Percent,
  HelpCircle,
  FileSpreadsheet,
  ArrowRightLeft,
  ChevronRight,
  TrendingUp,
  Download,
} from 'lucide-react';

interface GSTCalculatorProps {
  category: GSTCategory;
  onSelectHSN?: (code: string) => void;
  selectedHSN?: string;
}

const COMMON_RATES = [0, 3, 5, 12, 18, 28];
const AMOUNT_PRESETS = [10000, 25000, 50000, 100000, 500000];

export const GSTCalculator: React.FC<GSTCalculatorProps> = ({
  category,
  onSelectHSN,
  selectedHSN,
}) => {
  const [amountStr, setAmountStr] = useState<string>('50000');
  const [rate, setRate] = useState<number>(category.defaultGSTRate);
  const [isCustomRate, setIsCustomRate] = useState<boolean>(
    !COMMON_RATES.includes(category.defaultGSTRate)
  );
  const [customRateStr, setCustomRateStr] = useState<string>(
    !COMMON_RATES.includes(category.defaultGSTRate) ? category.defaultGSTRate.toString() : ''
  );
  const [mode, setMode] = useState<CalculationMode>('exclusive');
  const [transactionType, setTransactionType] = useState<TransactionType>('intra');
  const [copied, setCopied] = useState<boolean>(false);
  const [shareCopied, setShareCopied] = useState<boolean>(false);
  const [showFormulaExplainer, setShowFormulaExplainer] = useState<boolean>(false);

  // Sync category default rate on category change
  useEffect(() => {
    setRate(category.defaultGSTRate);
    const isCustom = !COMMON_RATES.includes(category.defaultGSTRate);
    setIsCustomRate(isCustom);
    if (isCustom) {
      setCustomRateStr(category.defaultGSTRate.toString());
    }
  }, [category.slug, category.defaultGSTRate]);

  // Read URL query params if present (e.g., ?amount=100000&rate=18&mode=inclusive&type=inter)
  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlAmount = urlParams.get('amount');
      const urlRate = urlParams.get('rate');
      const urlMode = urlParams.get('mode');
      const urlType = urlParams.get('type');

      if (urlAmount && !isNaN(parseFloat(urlAmount))) {
        setAmountStr(urlAmount);
      }
      if (urlRate && !isNaN(parseFloat(urlRate))) {
        const parsedRate = parseFloat(urlRate);
        setRate(parsedRate);
        if (!COMMON_RATES.includes(parsedRate)) {
          setIsCustomRate(true);
          setCustomRateStr(parsedRate.toString());
        }
      }
      if (urlMode === 'exclusive' || urlMode === 'inclusive') {
        setMode(urlMode);
      }
      if (urlType === 'intra' || urlType === 'inter') {
        setTransactionType(urlType);
      }
    } catch {
      // ignore in SSR/restricted environments
    }
  }, []);

  const parsedAmount = useMemo(() => {
    const cleaned = amountStr.replace(/[^0-9.]/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }, [amountStr]);

  const calculation = useMemo(() => {
    return calculateGST(parsedAmount, rate, mode, transactionType);
  }, [parsedAmount, rate, mode, transactionType]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/,/g, '');
    // Allow digits and single decimal point
    if (/^\d*\.?\d*$/.test(val)) {
      setAmountStr(val);
    }
  };

  const handlePresetAdd = (addon: number) => {
    const current = parsedAmount;
    setAmountStr((current + addon).toString());
  };

  const handleRateSelect = (r: number) => {
    setIsCustomRate(false);
    setRate(r);
  };

  const handleCustomRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^\d*\.?\d*$/.test(val)) {
      setCustomRateStr(val);
      const num = parseFloat(val);
      setRate(isNaN(num) ? 0 : num);
    }
  };

  const handleCopySummary = async () => {
    const text = generateInvoiceSummaryText(calculation, category.title, selectedHSN);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('amount', parsedAmount.toString());
      url.searchParams.set('rate', rate.toString());
      url.searchParams.set('mode', mode);
      url.searchParams.set('type', transactionType);
      await navigator.clipboard.writeText(url.toString());
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadSlip = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42);
    doc.text('GST Calculation Summary Slip', 16, 22);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text(`Category: ${category.title}`, 16, 30);
    doc.text(`Mode: ${mode === 'exclusive' ? 'GST Exclusive (+Tax)' : 'GST Inclusive (-Tax)'} | Rate: ${rate}%`, 16, 36);
    doc.text(`Jurisdiction: ${transactionType === 'intra' ? 'Intra-State (CGST + SGST)' : 'Inter-State (IGST)'}`, 16, 42);

    doc.setDrawColor(203, 213, 225);
    doc.line(16, 48, 194, 48);

    const rows: [string, string][] = [
      ['Base / Taxable Value', formatINR(calculation.baseAmount)],
      ...(transactionType === 'intra'
        ? ([
            [`CGST (${rate / 2}%)`, formatINR(calculation.cgstAmount)],
            [`SGST (${rate / 2}%)`, formatINR(calculation.sgstAmount)],
          ] as [string, string][])
        : ([
            [`IGST (${rate}%)`, formatINR(calculation.igstAmount)],
          ] as [string, string][])),
      ['Total GST Tax', formatINR(calculation.gstAmount)],
      ['Final Invoice Amount', formatINR(calculation.totalAmount)],
    ];

    let y = 58;
    rows.forEach(([label, value], idx) => {
      const isLast = idx === rows.length - 1;
      doc.setFont('helvetica', isLast ? 'bold' : 'normal');
      doc.setFontSize(isLast ? 13 : 11);
      doc.setTextColor(isLast ? 5 : 30, isLast ? 150 : 41, isLast ? 105 : 59);
      doc.text(label, 16, y);
      doc.text(value, 194, y, { align: 'right' });
      y += 9;
    });

    doc.save(`GST_Calculation_Slip_${rate}pct.pdf`);
  };

  const handleReset = () => {
    setAmountStr('50000');
    setRate(category.defaultGSTRate);
    setIsCustomRate(!COMMON_RATES.includes(category.defaultGSTRate));
    setMode('exclusive');
    setTransactionType('intra');
  };

  // Percent proportions for visual progress bar
  const basePercent = calculation.totalAmount > 0 
    ? Math.min(100, Math.max(0, (calculation.baseAmount / calculation.totalAmount) * 100))
    : 100;
  const taxPercent = 100 - basePercent;

  const amountInputId = useId();
  const customRateInputId = useId();

  return (
    <div className="w-full">
      {/* Main Tool Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Column: Interactive Calculator Inputs & Config (7 cols on lg) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-4 sm:p-7 border border-slate-200/90 shadow-sm transition hover:shadow-md">
          {/* Header & Reset */}
          <div className="flex items-center justify-between pb-3 sm:pb-4 mb-4 sm:mb-5 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md">
                Live Calculator
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-1.5">
                {category.title.split('for ')[1] || 'GST Calculation Tool'}
              </h2>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                title="Reset to default values"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1.5 rounded-lg transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Mode Toggle: GST Exclusive (Add GST) vs GST Inclusive (Remove GST) */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                1. Calculation Mode
              </label>
              <button
                type="button"
                onClick={() => setShowFormulaExplainer(!showFormulaExplainer)}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-medium inline-flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showFormulaExplainer ? 'Hide Formula' : 'Formula Help'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setMode('exclusive')}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 ${
                  mode === 'exclusive'
                    ? 'bg-white text-emerald-700 shadow-sm border border-emerald-200/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <span>GST Exclusive</span>
                <span className="text-[11px] font-normal text-slate-400 hidden sm:inline">(Add GST)</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('inclusive')}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 ${
                  mode === 'inclusive'
                    ? 'bg-white text-emerald-700 shadow-sm border border-emerald-200/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <span>GST Inclusive</span>
                <span className="text-[11px] font-normal text-slate-400 hidden sm:inline">(Remove GST)</span>
              </button>
            </div>

            {showFormulaExplainer && (
              <div className="mt-2.5 p-3 bg-emerald-50/70 border border-emerald-200/70 rounded-xl text-xs text-emerald-950 space-y-1">
                <p className="font-semibold text-emerald-900">
                  {mode === 'exclusive' ? 'GST Exclusive Formula (Forward Calculation):' : 'GST Inclusive Formula (Reverse Tax Calculation):'}
                </p>
                <code className="block bg-white p-2 rounded border border-emerald-200 font-mono text-[11px] text-emerald-800">
                  {calculation.breakdownFormula}
                </code>
              </div>
            )}
          </div>

          {/* Amount Input (₹) */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor={amountInputId} className="text-xs font-bold uppercase tracking-wider text-slate-600">
                2. {mode === 'exclusive' ? 'Base / Net Amount (₹)' : 'Total Invoice Amount (₹)'}
              </label>
              {parsedAmount > 0 && (
                <span className="text-xs font-semibold text-emerald-700">
                  {formatINR(parsedAmount)}
                </span>
              )}
            </div>

            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 font-bold text-lg">
                ₹
              </span>
              <input
                id={amountInputId}
                type="text"
                inputMode="decimal"
                value={amountStr}
                onChange={handleAmountChange}
                placeholder="Enter transaction value"
                className="w-full pl-9 pr-16 py-3.5 bg-slate-50 border border-slate-300 rounded-xl font-mono-numbers text-xl font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition shadow-inner"
              />
              {amountStr && (
                <button
                  type="button"
                  onClick={() => setAmountStr('')}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs font-bold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Amount Add-on chips */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-400 font-medium mr-1">Quick Add:</span>
              {AMOUNT_PRESETS.map(preset => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePresetAdd(preset)}
                  className="text-[11px] font-semibold text-slate-600 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 border border-slate-200/80 px-2.5 py-1 rounded-md transition"
                >
                  +{formatINR(preset, { decimals: 0 })}
                </button>
              ))}
            </div>
          </div>

          {/* GST Rate Selection */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                3. Applicable GST Rate (%)
              </label>
              <span className="text-xs font-semibold text-slate-600">
                Category Default: <span className="text-emerald-600 font-bold">{category.defaultGSTRate}%</span>
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {COMMON_RATES.map(r => {
                const isSelected = !isCustomRate && rate === r;
                const isDefault = category.defaultGSTRate === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRateSelect(r)}
                    className={`py-2 px-2 rounded-xl text-center font-bold text-sm transition relative border ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm ring-2 ring-emerald-500/30'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <span>{r}%</span>
                    {isDefault && (
                      <span
                        className={`absolute -top-1.5 -right-1 w-2.5 h-2.5 rounded-full border border-white ${
                          isSelected ? 'bg-amber-400' : 'bg-emerald-500'
                        }`}
                        title="Category default rate"
                      />
                    )}
                  </button>
                );
              })}

              {/* Custom Rate Button */}
              <button
                type="button"
                onClick={() => {
                  setIsCustomRate(true);
                  if (!customRateStr) {
                    setCustomRateStr('7.5');
                    setRate(7.5);
                  }
                }}
                className={`py-2 px-2 rounded-xl text-center font-bold text-xs transition border flex items-center justify-center gap-1 ${
                  isCustomRate
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <Percent className="w-3 h-3" />
                <span>Custom</span>
              </button>
            </div>

            {/* Custom Rate Input if selected */}
            {isCustomRate && (
              <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                <label htmlFor={customRateInputId} className="text-xs font-semibold text-slate-700 shrink-0">
                  Enter Custom Rate (%):
                </label>
                <div className="relative w-36">
                  <input
                    id={customRateInputId}
                    type="text"
                    inputMode="decimal"
                    value={customRateStr}
                    onChange={handleCustomRateChange}
                    placeholder="e.g. 7.5"
                    className="w-full pr-7 pl-3 py-1.5 text-sm font-bold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <span className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-400 font-bold text-xs">
                    %
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 hidden sm:inline">
                  (e.g., 0.25% rough diamond, 1.5% polished, 13.8% solar EPC)
                </span>
              </div>
            )}
          </div>

          {/* Transaction Type: Intra-State vs Inter-State */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                4. Transaction Jurisdiction
              </label>
              <span className="text-xs text-slate-500 font-medium">
                {transactionType === 'intra' ? 'CGST (50%) + SGST (50%)' : 'IGST (100%)'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setTransactionType('intra')}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 ${
                  transactionType === 'intra'
                    ? 'bg-white text-indigo-700 shadow-sm border border-indigo-200/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <span>Intra-State</span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-semibold hidden sm:inline">
                  Same State
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTransactionType('inter')}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 ${
                  transactionType === 'inter'
                    ? 'bg-white text-indigo-700 shadow-sm border border-indigo-200/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <span>Inter-State</span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-semibold hidden sm:inline">
                  Across States
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Real-Time Results Breakdown + Strategic Ad Placement (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          {/* Main Calculation Summary Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 shadow-xl border border-slate-800 relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between pb-3 mb-3 sm:mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Tax Breakdown
                </span>
              </div>
              <span className="text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded">
                Rate: {rate}%
              </span>
            </div>

            {/* Total Highlight */}
            <div className="mb-4 sm:mb-5 bg-slate-800/80 rounded-xl p-3.5 sm:p-4 border border-slate-700/80">
              <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total Final Invoice Amount
              </div>
              <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-mono-numbers mt-1 text-emerald-400 truncate">
                {formatINR(calculation.totalAmount)}
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                <span>Mode: {mode === 'exclusive' ? 'Exclusive (+Tax)' : 'Inclusive (-Tax)'}</span>
                <span>Type: {transactionType === 'intra' ? 'Intra-State' : 'Inter-State'}</span>
              </div>
            </div>

            {/* Visual Ratio Progress Bar */}
            <div className="mb-5">
              <div className="flex justify-between text-[11px] text-slate-300 font-semibold mb-1.5">
                <span>Net Value: {basePercent.toFixed(1)}%</span>
                <span>GST Tax: {taxPercent.toFixed(1)}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden flex">
                <div
                  className="bg-emerald-500 transition-all duration-300"
                  style={{ width: `${basePercent}%` }}
                  title={`Base Amount: ${basePercent.toFixed(1)}%`}
                />
                <div
                  className="bg-amber-400 transition-all duration-300"
                  style={{ width: `${taxPercent}%` }}
                  title={`Total GST: ${taxPercent.toFixed(1)}%`}
                />
              </div>
            </div>

            {/* Detailed Line Items */}
            <div className="space-y-2.5 text-xs sm:text-sm font-medium border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between text-slate-300">
                <span>Base / Taxable Value</span>
                <span className="font-mono-numbers font-bold text-white">
                  {formatINR(calculation.baseAmount)}
                </span>
              </div>

              {transactionType === 'intra' ? (
                <>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      CGST ({rate / 2}%)
                    </span>
                    <span className="font-mono-numbers font-bold text-white">
                      {formatINR(calculation.cgstAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-400" />
                      SGST ({rate / 2}%)
                    </span>
                    <span className="font-mono-numbers font-bold text-white">
                      {formatINR(calculation.sgstAmount)}
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    IGST ({rate}%)
                  </span>
                  <span className="font-mono-numbers font-bold text-white">
                    {formatINR(calculation.igstAmount)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-amber-300 font-bold">
                <span>Total GST Amount</span>
                <span className="font-mono-numbers text-base">
                  {formatINR(calculation.gstAmount)}
                </span>
              </div>
            </div>

            {/* Action Buttons: 1-Click Copy Summary, Print, Share */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="w-full sm:flex-1 py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-950 stroke-[3]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Summary!' : '1-Click Copy Summary'}</span>
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleShareLink}
                  title="Share calculation link"
                  className="flex-1 sm:flex-none p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition border border-slate-700 flex items-center justify-center gap-1.5 text-xs font-semibold"
                >
                  {shareCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  <span className="sm:hidden">{shareCopied ? 'Link Copied' : 'Share'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  title="Print calculation slip"
                  className="flex-1 sm:flex-none p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition border border-slate-700 flex items-center justify-center gap-1.5 text-xs font-semibold"
                >
                  <Printer className="w-4 h-4" />
                  <span className="sm:hidden">Print</span>
                </button>
              </div>
            </div>

            <div className="mt-3 space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadSlip}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download GST Slip (PDF)</span>
              </button>

              <WhatsAppShareButton fullWidth />
            </div>
          </div>

          {/* Strategic In-Tool / Result Side Slot (300x250 Medium Rectangle) */}
          <AdSlot type="side-rectangle" categoryName={category.title.split('for ')[1]} />
        </div>
      </div>
    </div>
  );
};
