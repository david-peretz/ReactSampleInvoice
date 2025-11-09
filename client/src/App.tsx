import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import InvoicesPage from './pages/InvoicesPage';

export default function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">Invoices MVP</Typography>
        </Toolbar>
      </AppBar>
      <InvoicesPage />
    </Box>
  );
}


