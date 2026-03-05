import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Billing } from './pages/Billing';
import { Collections } from './pages/Collections';
import { InvoiceDetail } from './pages/InvoiceDetail';
import { CashApplication } from './pages/CashApplication';
import { Settings } from './pages/Settings';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/invoices" element={<InvoiceDetail />} />
            <Route path="/cash-application" element={<CashApplication />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
