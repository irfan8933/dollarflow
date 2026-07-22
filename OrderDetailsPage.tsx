import React from 'react';
import { CardVisual } from '../../components/common/CardVisual';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const SupportedCardsPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
            Card Compatibility
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Supported USD Card Products</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            DollarFlow supports authorized Visa and Mastercard prepaid and virtual products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 flex flex-col items-center text-center">
            <CardVisual cardType="visa" cardholderName="VISA PREPAID" maskedNumber="•••• •••• •••• 4900" interactive={false} />
            <h3 className="font-bold text-2xl text-white">Visa USD Products</h3>
            <ul className="text-xs text-slate-300 space-y-2 text-left w-full">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Virtual Visa Cards</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Prepaid International Cards</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Online Subscription Reloads</li>
            </ul>
            <button
              onClick={() => onNavigate('/load-usd')}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
            >
              Fund Visa Card
            </button>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 flex flex-col items-center text-center">
            <CardVisual cardType="mastercard" cardholderName="MASTERCARD PREPAID" maskedNumber="•••• •••• •••• 5200" interactive={false} />
            <h3 className="font-bold text-2xl text-white">Mastercard Products</h3>
            <ul className="text-xs text-slate-300 space-y-2 text-left w-full">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Virtual Mastercard Cards</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Prepaid USD Reloads</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> E-commerce Payment Cards</li>
            </ul>
            <button
              onClick={() => onNavigate('/load-usd')}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
            >
              Fund Mastercard
            </button>
          </div>

        </div>

        <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block text-sm text-white mb-1">Compliance & Authorization Notice</span>
            All card funding operations are handled according to authorized operational guidelines. DollarFlow does not store CVV or passwords. Users are strictly required to use authorized card accounts.
          </div>
        </div>

      </div>
    </div>
  );
};
