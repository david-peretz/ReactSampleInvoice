import { useState } from 'react';
import { Box, Button, Grid, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { useInvoices } from '../context/InvoicesProvider';
import { InvoiceCreate, InvoiceStatus } from '../types';

interface ItemDraft {
  id: string;
  description: string;
  quantity: number;
  unitPrice: string;
  vatRate?: number;
}

const statuses: InvoiceStatus[] = ['Pending', 'Paid', 'Canceled'];

export default function InvoiceForm() {
  const { addInvoice, loading } = useInvoices();

  const [merchantId, setMerchantId] = useState('');
  const [merchantName, setMerchantName] = useState('');
  const [issueDate, setIssueDate] = useState<string>('');
  const [dueDate, setDueDate] = useState<string>('');
  const [status, setStatus] = useState<InvoiceStatus>('Pending');
  const [vatRate, setVatRate] = useState<number>(17);
  const [items, setItems] = useState<ItemDraft[]>([
    { id: crypto.randomUUID(), description: '', quantity: 1, unitPrice: '0.00', vatRate: undefined }
  ]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addItem = () => setItems(prev => [...prev, { id: crypto.randomUUID(), description: '', quantity: 1, unitPrice: '0.00' }]);
  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!merchantId.trim()) e.merchantId = 'Required';
    if (!merchantName.trim()) e.merchantName = 'Required';
    if (!issueDate) e.issueDate = 'Required';
    if (!dueDate) e.dueDate = 'Required';
    if (issueDate && dueDate && new Date(dueDate) < new Date(issueDate)) e.dates = 'Due must be on/after Issue';
    if (vatRate < 0 || vatRate > 100) e.vatRate = '0-100';
    items.forEach((it, idx) => {
      if (!it.description.trim()) e[`desc_${idx}`] = 'Required';
      if (!(it.quantity > 0)) e[`qty_${idx}`] = 'Must be > 0';
      const price = Number(it.unitPrice);
      if (!(price >= 0)) e[`price_${idx}`] = 'Must be >= 0';
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async () => {
    if (!validate()) return;
    const payload: InvoiceCreate = {
      merchantId,
      merchantName,
      issueDate,
      dueDate,
      status,
      vatRate,
      lineItems: items.map(i => ({ description: i.description, quantity: i.quantity, unitPrice: i.unitPrice, vatRate: i.vatRate ?? vatRate }))
    };
    await addInvoice(payload);
    // reset minimal
    setMerchantId('');
    setMerchantName('');
    setIssueDate('');
    setDueDate('');
    setStatus('Pending');
    setVatRate(17);
    setItems([{ id: crypto.randomUUID(), description: '', quantity: 1, unitPrice: '0.00' }]);
    setErrors({});
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Create Invoice</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <TextField label="Merchant ID" value={merchantId} onChange={e => setMerchantId(e.target.value)} fullWidth error={!!errors.merchantId} helperText={errors.merchantId}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Merchant Name" value={merchantName} onChange={e => setMerchantName(e.target.value)} fullWidth error={!!errors.merchantName} helperText={errors.merchantName}
          />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField type="date" label="Issue Date" InputLabelProps={{ shrink: true }} value={issueDate} onChange={e => setIssueDate(e.target.value)} fullWidth error={!!errors.issueDate} helperText={errors.issueDate}
          />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField type="date" label="Due Date" InputLabelProps={{ shrink: true }} value={dueDate} onChange={e => setDueDate(e.target.value)} fullWidth error={!!errors.dueDate || !!errors.dates} helperText={errors.dueDate || errors.dates}
          />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField select label="Status" value={status} onChange={e => setStatus(e.target.value as InvoiceStatus)} fullWidth>
            {statuses.map(s => (
              <MenuItem key={s} value={s}>{s}</MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField type="number" inputProps={{ min: 0, max: 100, step: 1 }} label="VAT %" value={vatRate} onChange={e => setVatRate(Number(e.target.value))} fullWidth error={!!errors.vatRate} helperText={errors.vatRate}
          />
        </Grid>
      </Grid>

      <Box sx={{ mt: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 1 }}>Line Items</Typography>
        <Stack spacing={1}>
          {items.map((it, idx) => (
            <Grid key={it.id} container spacing={1} alignItems="center">
              <Grid item xs={12} md={6}>
                <TextField label="Description" value={it.description} onChange={e => setItems(arr => arr.map(x => x.id === it.id ? { ...x, description: e.target.value } : x))} fullWidth error={!!errors[`desc_${idx}`]} helperText={errors[`desc_${idx}`]}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                <TextField type="number" inputProps={{ min: 1, step: 1 }} label="Qty" value={it.quantity} onChange={e => setItems(arr => arr.map(x => x.id === it.id ? { ...x, quantity: Number(e.target.value) } : x))} fullWidth error={!!errors[`qty_${idx}`]} helperText={errors[`qty_${idx}`]}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                <TextField type="number" inputProps={{ min: 0, step: 0.01 }} label="Unit Price" value={it.unitPrice} onChange={e => setItems(arr => arr.map(x => x.id === it.id ? { ...x, unitPrice: e.target.value } : x))} fullWidth error={!!errors[`price_${idx}`]} helperText={errors[`price_${idx}`]}
                />
              </Grid>
              <Grid item xs={6} md={1}>
                <TextField type="number" inputProps={{ min: 0, max: 100, step: 1 }} label="VAT %" value={it.vatRate ?? ''} onChange={e => setItems(arr => arr.map(x => x.id === it.id ? { ...x, vatRate: e.target.value === '' ? undefined : Number(e.target.value) } : x))} fullWidth
                />
              </Grid>
              <Grid item xs={6} md={1}>
                <Button color="error" variant="outlined" onClick={() => removeItem(it.id)} disabled={items.length === 1}>Remove</Button>
              </Grid>
            </Grid>
          ))}
        </Stack>
        <Button sx={{ mt: 1 }} onClick={addItem}>Add Item</Button>
      </Box>

      <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
        <Button variant="contained" onClick={onSubmit} disabled={loading}>Create Invoice</Button>
      </Stack>
    </Paper>
  );
}
