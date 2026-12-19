import type { CalculationMode, TransactionType, GSTCalculationResult } from '../types/gst';

/**
 * Perform high-precision GST calculations (Exclusive or Inclusive, Intra or Inter-state)
 */
export function calculateGST(
  inputAmount: number,
  gstRate: number,
  mode: CalculationMode,
  transactionType: TransactionType
): GSTCalculationResult {
  const safeAmount = isNaN(inputAmount) || inputAmount < 0 ? 0 : inputAmount;
  const safeRate = isNaN(gstRate) || gstRate < 0 ? 0 : gstRate;

  let baseAmount: number;
  let gstAmount: number;
  let totalAmount: number;
  let breakdownFormula: string;

  if (mode === 'exclusive') {
    // Add GST to base amount
    baseAmount = safeAmount;
    gstAmount = (baseAmount * safeRate) / 100;
    totalAmount = baseAmount + gstAmount;
    breakdownFormula = `Total = Base (₹${round2(baseAmount)}) + GST @ ${safeRate}% (₹${round2(gstAmount)})`;
  } else {
    // Reverse calculation: Amount is GST Inclusive
    totalAmount = safeAmount;
    baseAmount = safeRate > 0 ? totalAmount / (1 + safeRate / 100) : totalAmount;
    gstAmount = totalAmount - baseAmount;
    breakdownFormula = `Base = Gross (₹${round2(totalAmount)}) ÷ (1 + ${safeRate}/100) = ₹${round2(baseAmount)}`;
  }

  let cgstAmount = 0;
  let sgstAmount = 0;
  let igstAmount = 0;

  if (transactionType === 'intra') {
    cgstAmount = gstAmount / 2;
    sgstAmount = gstAmount / 2;
    igstAmount = 0;
  } else {
    cgstAmount = 0;
    sgstAmount = 0;
    igstAmount = gstAmount;
  }

  return {
    inputAmount: safeAmount,
    gstRate: safeRate,
    mode,
    transactionType,
    baseAmount: round2(baseAmount),
    gstAmount: round2(gstAmount),
    cgstAmount: round2(cgstAmount),
    sgstAmount: round2(sgstAmount),
    igstAmount: round2(igstAmount),
    totalAmount: round2(totalAmount),
    effectiveTaxRate: baseAmount > 0 ? round2((gstAmount / baseAmount) * 100) : safeRate,
    breakdownFormula,
  };
}

export function round2(num: number): number {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

/**
 * Indian currency formatter (Lakh / Crore notation: ₹1,50,000.00)
 */
export function formatINR(val: number, options: { decimals?: number; showSymbol?: boolean } = {}): string {
  const decimals = options.decimals !== undefined ? options.decimals : 2;
  const showSymbol = options.showSymbol !== undefined ? options.showSymbol : true;

  if (isNaN(val)) return showSymbol ? '₹0.00' : '0.00';

  const parts = val.toFixed(decimals).split('.');
  let integerPart = parts[0];
  const decimalPart = parts.length > 1 ? `.${parts[1]}` : '';

  const isNegative = integerPart.startsWith('-');
  if (isNegative) {
    integerPart = integerPart.slice(1);
  }

  // Indian numbering system grouping
  let lastThree = integerPart.slice(-3);
  const otherNumbers = integerPart.slice(0, -3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  const formattedInteger =
    otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;

  const result = (isNegative ? '-' : '') + formattedInteger + decimalPart;
  return showSymbol ? `₹${result}` : result;
}

/**
 * Generate formatted text for 1-Click "Copy Summary"
 */
export function generateInvoiceSummaryText(
  res: GSTCalculationResult,
  categoryTitle?: string,
  hsnCode?: string
): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const dateStr = `${dd}-${mm}-${yyyy}`;

  const lines = [
    `══════════════════════════════════════`,
    `       GST TAX CALCULATION SUMMARY    `,
    `══════════════════════════════════════`,
    categoryTitle ? `Category: ${categoryTitle}` : `GST Calculator Breakdown`,
    hsnCode ? `HSN/SAC Code: ${hsnCode}` : '',
    `Date: ${dateStr}`,
    `Calculation Mode: ${res.mode === 'exclusive' ? 'GST Exclusive (Added)' : 'GST Inclusive (Extracted)'}`,
    `Transaction Type: ${res.transactionType === 'intra' ? 'Intra-State (CGST + SGST)' : 'Inter-State (IGST)'}`,
    `GST Rate: ${res.gstRate}%`,
    `──────────────────────────────────────`,
    `Base / Taxable Value : ${formatINR(res.baseAmount)}`,
  ];

  if (res.transactionType === 'intra') {
    lines.push(`CGST (${res.gstRate / 2}%)         : ${formatINR(res.cgstAmount)}`);
    lines.push(`SGST (${res.gstRate / 2}%)         : ${formatINR(res.sgstAmount)}`);
  } else {
    lines.push(`IGST (${res.gstRate}%)            : ${formatINR(res.igstAmount)}`);
  }

  lines.push(`Total GST Amount     : ${formatINR(res.gstAmount)}`);
  lines.push(`──────────────────────────────────────`);
  lines.push(`TOTAL INVOICE AMOUNT : ${formatINR(res.totalAmount)}`);
  lines.push(`══════════════════════════════════════`);
  lines.push(`Generated via GSTCalc Pro (pSEO Micro-Tools)`);

  return lines.filter(Boolean).join('\n');
}

/**
 * Convert numeric amount into Indian Currency words (Rupees and Paise)
 */
export function numberToIndianWords(amount: number): string {
  if (isNaN(amount) || amount === 0) return 'Zero Rupees Only';

  const singleDigits = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function convertTwoDigits(n: number): string {
    if (n < 10) return singleDigits[n];
    if (n >= 10 && n < 20) return teens[n - 10];
    const unit = n % 10;
    const ten = Math.floor(n / 10);
    return `${tens[ten]}${unit ? ' ' + singleDigits[unit] : ''}`.trim();
  }

  function convertThreeDigits(n: number): string {
    const hundred = Math.floor(n / 100);
    const rest = n % 100;
    let res = '';
    if (hundred) {
      res += `${singleDigits[hundred]} Hundred`;
    }
    if (rest) {
      res += `${res ? ' and ' : ''}${convertTwoDigits(rest)}`;
    }
    return res.trim();
  }

  const [rupeeStr, paiseStr] = amount.toFixed(2).split('.');
  let rupees = parseInt(rupeeStr, 10);
  const paise = parseInt(paiseStr, 10);

  if (rupees === 0 && paise > 0) {
    return `${convertTwoDigits(paise)} Paise Only`;
  }

  const crore = Math.floor(rupees / 10000000);
  rupees %= 10000000;

  const lakh = Math.floor(rupees / 100000);
  rupees %= 100000;

  const thousand = Math.floor(rupees / 1000);
  rupees %= 1000;

  const hundredAndRest = rupees;

  const words: string[] = [];

  if (crore > 0) {
    words.push(`${convertThreeDigits(crore)} Crore`);
  }
  if (lakh > 0) {
    words.push(`${convertThreeDigits(lakh)} Lakh`);
  }
  if (thousand > 0) {
    words.push(`${convertThreeDigits(thousand)} Thousand`);
  }
  if (hundredAndRest > 0) {
    words.push(convertThreeDigits(hundredAndRest));
  }

  let finalStr = `${words.join(' ')} Rupees`;
  if (paise > 0) {
    finalStr += ` and ${convertTwoDigits(paise)} Paise`;
  }
  return `${finalStr.trim()} Only`;
}

