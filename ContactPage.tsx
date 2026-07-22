import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { NotificationDropdown } from '../common/NotificationDropdown';
import {
  CreditCard,
  ShieldAlert,
  User,
  LogOut,
  Menu,
  X,
  PlusCircle,
  LayoutDashboard,
  HelpCircle,
  TrendingUp,
  Sliders,
  DollarSign,
  ChevronDown,
} from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { user, logout, isAdmin } = useAuth();
  const { exchangeRate } = useData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Pricing & Rates', path: '/pricing' },
    { label: 'Supported Cards', path: '/supported-cards' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Support', path: '/contact' },
  ];

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo & Live Rate Ticker */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => handleNav('/')}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-200 group-hover:scale-105 transition-transform">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-slate-800 italic">
                  Dollar<span className="text-blue-600">Flow</span>
                </span>
                <span className="hidden sm:block text-[10px] tracking-widest uppercase text-slate-400 font-semibold">
                  USD Card Funding
                </span>
              </div>
            </button>

            {/* Live Exchange Rate Badge */}
            <div
              onClick={() => handleNav('/pricing')}
              className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs text-blue-700 font-semibold cursor-pointer hover:bg-blue-100/80 transition-colors"
              title="Live Exchange Rate"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span>1 USD = ৳{exchangeRate.usd_to_bdt} BDT</span>
            </div>
          </div>

          {/* Navigation Links Desktop */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'text-blue-600 bg-blue-50 font-bold'
                      : 'text-slate-500 hover:text-blue-600 hover:bg-slate-100/80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Actions & User Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {user ? (
              <>
                {/* Primary CTA: Load USD */}
                <button
                  onClick={() => handleNav('/load-usd')}
                  className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-200 hover:shadow-lg transition-all transform active:scale-95"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Load USD</span>
                </button>

                {/* Notification Dropdown */}
                <NotificationDropdown onNavigate={handleNav} />

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 hover:bg-slate-200/80 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs text-white uppercase">
                      {user.full_name?.charAt(0) || 'U'}
                    </div>
                    <span className="hidden md:block text-xs font-semibold max-w-[100px] truncate text-slate-800">
                      {user.full_name.split(' ')[0]}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  {userDropdownOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setUserDropdownOpen(false)}
                      />
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 divide-y divide-slate-100">
                        <div className="p-3">
                          <p className="text-xs font-bold text-slate-800 truncate">{user.full_name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                          <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-blue-50 text-blue-600 border border-blue-100">
                            {user.role.replace('_', ' ')}
                          </div>
                        </div>

                        <div className="py-1">
                          <button
                            onClick={() => handleNav('/dashboard')}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <LayoutDashboard className="w-4 h-4 text-blue-600" />
                            Dashboard
                          </button>
                          <button
                            onClick={() => handleNav('/orders')}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <CreditCard className="w-4 h-4 text-emerald-600" />
                            My Orders
                          </button>
                          <button
                            onClick={() => handleNav('/profile')}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <User className="w-4 h-4 text-purple-600" />
                            Profile & Settings
                          </button>
                          <button
                            onClick={() => handleNav('/support-tickets')}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <HelpCircle className="w-4 h-4 text-amber-600" />
                            Support Tickets
                          </button>
                        </div>

                        {isAdmin && (
                          <div className="py-1">
                            <button
                              onClick={() => handleNav('/admin')}
                              className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-blue-600 hover:bg-blue-50 flex items-center gap-2"
                            >
                              <Sliders className="w-4 h-4 text-blue-600" />
                              Admin Panel
                            </button>
                          </div>
                        )}

                        <div className="pt-1">
                          <button
                            onClick={() => {
                              logout();
                              handleNav('/login');
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                          >
                            <LogOut className="w-4 h-4 text-rose-600" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNav('/login')}
                  className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleNav('/signup')}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-200 transition-colors"
                >
                  Get Started
                </button>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
          <div className="p-2.5 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between text-xs text-blue-800 mb-2">
            <span>Current Exchange Rate:</span>
            <span className="font-bold text-blue-900">1 USD = ৳{exchangeRate.usd_to_bdt} BDT</span>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNav(link.path)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  currentPath === link.path
                    ? 'bg-blue-50 text-blue-600 font-bold border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {user ? (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <button
                onClick={() => handleNav('/load-usd')}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-200"
              >
                <PlusCircle className="w-4 h-4" />
                Load USD Now
              </button>
              <button
                onClick={() => handleNav('/dashboard')}
                className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-medium flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4 text-blue-600" />
                User Dashboard
              </button>
              {isAdmin && (
                <button
                  onClick={() => handleNav('/admin')}
                  className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold flex items-center justify-center gap-2 border border-slate-800"
                >
                  <Sliders className="w-4 h-4 text-blue-400" />
                  Admin Panel
                </button>
              )}
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button
                onClick={() => handleNav('/login')}
                className="py-2.5 rounded-xl bg-slate-100 text-slate-800 font-medium text-sm text-center"
              >
                Sign In
              </button>
              <button
                onClick={() => handleNav('/signup')}
                className="py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm text-center shadow-md shadow-blue-200"
              >
                Register
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
