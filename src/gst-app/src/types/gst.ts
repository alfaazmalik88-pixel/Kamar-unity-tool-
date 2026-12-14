export interface HSNCodeItem {
  code: string;
  description: string;
  rate: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GSTCategory {
  slug: string;
  title: string;
  metaDescription: string;
  categoryGroup: string;
  defaultGSTRate: number;
  availableRates: number[];
  hsnCodeList: HSNCodeItem[];
  examples: string[];
  taxNotes: string;
  faqs: FAQItem[];
}

export type CalculationMode = 'exclusive' | 'inclusive';
export type TransactionType = 'intra' | 'inter';

export interface GSTCalculationResult {
  inputAmount: number;
  gstRate: number;
  mode: CalculationMode;
  transactionType: TransactionType;
  baseAmount: number;
  gstAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalAmount: number;
  effectiveTaxRate: number;
  breakdownFormula: string;
}

export interface AdSlotConfig {
  format: 'leaderboard' | 'medium-rectangle' | 'in-feed';
  label: string;
  slotId?: string;
}
