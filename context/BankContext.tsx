import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Transaction, Loan, UserRole, TransactionType, LoanStatus, SavingsGoal } from '../types';

interface BankContextType {
  currentUser: User | null;
  users: User[];
  transactions: Transaction[];
  loans: Loan[];
  savingsGoals: SavingsGoal[];
  login: (email: string, role: UserRole) => void;
  register: (name: string, email: string, role: UserRole, phone: string, kycId: string) => void;
  logout: () => void;
  transferFunds: (amount: number, recipientInfo: string, description: string) => boolean;
  applyForLoan: (amount: number, purpose: string) => void;
  updateLoanStatus: (loanId: string, status: LoanStatus) => void;
  addSavingsGoal: (title: string, target: number, deadline: string) => void;
  getUserTransactions: (userId: string) => Transaction[];
  getUserLoans: (userId: string) => Loan[];
  getUserGoals: (userId: string) => SavingsGoal[];
}

const BankContext = createContext<BankContextType | undefined>(undefined);

// Dummy Data Initialization
const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'John Doe', email: 'john@user.com', role: UserRole.CUSTOMER, balance: 5420.50, accountNumber: 'SB-1001', phone: '555-0101', kycId: 'A-123456789' },
  { id: 'u2', name: 'Jane Smith', email: 'jane@user.com', role: UserRole.CUSTOMER, balance: 12500.00, accountNumber: 'SB-1002', phone: '555-0102', kycId: 'B-987654321' },
  { id: 'a1', name: 'Admin User', email: 'admin@bank.com', role: UserRole.ADMIN, balance: 0, accountNumber: 'ADMIN-001' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't1', userId: 'u1', date: '2023-10-01', amount: 1500, type: TransactionType.CREDIT, description: 'Salary Credit', counterpart: 'Employer Inc.' },
  { id: 't2', userId: 'u1', date: '2023-10-05', amount: 50, type: TransactionType.DEBIT, description: 'Grocery Store', counterpart: 'Walmart' },
  { id: 't3', userId: 'u1', date: '2023-10-10', amount: 120, type: TransactionType.DEBIT, description: 'Utility Bill', counterpart: 'Electric Co.' },
  { id: 't4', userId: 'u2', date: '2023-10-02', amount: 2000, type: TransactionType.CREDIT, description: 'Freelance Payout', counterpart: 'Client X' },
  { id: 't5', userId: 'u1', date: '2023-10-12', amount: 6000, type: TransactionType.DEBIT, description: 'Jewelry Purchase', counterpart: 'Luxury Gems' }, // Suspicious high value
];

const INITIAL_LOANS: Loan[] = [
  { id: 'l1', userId: 'u1', amount: 5000, purpose: 'Home Renovation', status: LoanStatus.PENDING, date: '2023-10-15' },
  { id: 'l2', userId: 'u2', amount: 10000, purpose: 'Car Purchase', status: LoanStatus.APPROVED, date: '2023-09-20' },
];

const INITIAL_GOALS: SavingsGoal[] = [
  { id: 'g1', userId: 'u1', title: 'New Laptop', targetAmount: 2000, currentAmount: 1200, deadline: '2023-12-31' },
  { id: 'g2', userId: 'u1', title: 'Vacation', targetAmount: 5000, currentAmount: 500, deadline: '2024-06-01' },
];

export const BankProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [loans, setLoans] = useState<Loan[]>(INITIAL_LOANS);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(INITIAL_GOALS);

  const login = (email: string, role: UserRole) => {
    const user = users.find(u => u.email === email && u.role === role);
    if (user) {
      setCurrentUser(user);
    } else {
      alert("Invalid credentials. Try john@user.com (Customer) or admin@bank.com (Admin)");
    }
  };

  const register = (name: string, email: string, role: UserRole, phone: string, kycId: string) => {
    // Check if user exists
    if (users.find(u => u.email === email)) {
      alert("User already exists!");
      return;
    }

    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      role,
      balance: 1000, // Sign up bonus/initial deposit
      accountNumber: `SB-${Math.floor(1000 + Math.random() * 9000)}`,
      phone,
      kycId
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const transferFunds = (amount: number, recipientInfo: string, description: string): boolean => {
    if (!currentUser || currentUser.role !== UserRole.CUSTOMER) return false;
    if (currentUser.balance < amount) return false;

    // Deduct from sender
    const updatedSender = { ...currentUser, balance: currentUser.balance - amount };
    
    // Find recipient (simulate internal transfer)
    const recipient = users.find(u => u.accountNumber === recipientInfo || u.email === recipientInfo);
    
    let newUsers = users.map(u => u.id === currentUser.id ? updatedSender : u);

    if (recipient) {
      const updatedRecipient = { ...recipient, balance: recipient.balance + amount };
      newUsers = newUsers.map(u => u.id === recipient.id ? updatedRecipient : u);
      
      // Add credit transaction for recipient
      const creditTx: Transaction = {
        id: `t${Date.now()}-c`,
        userId: recipient.id,
        date: new Date().toISOString().split('T')[0],
        amount,
        type: TransactionType.CREDIT,
        description: `Transfer from ${currentUser.name}`,
        counterpart: currentUser.name
      };
      setTransactions(prev => [creditTx, ...prev]);
    }

    // Add debit transaction for sender
    const debitTx: Transaction = {
      id: `t${Date.now()}-d`,
      userId: currentUser.id,
      date: new Date().toISOString().split('T')[0],
      amount,
      type: TransactionType.DEBIT,
      description,
      counterpart: recipient ? recipient.name : recipientInfo
    };

    setUsers(newUsers);
    setCurrentUser(updatedSender);
    setTransactions(prev => [debitTx, ...prev]);
    return true;
  };

  const applyForLoan = (amount: number, purpose: string) => {
    if (!currentUser) return;
    const newLoan: Loan = {
      id: `l${Date.now()}`,
      userId: currentUser.id,
      amount,
      purpose,
      status: LoanStatus.PENDING,
      date: new Date().toISOString().split('T')[0]
    };
    setLoans(prev => [newLoan, ...prev]);
  };

  const updateLoanStatus = (loanId: string, status: LoanStatus) => {
    setLoans(prev => prev.map(l => l.id === loanId ? { ...l, status } : l));
  };

  const addSavingsGoal = (title: string, target: number, deadline: string) => {
    if (!currentUser) return;
    const newGoal: SavingsGoal = {
      id: `g${Date.now()}`,
      userId: currentUser.id,
      title,
      targetAmount: target,
      currentAmount: 0,
      deadline
    };
    setSavingsGoals(prev => [...prev, newGoal]);
  };

  const getUserTransactions = (userId: string) => transactions.filter(t => t.userId === userId);
  const getUserLoans = (userId: string) => loans.filter(l => l.userId === userId);
  const getUserGoals = (userId: string) => savingsGoals.filter(g => g.userId === userId);

  return (
    <BankContext.Provider value={{
      currentUser, users, transactions, loans, savingsGoals,
      login, register, logout, transferFunds, applyForLoan, updateLoanStatus, addSavingsGoal,
      getUserTransactions, getUserLoans, getUserGoals
    }}>
      {children}
    </BankContext.Provider>
  );
};

export const useBank = () => {
  const context = useContext(BankContext);
  if (!context) throw new Error("useBank must be used within a BankProvider");
  return context;
};