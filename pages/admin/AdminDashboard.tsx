import React from 'react';
import { useBank } from '../../context/BankContext';
import { Users, AlertCircle, DollarSign, Wallet, FileDown, ShieldAlert } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const AdminDashboard: React.FC = () => {
  const { users, loans, transactions } = useBank();

  const totalCustomers = users.filter(u => u.role === 'CUSTOMER').length;
  const totalDeposits = users.reduce((acc, u) => acc + u.balance, 0);
  const pendingLoans = loans.filter(l => l.status === 'PENDING').length;
  const totalTransactions = transactions.length;

  const handleGenerateReport = () => {
    // Generate CSV Content
    const headers = ["ID", "User ID", "Date", "Type", "Amount", "Description"];
    const rows = transactions.map(t => [t.id, t.userId, t.date, t.type, t.amount.toString(), t.description]);
    const csvContent = "data:text/csv;charset=utf-8," + 
        [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    // Download
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `transaction_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const highValueTransactions = transactions.filter(t => t.amount > 5000);

  const data = [
    { name: 'Mon', txs: 4 },
    { name: 'Tue', txs: 3 },
    { name: 'Wed', txs: 2 },
    { name: 'Thu', txs: 7 },
    { name: 'Fri', txs: 5 },
    { name: 'Sat', txs: 9 },
    { name: 'Sun', txs: 4 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Admin Overview</h2>
        <button 
            onClick={handleGenerateReport}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors shadow-lg active:scale-95"
        >
            <FileDown className="w-4 h-4" />
            <span>Generate Monthly Report</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">Total Customers</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{totalCustomers}</h3>
            </div>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">Total Deposits</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">${totalDeposits.toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">Pending Loans</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{pendingLoans}</h3>
            </div>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">Total Txns</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{totalTransactions}</h3>
            </div>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Transaction Volume</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                  <Bar dataKey="txs" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
                <ShieldAlert className="w-5 h-5 text-red-500" />
                <h3 className="text-lg font-bold text-slate-800">Fraud Alerts</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">High value transactions (&gt;$5000)</p>
            
            <div className="space-y-3">
                {highValueTransactions.length > 0 ? highValueTransactions.map(tx => (
                    <div key={tx.id} className="p-3 bg-red-50 border border-red-100 rounded-lg">
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-sm font-bold text-slate-800">${tx.amount.toLocaleString()}</span>
                            <span className="text-xs text-slate-500">{tx.date}</span>
                        </div>
                        <p className="text-xs text-slate-600">{tx.description}</p>
                        <p className="text-xs text-red-500 font-medium mt-1">Flagged for Review</p>
                    </div>
                )) : (
                    <div className="text-center py-8 text-slate-400 text-sm">
                        No suspicious activities detected.
                    </div>
                )}
            </div>
          </div>
      </div>
    </div>
  );
};

export default AdminDashboard;