import { Box, FormControl, InputLabel, MenuItem, Paper, Select, Stack } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useInvoices } from '../context/InvoicesProvider';
import { formatMoney, invoiceSubtotal, invoiceTotal, invoiceVatAmount } from '../utils/money';
import StatusBadge from './StatusBadge';

export default function InvoicesTable() {
  const { filtered, statusFilter, setStatusFilter, loading } = useInvoices();

  const columns: GridColDef[] = [
    { field: 'merchantName', headerName: 'Merchant', flex: 1, minWidth: 150 },
    { field: 'issueDate', headerName: 'Issue', width: 120 },
    { field: 'dueDate', headerName: 'Due', width: 120 },
    {
      field: 'subtotal', headerName: 'Subtotal', width: 120, valueGetter: params =>
        formatMoney(invoiceSubtotal(params.row).toDecimalPlaces(2))
    },
    {
      field: 'vat', headerName: 'VAT', width: 120, valueGetter: params =>
        formatMoney(invoiceVatAmount(params.row).toDecimalPlaces(2))
    },
    {
      field: 'total', headerName: 'Total', width: 120, valueGetter: params =>
        formatMoney(invoiceTotal(params.row).toDecimalPlaces(2))
    },
    {
      field: 'status', headerName: 'Status', width: 140, renderCell: params => <StatusBadge status={params.row.status} />
    }
  ];

  return (
    <Paper sx={{ p: 2 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
        <FormControl sx={{ width: 200 }}>
          <InputLabel id="status-label">Status</InputLabel>
          <Select labelId="status-label" label="Status" value={statusFilter ?? 'All'} onChange={e => setStatusFilter(e.target.value as any)}>
            <MenuItem value={'All'}>All</MenuItem>
            <MenuItem value={'Pending'}>Pending</MenuItem>
            <MenuItem value={'Paid'}>Paid</MenuItem>
            <MenuItem value={'Canceled'}>Canceled</MenuItem>
          </Select>
        </FormControl>
      </Stack>
      <Box sx={{ height: 520 }}>
        <DataGrid
          rows={filtered}
          columns={columns}
          getRowId={(r) => r.id}
          loading={loading}
          disableRowSelectionOnClick
        />
      </Box>
    </Paper>
  );
}


