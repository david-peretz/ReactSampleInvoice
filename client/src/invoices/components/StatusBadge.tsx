import { Chip } from '@mui/material';
import { InvoiceStatus } from '../types';

export default function StatusBadge({ status }: { status: InvoiceStatus }) {
  const color: 'default' | 'success' | 'warning' | 'error' =
    status === 'Paid' ? 'success' : status === 'Pending' ? 'warning' : 'error';

  return (
    <Chip
      label={status}
      color={color}
      size="small"
      aria-label={`Invoice status: ${status}`}
      variant={status === 'Pending' ? 'outlined' : 'filled'}
    />
  );
}
