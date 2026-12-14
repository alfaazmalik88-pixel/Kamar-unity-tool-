export interface InvoiceItem {
  id: string;
  name: string; // Saman ka naam
  hsn: string; // HSN/SAC code
  qty: number;
  unit: string;
  price: number; // Rate per unit in ₹
  discountPercent: number; // Discount %
  gstRate: number; // GST slab: 0, 3, 5, 12, 18, 28
}

export interface SellerInfo {
  businessName: string;
  gstin: string;
  pan: string;
  address: string;
  cityStatePincode: string;
  state: string;
  stateCode: string;
  phone: string;
  email: string;
}

export interface BuyerInfo {
  customerName: string;
  gstin: string;
  address: string;
  cityStatePincode: string;
  state: string;
  stateCode: string;
  phone: string;
}

export interface BankInfo {
  bankName: string;
  accountNo: string;
  ifsc: string;
  branch: string;
  upiId: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  placeOfSupply: string;
  paymentMode: string; // 'Cash' | 'Bank Transfer' | 'UPI' | 'Credit (15 Days)' | 'Credit (30 Days)'
  seller: SellerInfo;
  buyer: BuyerInfo;
  items: InvoiceItem[];
  bank: BankInfo;
  notes: string;
  terms: string;
}

export interface ItemCalculation {
  taxableValue: number;
  gstAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalAmount: number;
}
