import React, { useState, useEffect } from 'react';
import { BankProvider, useBank } from './context/BankContext';
import { UserRole } from './types';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import Transfer from './pages/customer/Transfer';
import Loans from './pages/customer/Loans';
import SmartAdvisor from './pages/customer/SmartAdvisor';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLoans from './pages/admin/AdminLoans';
import { FileText, Users } from 'lucide-react';

// Wrapper to handle auth logic
const AppContent: React.FC = () => {
  const { currentUser, transactions } = useBank();
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    // Reset page on role change
    if (currentUser?.role === UserRole.ADMIN) {
        setCurrentPage('admin-dashboard');
    } else {
        setCurrentPage('dashboard');
    }
  }, [currentUser?.role]);

  if (!currentUser) {
    return <Login />;
  }

  // --- Render Logic ---

  const renderCustomerPage = () => {
    switch (currentPage) {
      case 'dashboard': return <CustomerDashboard />;
      case 'transfer': return <Transfer />;
      case 'loans': return <Loans />;
      case 'advisor': return <SmartAdvisor />;
      case 'statement': 
        // Inline Simple Mini Statement Component for brevity
        return (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800">Mini Statement</h2>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Description</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Reference</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {transactions.filter(t => t.userId === currentUser.id).slice(0, 10).map(tx => (
                                <tr key={tx.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 text-sm text-slate-600">{tx.date}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-800">{tx.description}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">{tx.counterpart}</td>
                                    <td className={`px-6 py-4 text-sm font-bold text-right ${tx.type === 'CREDIT' ? 'text-green-600' : 'text-slate-800'}`}>
                                        {tx.type === 'CREDIT' ? '+' : '-'}${tx.amount.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
      default: return <CustomerDashboard />;
    }
  };

  const renderAdminPage = () => {
    switch (currentPage) {
      case 'admin-dashboard': return <AdminDashboard />;
      case 'admin-loans': return <AdminLoans />;
      case 'admin-customers': 
        return (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800">Customers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Accessing context directly inside render for simplicity in this structure */}
                    <CustomerList /> 
                </div>
            </div>
        );
      default: return <AdminDashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
            {currentUser.role === UserRole.CUSTOMER ? renderCustomerPage() : renderAdminPage()}
        </div>
      </main>
    </div>
  );
};

// Helper for Admin Customers List
const CustomerList = () => {
    const { users } = useBank();
    const customers = users.filter(u => u.role === UserRole.CUSTOMER);

    return (
        <>
        {customers.map(c => (
            <div key={c.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                    {c.name.charAt(0)}
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">{c.name}</h3>
                    <p className="text-sm text-slate-500">{c.email}</p>
                    <div className="flex gap-2 mt-1">
                        <p className="text-xs font-mono bg-slate-100 px-2 py-1 rounded inline-block text-slate-600">{c.accountNumber}</p>
                        {c.kycId && (
                             <p className="text-xs font-mono bg-green-50 text-green-700 px-2 py-1 rounded inline-block border border-green-100">KYC: {c.kycId}</p>
                        )}
                    </div>
                </div>
            </div>
        ))}
        </>
    )
}

const App: React.FC = () => {
  return (
    <BankProvider>
      <AppContent />
    </BankProvider>
  );
};

export default App;