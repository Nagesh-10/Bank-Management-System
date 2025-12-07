import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { ArrowUpRight, ArrowDownLeft, Wallet, TrendingUp, Target, Plus } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const CustomerDashboard: React.FC = () => {
  const { currentUser, getUserTransactions, getUserGoals, addSavingsGoal } = useBank();
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', target: '', deadline: '' });

  if (!currentUser) return null;

  const transactions = getUserTransactions(currentUser.id);
  const recentTransactions = transactions.slice(0, 5); // Last 5
  const goals = getUserGoals(currentUser.id);

  // Calculate generic spending for chart
  const spendingData = [
    { name: 'Shopping', value: 400, color: '#6366f1' },
    { name: 'Utilities', value: 300, color: '#8b5cf6' },
    { name: 'Food', value: 300, color: '#ec4899' },
    { name: 'Travel', value: 200, color: '#f43f5e' },
  ];

  const income = transactions
    .filter(t => t.type === 'CREDIT')
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'DEBIT')
    .reduce((acc, t) => acc + t.amount, 0);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoal.title && newGoal.target) {
        addSavingsGoal(newGoal.title, parseFloat(newGoal.target), newGoal.deadline);
        setNewGoal({ title: '', target: '', deadline: '' });
        setShowGoalForm(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-900/20">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-white/10 rounded-lg">
                    <Wallet className="w-6 h-6" />
                </div>
                <span className="text-blue-100 text-sm font-medium">Account: {currentUser.accountNumber}</span>
            </div>
            <p className="text-blue-100 text-sm mb-1">Total Balance</p>
            <h2 className="text-4xl font-bold tracking-tight mb-4">
                ${currentUser.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h2>
            <div className="flex items-center gap-2 text-sm text-blue-200 bg-white/10 w-fit px-3 py-1 rounded-full">
                <TrendingUp className="w-4 h-4" />
                <span>+2.5% this month</span>
            </div>
        </div>

        {/* Income Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
             <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <ArrowDownLeft className="w-5 h-5" />
                </div>
                <span className="text-slate-500 font-medium">Total Income</span>
             </div>
             <h3 className="text-2xl font-bold text-slate-800">${income.toLocaleString()}</h3>
             <p className="text-xs text-slate-400 mt-2">All time credits</p>
        </div>

        {/* Expense Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
             <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                    <ArrowUpRight className="w-5 h-5" />
                </div>
                <span className="text-slate-500 font-medium">Total Spent</span>
             </div>
             <h3 className="text-2xl font-bold text-slate-800">${expense.toLocaleString()}</h3>
             <p className="text-xs text-slate-400 mt-2">All time debits</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            {/* Recent Transactions */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Transactions</h3>
                <div className="space-y-4">
                    {recentTransactions.map(tx => (
                        <div key={tx.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                    tx.type === 'CREDIT' ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-600'
                                }`}>
                                    {tx.type === 'CREDIT' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-800">{tx.description}</p>
                                    <p className="text-xs text-slate-500">{tx.date} • {tx.counterpart}</p>
                                </div>
                            </div>
                            <span className={`font-bold ${tx.type === 'CREDIT' ? 'text-green-600' : 'text-slate-800'}`}>
                                {tx.type === 'CREDIT' ? '+' : '-'}${tx.amount.toFixed(2)}
                            </span>
                        </div>
                    ))}
                    {recentTransactions.length === 0 && (
                        <p className="text-slate-500 text-center py-4">No recent transactions found.</p>
                    )}
                </div>
            </div>

            {/* Savings Goals */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Financial Goals</h3>
                    <button onClick={() => setShowGoalForm(!showGoalForm)} className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:underline">
                        <Plus className="w-4 h-4" /> Add Goal
                    </button>
                </div>

                {showGoalForm && (
                    <form onSubmit={handleAddGoal} className="mb-6 p-4 bg-slate-50 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input 
                            placeholder="Goal Name" 
                            className="px-3 py-2 rounded-lg border text-sm"
                            value={newGoal.title}
                            onChange={e => setNewGoal({...newGoal, title: e.target.value})}
                            required
                        />
                        <input 
                            type="number" 
                            placeholder="Target Amount" 
                            className="px-3 py-2 rounded-lg border text-sm"
                            value={newGoal.target}
                            onChange={e => setNewGoal({...newGoal, target: e.target.value})}
                            required
                        />
                         <input 
                            type="date" 
                            className="px-3 py-2 rounded-lg border text-sm"
                            value={newGoal.deadline}
                            onChange={e => setNewGoal({...newGoal, deadline: e.target.value})}
                            required
                        />
                        <button className="md:col-span-3 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium">Create Goal</button>
                    </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {goals.map(goal => {
                        const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
                        return (
                            <div key={goal.id} className="p-4 border border-slate-100 rounded-xl relative overflow-hidden">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="p-1.5 bg-indigo-100 text-indigo-600 rounded-lg">
                                            <Target className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800 text-sm">{goal.title}</p>
                                            <p className="text-xs text-slate-400">By {goal.deadline}</p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-bold text-slate-700">{percent}%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-1">
                                    <div className="bg-indigo-500 h-full transition-all duration-500" style={{ width: `${percent}%` }}></div>
                                </div>
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>${goal.currentAmount.toLocaleString()}</span>
                                    <span>${goal.targetAmount.toLocaleString()}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>

        {/* Analytics Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Spending Analysis</h3>
            <div className="flex-1 min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={spendingData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {spendingData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <p className="text-xs text-center text-slate-400 mt-2">Based on categorized debit transactions</p>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;