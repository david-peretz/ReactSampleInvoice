import { apiClient } from './client';
import { Invoice, InvoiceCreate } from '../types';

export async function listInvoices(): Promise<Invoice[]> {
  const res = await apiClient.get<Invoice[]>('/invoices');
  return res.data;
}

export async function createInvoice(payload: InvoiceCreate): Promise<Invoice> {
  const res = await apiClient.post<Invoice>('/invoices', payload);
  return res.data;
}


