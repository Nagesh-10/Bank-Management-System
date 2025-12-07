import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { LoanStatus } from '../../types';
import { Plus, Clock, CheckCircle, XCircle, Wallet } from 'lucide-react';

const Loans: React.FC = () => {
  const { currentUser, applyForLoan, getUserLoans } = useBank();
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');

  if (!currentUser) return null;

  const loans = getUserLoans(currentUser.id);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    applyForLoan(parseFloat(amount), purpose);
    setShowApplyForm(false);
    setAmount('');
    setPurpose('');
  };

  const getStatusBadge = (status: LoanStatus) => {
    switch (status) {
      case LoanStatus.APPROVED:
        return <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold"><CheckCircle className="w-3 h-3"/> Approved</span>;
      case LoanStatus.REJECTED:
        return <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold"><XCircle className="w-3 h-3"/> Rejected</span>;
      default:
        return <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold"><Clock className="w-3 h-3"/> Pending</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">My Loans</h2>
            <p className="text-slate-500">Track your applications and active loans</p>
        </div>
        <button
          onClick={() => setShowApplyForm(!showApplyForm)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg shadow-lg shadow-blue-600/30 transition-all"
        >
          <Plus className="w-5 h-5" />
          New Application
        </button>
      </div>

      {showApplyForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 animate-fade-in">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Apply for a Loan</h3>
          <form onSubmit={handleApply} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Loan Amount</label>
              <input
                type="number"
                required
                min="100"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Purpose</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select Purpose</option>
                <option value="Home Loan">Home Loan</option>
                <option value="Car Loan">Car Loan</option>
                <option value="Personal Loan">Personal Loan</option>
                <option value="Education Loan">Education Loan</option>
              </select>
            </div>
            <div className="md:col-span-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowApplyForm(false)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!purpose || !amount}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {loans.length > 0 ? (
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Reference ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Purpose</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loans.map(loan => (
                <tr key={loan.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">{loan.date}</td>
                  <td className="px-6 py-4 text-sm font-mono text-slate-500">#{loan.id.toUpperCase()}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{loan.purpose}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">${loan.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">{getStatusBadge(loan.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-12 text-center text-slate-400">
            <Wallet className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>You haven't applied for any loans yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Loans;