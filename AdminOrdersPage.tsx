import React from 'react';
import { ShieldCheck, FileText, HeartHandshake } from 'lucide-react';

interface Props {
  type: 'terms' | 'privacy' | 'refund' | 'acceptable';
  onNavigate: (path: string) => void;
}

export const LegalPage: React.FC<Props> = ({ type, onNavigate }) => {
  const titles = {
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    refund: 'Refund & Cancellation Policy',
    acceptable: 'Acceptable Use Policy',
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        <div className="border-b border-slate-900 pb-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5" /> Legal Document
          </div>
          <h1 className="text-3xl font-extrabold text-white">{titles[type]}</h1>
          <p className="text-xs text-slate-400">Last updated: July 2026 • DollarFlow Operational Guidelines</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 text-xs text-slate-300 leading-relaxed">
          
          {type === 'terms' && (
            <>
              <h3 className="text-base font-bold text-white">1. Introduction & Acceptance</h3>
              <p>
                By accessing or using DollarFlow platform services, you agree to comply with these Terms & Conditions. DollarFlow operates as a manual bKash verification and card funding request platform.
              </p>
              
              <h3 className="text-base font-bold text-white">2. Card Authorization & Non-Storage Policy</h3>
              <p>
                Users must only submit funding requests for cards they legally own or are explicitly authorized to use. DollarFlow NEVER asks for, collects, or stores sensitive card security credentials such as CVV, PINs, OTPs, or online banking passwords.
              </p>

              <h3 className="text-base font-bold text-white">3. Exchange Rates & Service Fees</h3>
              <p>
                Exchange rates and service fees are dynamically set by DollarFlow administration and locked at the precise moment of order creation.
              </p>
            </>
          )}

          {type === 'privacy' && (
            <>
              <h3 className="text-base font-bold text-white">1. Data Minimization Commitment</h3>
              <p>
                We collect only the minimum information required for order fulfillment: your full name, email, phone number, cardholder name, masked card identifier (e.g. •••• 4829), and bKash transaction ID.
              </p>

              <h3 className="text-base font-bold text-white">2. Protection of Financial Credentials</h3>
              <p>
                We enforce strict Zero-CVV policies. Full card numbers, security codes, and passwords are strictly prohibited on our platform.
              </p>
            </>
          )}

          {type === 'refund' && (
            <>
              <h3 className="text-base font-bold text-white">1. Refund Eligibility</h3>
              <p>
                If a payment is verified but card funding cannot be completed due to issuer errors or system constraints, a full refund in BDT will be processed to the original bKash sender number.
              </p>

              <h3 className="text-base font-bold text-white">2. Rejection & Duplicate Submissions</h3>
              <p>
                Submissions with invalid or fraudulent transaction IDs will be rejected.
              </p>
            </>
          )}

          {type === 'acceptable' && (
            <>
              <h3 className="text-base font-bold text-white">1. Prohibited Activities</h3>
              <p>
                Submitting fake transaction IDs, using stolen cards, or attempting double submissions will result in immediate account suspension and blacklisting.
              </p>
            </>
          )}

          <div className="pt-6 border-t border-slate-800 flex justify-between items-center text-slate-400">
            <span>Questions regarding compliance?</span>
            <button
              onClick={() => onNavigate('/contact')}
              className="text-blue-400 font-bold hover:underline"
            >
              Contact Support
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
