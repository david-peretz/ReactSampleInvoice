import { Alert, Container, Stack } from '@mui/material';
import InvoiceForm from '../invoices/components/InvoiceForm';
import InvoicesTable from '../invoices/components/InvoicesTable';
import { InvoicesProvider, useInvoices } from '../invoices/context/InvoicesProvider';

function PageInner() {
  const { error } = useInvoices();
  return (
    <Container sx={{ py: 3 }}>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        <InvoiceForm />
        <InvoicesTable />
      </Stack>
    </Container>
  );
}

export default function InvoicesPage() {
  return (
    <InvoicesProvider>
      <PageInner />
    </InvoicesProvider>
  );
}
