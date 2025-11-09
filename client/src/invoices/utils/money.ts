import Decimal from 'decimal.js';
import { Invoice, LineItem } from '../types';

export function toDecimal(value: string | number): Decimal {
  return new Decimal(value);
}

export function round2(d: Decimal): Decimal {
  return d.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}

export function lineItemSubtotal(item: LineItem): Decimal {
  const qty = new Decimal(item.quantity);
  const price = new Decimal(item.unitPrice);
  return qty.mul(price);
}

export function lineItemVatAmount(item: LineItem, fallbackVatRate: number): Decimal {
  const rate = new Decimal((item.vatRate ?? fallbackVatRate) / 100);
  return lineItemSubtotal(item).mul(rate);
}

export function invoiceSubtotal(invoice: Invoice): Decimal {
  const items = Array.isArray((invoice as any).lineItems) ? (invoice as any).lineItems as LineItem[] : [];
  return items.reduce((acc, li) => acc.add(lineItemSubtotal(li)), new Decimal(0));
}

export function invoiceVatAmount(invoice: Invoice): Decimal {
  const items = Array.isArray((invoice as any).lineItems) ? (invoice as any).lineItems as LineItem[] : [];
  const vatRate = (invoice as any).vatRate ?? 0;
  return items.reduce(
    (acc, li) => acc.add(lineItemVatAmount(li, vatRate)),
    new Decimal(0)
  );
}

export function invoiceTotal(invoice: Invoice): Decimal {
  return invoiceSubtotal(invoice).add(invoiceVatAmount(invoice));
}

export function formatMoney(d: Decimal): string {
  return round2(d).toFixed(2);
}


