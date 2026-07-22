import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { DollarSign, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const LoginPage: React.FC<Props> = ({ onNavigate }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      const savedUserStr = localStorage.getItem('dollarflow_user');
      if (savedUserStr) {
        try {
          const u = JSON.parse(savedUserStr);
          if (u.role === 'super_admin' || u.role === 'admin') {
            onNavigate('/admin');
            return;
          }
        } catch (e) {
          console.error(e);
        }
      }
      onNavigate('/dashboard');
    } else {
      setError(res.error || 'Invalid credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-600 shadow-md shadow-blue-200 flex items-center justify-center mb-4">
          <DollarSign className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-black italic text-slate-900">Sign In to DollarFlow</h2>
        <p className="mt-2 text-xs text-slate-500 font-medium">Access your USD card funding dashboard & orders</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white border border-slate-200 py-8 px-4 shadow-sm rounded-3xl sm:px-10 space-y-6">
          
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 font-bold">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@domain.com"
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-3.5 text-slate-900 text-sm focus:outline-none focus:border-blue-600 font-bold"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-700">Password</label>
                <button
                  type="button"
                  onClick={() => onNavigate('/forgot-password')}
                  className="text-xs text-blue-600 font-bold hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-3.5 text-slate-900 text-sm focus:outline-none focus:border-blue-600 font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-2">
            <p className="text-xs text-slate-500 font-medium">
              Don&apos;t have an account?{' '}
              <button onClick={() => onNavigate('/signup')} className="text-blue-600 font-bold hover:underline">
                Sign Up Now
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
