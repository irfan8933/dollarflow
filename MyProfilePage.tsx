import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const FaqPage: React.FC<Props> = ({ onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const list = [
    {
      q: 'What is DollarFlow?',
      a: 'DollarFlow is a secure platform where registered users can submit requests to fund or load USD onto their supported Visa or Mastercard products through a manual bKash payment verification workflow.',
    },
    {
      q: 'What is the official bKash number for payment?',
      a: 'The current official bKash Send Money personal number is 01616828106 (configurable dynamically by admins). Always check the payment instructions screen during order submission.',
    },
    {
      q: 'How long does funding verification take?',
      a: 'Verification is performed manually by our admin team and usually takes 10 to 45 minutes during operational hours.',
    },
    {
      q: 'Is my card information safe?',
      a: 'Yes! DollarFlow never requests, collects, or stores sensitive card credentials such as CVV, PIN, passwords, or OTPs.',
    },
    {
      q: 'Can I track my order status?',
      a: 'Yes, every order includes a detailed timeline in your personal user dashboard showing exact status updates: Payment Verification -> Payment Verified -> Processing -> Approved -> Successful.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <HelpCircle className="w-10 h-10 text-blue-400 mx-auto" />
          <h1 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h1>
          <p className="text-slate-400 text-sm">Find answers to common questions about DollarFlow card funding.</p>
        </div>

        <div className="space-y-4">
          {list.map((item, idx) => (
            <div key={idx} className="border border-slate-800 rounded-2xl bg-slate-900 overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full p-5 text-left font-bold text-sm text-white flex items-center justify-between gap-4"
              >
                <span>{item.q}</span>
                {openIdx === idx ? <ChevronUp className="w-4 h-4 text-blue-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-5 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
          <p className="text-xs text-slate-300">Still have questions or need assistance with an order?</p>
          <button
            onClick={() => onNavigate('/contact')}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs"
          >
            Contact Customer Support
          </button>
        </div>
      </div>
    </div>
  );
};
