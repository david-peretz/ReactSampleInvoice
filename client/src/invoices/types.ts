export type InvoiceStatus = 'Pending' | 'Paid' | 'Canceled';

export interface LineItem {
  id: string;
  description: string;
  quantity: number; // positive integer
  unitPrice: string; // Decimal as string to avoid float drift
  vatRate: number; // 0-100 percentage for the line (optional per-line override)
}

export interface Invoice {
  id: string;
  merchantId: string;
  merchantName: string;
  issueDate: string; // ISO date
  dueDate: string; // ISO date
  status: InvoiceStatus;
  vatRate: number; // default VAT for lines if not overridden
  lineItems: LineItem[];
}

export interface InvoiceCreate {
  merchantId: string;
  merchantName: string;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  vatRate: number;
  lineItems: Array<Omit<LineItem, 'id'>>;
}


