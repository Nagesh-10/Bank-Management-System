import React, { useState } from 'react';
import { useBank } from '../context/BankContext';
import { UserRole } from '../types';
import { ShieldCheck, User as UserIcon, Lock, UserPlus, Fingerprint } from 'lucide-react';

const Login: React.FC = () => {
  const { login, register } = useBank();
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [activeTab, setActiveTab] = useState<UserRole>(UserRole.CUSTOMER);
  
  // Login State
  const [email, setEmail] = useState('');

  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regIdProof, setRegIdProof] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, activeTab);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    
    // Simulate OTP Verification delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsVerifying(false);
    register(regName, regEmail, activeTab, regPhone, regIdProof);
  };

  // Pre-fill for demo purposes
  const demoCustomer = () => setEmail('john@user.com');
  const demoAdmin = () => setEmail('admin@bank.com');

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-blue-600 p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">SmartBank</h1>
            <p className="text-blue-100">Secure Management System</p>
        </div>

        <div className="flex border-b border-slate-200">
          <button
            onClick={() => { setActiveTab(UserRole.CUSTOMER); setEmail(''); }}
            className={`flex-1 py-4 font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
              activeTab === UserRole.CUSTOMER ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <UserIcon className="w-4 h-4" /> Customer
          </button>
          <button
            onClick={() => { setActiveTab(UserRole.ADMIN); setEmail(''); }}
            className={`flex-1 py-4 font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
              activeTab === UserRole.ADMIN ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Lock className="w-4 h-4" /> Admin
          </button>
        </div>

        <div className="p-8">
          {mode === 'LOGIN' ? (
            <form onSubmit={handleLogin} className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98]"
              >
                Secure Login
              </button>

              <div className="text-center pt-2">
                 <button type="button" onClick={() => setMode('REGISTER')} className="text-sm text-blue-600 hover:underline">
                    New Customer? Register here
                 </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4 animate-fade-in">
               <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number (For OTP)</label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">KYC: ID Proof Number</label>
                <div className="relative">
                    <Fingerprint className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
                    <input
                    type="text"
                    required
                    placeholder="SSN / Aadhaar / Passport"
                    value={regIdProof}
                    onChange={(e) => setRegIdProof(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isVerifying}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-green-600/30 transition-all flex items-center justify-center gap-2"
              >
                {isVerifying ? (
                    <>Verifying OTP...</>
                ) : (
                    <>
                        <UserPlus className="w-5 h-5" /> Register & Verify
                    </>
                )}
              </button>
              
              <div className="text-center pt-2">
                 <button type="button" onClick={() => setMode('LOGIN')} className="text-sm text-slate-500 hover:text-slate-800">
                    Back to Login
                 </button>
              </div>
            </form>
          )}

          {mode === 'LOGIN' && (
            <div className="mt-6 pt-6 border-t border-slate-100">
                <p className="text-xs text-center text-slate-400 mb-3">Quick Demo Login</p>
                <div className="flex gap-3 justify-center">
                    {activeTab === UserRole.CUSTOMER ? (
                        <button onClick={demoCustomer} className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded text-slate-600">
                            Use john@user.com
                        </button>
                    ) : (
                        <button onClick={demoAdmin} className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded text-slate-600">
                            Use admin@bank.com
                        </button>
                    )}
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;