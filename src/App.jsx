import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

// App pages
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import AccountDetail from './pages/AccountDetail';
import NewAccount from './pages/NewAccount';
import Transactions from './pages/Transactions';
import NewTransaction from './pages/NewTransaction';
import Reports from './pages/Reports';
import NotFound from './pages/NotFound';

function AppShell({ children }) {
  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      <Navbar />
      <main style={{ flex:1, overflowY:'auto', minHeight:'100vh' }}>
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/"                element={<LandingPage />} />
      <Route path="/login"           element={<LoginPage />} />
      <Route path="/signup"          element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password"  element={<ResetPasswordPage />} />

      {/* Protected app pages */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard"         element={<AppShell><Dashboard /></AppShell>} />
        <Route path="/accounts"          element={<AppShell><Accounts /></AppShell>} />
        <Route path="/accounts/new"      element={<AppShell><NewAccount /></AppShell>} />
        <Route path="/accounts/:id"      element={<AppShell><AccountDetail /></AppShell>} />
        <Route path="/transactions"      element={<AppShell><Transactions /></AppShell>} />
        <Route path="/transactions/new"  element={<AppShell><NewTransaction /></AppShell>} />
        <Route path="/reports"           element={<AppShell><Reports /></AppShell>} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
