import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Invoice, InvoiceCreate, InvoiceStatus } from '../types';
import { listInvoices, createInvoice } from '../api/invoicesApi';

interface InvoicesContextValue {
  invoices: Invoice[];
  filtered: Invoice[];
  loading: boolean;
  error?: string;
  statusFilter?: InvoiceStatus | 'All';
  setStatusFilter: (s?: InvoiceStatus | 'All') => void;
  refresh: () => Promise<void>;
  addInvoice: (payload: InvoiceCreate) => Promise<void>;
}

const InvoicesContext = createContext<InvoicesContextValue | undefined>(undefined);

export function InvoicesProvider({ children }: { children: React.ReactNode }) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'All'>('All');

  const refresh = async () => {
    setLoading(true);
    setError(undefined);
    try {
      const data = await listInvoices();
      setInvoices(data);
    } catch (e: any) {
      setError(e?.message || 'Failed to load invoices');
    } finally {
      setLoading(false);
    }
  };

  const addInvoice = async (payload: InvoiceCreate) => {
    setLoading(true);
    setError(undefined);
    try {
      const created = await createInvoice(payload);
      setInvoices(prev => [created, ...prev]);
    } catch (e: any) {
      setError(e?.message || 'Failed to create invoice');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const filtered = useMemo(() => {
    if (!statusFilter || statusFilter === 'All') return invoices;
    return invoices.filter(i => i.status === statusFilter);
  }, [invoices, statusFilter]);

  const value: InvoicesContextValue = {
    invoices,
    filtered,
    loading,
    error,
    statusFilter,
    setStatusFilter,
    refresh,
    addInvoice
  };

  return <InvoicesContext.Provider value={value}>{children}</InvoicesContext.Provider>;
}

export function useInvoices() {
  const ctx = useContext(InvoicesContext);
  if (!ctx) throw new Error('useInvoices must be used within InvoicesProvider');
  return ctx;
}
