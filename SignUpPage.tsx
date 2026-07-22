import React from 'react';
import { DollarSign, ShieldCheck, Lock, HeartHandshake } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-sm pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-200">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl text-slate-900 italic tracking-tight">
                Dollar<span className="text-blue-600">Flow</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 italic leading-relaxed">
              &quot;Your USD. Your Card. Your Flow.&quot;
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Secure, fast, and seamless USD card funding platform with manual bKash payment verification and real-time order tracking.
            </p>
            
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>SSL Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium">
                <Lock className="w-3.5 h-3.5 text-blue-600" />
                <span>Zero CVV/PIN</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/')} className="hover:text-blue-600 transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/how-it-works')} className="hover:text-blue-600 transition-colors">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/pricing')} className="hover:text-blue-600 transition-colors">
                  Exchange Rates & Fees
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/supported-cards')} className="hover:text-blue-600 transition-colors">
                  Supported Cards
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/load-usd')} className="hover:text-blue-600 transition-colors text-blue-600 font-bold">
                  Load USD Now →
                </button>
              </li>
            </ul>
          </div>

          {/* Support & Account */}
          <div>
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4">Support & Account</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/dashboard')} className="hover:text-blue-600 transition-colors">
                  User Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/orders')} className="hover:text-blue-600 transition-colors">
                  My Orders
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/faq')} className="hover:text-blue-600 transition-colors">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-blue-600 transition-colors">
                  Contact Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/support-tickets')} className="hover:text-blue-600 transition-colors">
                  Support Tickets
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4">Legal & Compliance</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/terms')} className="hover:text-blue-600 transition-colors">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/privacy')} className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/refund')} className="hover:text-blue-600 transition-colors">
                  Refund & Cancellation Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/acceptable-use')} className="hover:text-blue-600 transition-colors">
                  Acceptable Use Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Box */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 leading-relaxed mb-8">
          <p className="font-bold text-slate-800 mb-1 flex items-center gap-1.5">
            <HeartHandshake className="w-3.5 h-3.5 text-blue-600" />
            Legal Disclaimer & Compliance Notice
          </p>
          DollarFlow is an independent card funding operational workflow platform. DollarFlow is not a bank or licensed deposit-taking financial institution. USD funding operations are subject to manual verification and supported card issuer guidelines. DollarFlow does NOT collect, ask for, or store sensitive card authentication credentials, CVV codes, PIN numbers, or online banking passwords. Users must only submit funding requests for cards they legally own or are authorized to use.
        </div>

        {/* Copyright & Payment Badges */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DollarFlow Platform. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-600 font-semibold text-xs">
            <span className="text-slate-400">Supported Payments:</span>
            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-600 border border-rose-100 font-mono">bKash Personal</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-100 font-mono">Visa</span>
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-100 font-mono">Mastercard</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
