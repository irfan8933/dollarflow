import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight, Smartphone, CreditCard, RefreshCw } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const HowItWorksPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
            Step-by-Step Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">How DollarFlow Card Funding Works</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            Our manual bKash verification workflow keeps your funds secure, transparent, and easy to track at every operational stage.
          </p>
        </div>

        <div className="space-y-8">
          {[
            {
              step: 'Step 1',
              title: 'Select Supported Card Type',
              desc: 'Choose between Visa or Mastercard prepaid/virtual products. We support legitimate card products issued by partner programs.',
              icon: <CreditCard className="w-6 h-6 text-blue-400" />,
            },
            {
              step: 'Step 2',
              title: 'Provide Cardholder Identifier',
              desc: 'Enter the cardholder name and permitted masked card number (e.g. •••• 4829). We NEVER ask for CVV, PIN, or passwords.',
              icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
            },
            {
              step: 'Step 3',
              title: 'Choose USD Amount & See Locked Rate',
              desc: 'Select USD amount ($1 to $500). The exchange rate and service fee are calculated in real-time and locked for your order.',
              icon: <RefreshCw className="w-6 h-6 text-indigo-400" />,
            },
            {
              step: 'Step 4',
              title: 'Complete Manual bKash Payment',
              desc: 'Use Send Money in your bKash app to send the exact BDT total to our official bKash personal number (01616828106).',
              icon: <Smartphone className="w-6 h-6 text-rose-400" />,
            },
            {
              step: 'Step 5',
              title: 'Submit Transaction Details',
              desc: 'Enter your sender phone number, bKash Transaction ID, and optional payment screenshot proof in the funding wizard.',
              icon: <CheckCircle2 className="w-6 h-6 text-amber-400" />,
            },
            {
              step: 'Step 6',
              title: 'Verification & Funding Completion',
              desc: 'Admin verifies the transaction, approves the order, and processes card funding. You receive instant notification!',
              icon: <ArrowRight className="w-6 h-6 text-emerald-400" />,
            },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-5">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
                {item.icon}
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">{item.step}</span>
                <h3 className="font-bold text-lg text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-6">
          <button
            onClick={() => onNavigate('/load-usd')}
            className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30"
          >
            Start USD Funding Request Now
          </button>
        </div>
      </div>
    </div>
  );
};
