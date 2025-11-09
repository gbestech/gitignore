import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Layout from './components/Layout/Layout';
import CustomerDashboard from './components/Dashboard/CustomerDashboard';
import TellerDashboard from './components/Dashboard/TellerDashboard';
import ManagerDashboard from './components/Dashboard/ManagerDashboard';

// Placeholder components for other pages (you can create these later)
const CustomerAccounts = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">My Accounts</h1>
    <p className="text-gray-600">Account management page</p>
  </div>
);

const CustomerTransfer = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Transfer Money</h1>
    <p className="text-gray-600">Money transfer page</p>
  </div>
);

const CustomerBills = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Pay Bills</h1>
    <p className="text-gray-600">Bill payment page</p>
  </div>
);

const CustomerTransactions = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Transaction History</h1>
    <p className="text-gray-600">Transaction history page</p>
  </div>
);

const CustomerLoans = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Loans</h1>
    <p className="text-gray-600">Loan management page</p>
  </div>
);

const CustomerCards = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">My Cards</h1>
    <p className="text-gray-600">Card management page</p>
  </div>
);

const CustomerProfile = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">My Profile</h1>
    <p className="text-gray-600">Profile settings page</p>
  </div>
);

const CustomerSupport = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Customer Support</h1>
    <p className="text-gray-600">Support page</p>
  </div>
);

// Teller pages
const TellerCustomers = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Customer Search</h1>
    <p className="text-gray-600">Customer search and management</p>
  </div>
);

const TellerDeposits = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Process Deposits</h1>
    <p className="text-gray-600">Deposit processing page</p>
  </div>
);

const TellerWithdrawals = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Process Withdrawals</h1>
    <p className="text-gray-600">Withdrawal processing page</p>
  </div>
);

const TellerTransfers = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Fund Transfers</h1>
    <p className="text-gray-600">Transfer processing page</p>
  </div>
);

const TellerAccounts = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Account Management</h1>
    <p className="text-gray-600">Account management page</p>
  </div>
);

const TellerLoans = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Loan Applications</h1>
    <p className="text-gray-600">Loan application processing</p>
  </div>
);

const TellerReport = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Daily Report</h1>
    <p className="text-gray-600">Daily activity report</p>
  </div>
);

// Manager pages
const ManagerCustomers = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Customer Management</h1>
    <p className="text-gray-600">Customer management page</p>
  </div>
);

const ManagerAccounts = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Account Overview</h1>
    <p className="text-gray-600">Account overview page</p>
  </div>
);

const ManagerLoans = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Loan Management</h1>
    <p className="text-gray-600">Loan management page</p>
  </div>
);

const ManagerStaff = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Staff Management</h1>
    <p className="text-gray-600">Staff management page</p>
  </div>
);

const ManagerReports = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Financial Reports</h1>
    <p className="text-gray-600">Financial reports page</p>
  </div>
);

const ManagerAudit = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Audit Logs</h1>
    <p className="text-gray-600">Audit logs page</p>
  </div>
);

const ManagerSettings = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">System Settings</h1>
    <p className="text-gray-600">System settings page</p>
  </div>
);

const ManagerPerformance = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Branch Performance</h1>
    <p className="text-gray-600">Performance analytics page</p>
  </div>
);

function AppRoutes() {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading SecureBank...</p>
        </div>
      </div>
    );
  }

  const getDefaultRoute = () => {
    if (!user) return '/login';

    switch (user.role) {
      case 'teller':
        return '/teller/dashboard';
      case 'manager':
        return '/manager/dashboard';
      default:
        return '/customer/dashboard';
    }
  };

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={!user ? <Login/> : <Navigate to={getDefaultRoute()} replace />}
      />
      <Route
        path="/register"
        element={!user ? <Register /> : <Navigate to={getDefaultRoute()} replace />}
      />

      {/* Customer Routes */}
      <Route
        path="/customer/dashboard"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerDashboard user={user} />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/accounts"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerAccounts />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/transfer"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerTransfer />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/bills"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerBills />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/transactions"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerTransactions />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/loans"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerLoans />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/cards"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerCards />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/profile"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerProfile />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/customer/support"
        element={
          user ? (
            <Layout user={user} onLogout={logout}>
              <CustomerSupport />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Teller Routes */}
      <Route
        path="/teller/dashboard"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerDashboard />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/teller/customers"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerCustomers />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/teller/deposits"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerDeposits />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/teller/withdrawals"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerWithdrawals />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/teller/transfers"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerTransfers />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/teller/accounts"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerAccounts />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/teller/loans"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerLoans />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/teller/report"
        element={
          user && user.role === 'teller' ? (
            <Layout user={user} onLogout={logout}>
              <TellerReport />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Manager Routes */}
      <Route
        path="/manager/dashboard"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerDashboard />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/customers"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerCustomers />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/accounts"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerAccounts />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/loans"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerLoans />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/staff"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerStaff />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/reports"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerReports />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/audit"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerAudit />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/settings"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerSettings />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manager/performance"
        element={
          user && user.role === 'manager' ? (
            <Layout user={user} onLogout={logout}>
              <ManagerPerformance />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Root redirect */}
      <Route
        path="/"
        element={<Navigate to={getDefaultRoute()} replace />}
      />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;