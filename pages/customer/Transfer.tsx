import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const Transfer: React.FC = () => {
  const { currentUser, transferFunds } = useBank();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [method, setMethod] = useState<'ACCOUNT' | 'UPI'>('ACCOUNT');
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [message, setMessage] = useState('');

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) {
      setStatus('ERROR');
      setMessage('Please enter a valid amount.');
      return;
    }

    if (val > currentUser.balance) {
      setStatus('ERROR');
      setMessage('Insufficient funds.');
      return;
    }

    const success = transferFunds(val, recipient, description || 'Fund Transfer');
    if (success) {
      setStatus('SUCCESS');
      setMessage(`Successfully transferred $${val} to ${recipient}`);
      setRecipient('');
      setAmount('');
      setDescription('');
    } else {
      setStatus('ERROR');
      setMessage('Transfer failed. Please check recipient details.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <div className="mb-8 text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Send className="w-6 h-6 ml-1" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Transfer Funds</h2>
            <p className="text-slate-500">Send money instantly to anyone</p>
        </div>

        {status === 'SUCCESS' && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-green-700">
            <CheckCircle className="w-5 h-5" />
            <span>{message}</span>
          </div>
        )}

        {status === 'ERROR' && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
            <AlertCircle className="w-5 h-5" />
            <span>{message}</span>
          </div>
        )}

        <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setMethod('ACCOUNT')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              method === 'ACCOUNT' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Account Transfer
          </button>
          <button
            onClick={() => setMethod('UPI')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              method === 'UPI' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            UPI Transfer
          </button>
        </div>

        <form onSubmit={handleTransfer} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {method === 'ACCOUNT' ? 'Recipient Account Number' : 'Recipient UPI ID'}
            </label>
            <input
              type="text"
              required
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder={method === 'ACCOUNT' ? 'SB-XXXX' : 'user@upi'}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
            <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description (Optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this for?"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-600/30 transition-transform active:scale-[0.99]"
          >
            Send Money
          </button>
        </form>
      </div>
    </div>
  );
};

export default Transfer;