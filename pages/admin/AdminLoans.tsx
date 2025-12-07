import React from 'react';
import { useBank } from '../../context/BankContext';
import { LoanStatus } from '../../types';
import { Check, X, Clock } from 'lucide-react';

const AdminLoans: React.FC = () => {
  const { loans, users, updateLoanStatus } = useBank();

  // Helper to get user name
  const getUserName = (userId: string) => users.find(u => u.id === userId)?.name || 'Unknown User';

  // Sort: Pending first
  const sortedLoans = [...loans].sort((a, b) => {
    if (a.status === LoanStatus.PENDING && b.status !== LoanStatus.PENDING) return -1;
    if (a.status !== LoanStatus.PENDING && b.status === LoanStatus.PENDING) return 1;
    return 0;
  });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Loan Applications</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Applicant</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Amount</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Purpose</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {sortedLoans.map(loan => (
                    <tr key={loan.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                            <div className="font-medium text-slate-800">{getUserName(loan.userId)}</div>
                            <div className="text-xs text-slate-500">{loan.date}</div>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-700">${loan.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{loan.purpose}</td>
                        <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold
                                ${loan.status === LoanStatus.APPROVED ? 'bg-green-100 text-green-700' : 
                                  loan.status === LoanStatus.REJECTED ? 'bg-red-100 text-red-700' : 
                                  'bg-amber-100 text-amber-700'}`}>
                                {loan.status === LoanStatus.PENDING && <Clock className="w-3 h-3"/>}
                                {loan.status}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                            {loan.status === LoanStatus.PENDING ? (
                                <div className="flex justify-end gap-2">
                                    <button
                                        onClick={() => updateLoanStatus(loan.id, LoanStatus.APPROVED)}
                                        className="p-2 bg-green-100 text-green-600 hover:bg-green-200 rounded-lg transition-colors"
                                        title="Approve"
                                    >
                                        <Check className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => updateLoanStatus(loan.id, LoanStatus.REJECTED)}
                                        className="p-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg transition-colors"
                                        title="Reject"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <span className="text-slate-400 text-sm">Completed</span>
                            )}
                        </td>
                    </tr>
                ))}
                {sortedLoans.length === 0 && (
                    <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                            No loan applications found.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminLoans;