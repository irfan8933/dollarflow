import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const PricingPage: React.FC<Props> = ({ onNavigate }) => {
  const { exchangeRate, calculateTotals } = useData();
  const [usdVal, setUsdVal] = useState<number>(50);
  const totals = calculateTotals(usdVal);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <div className="text-center space-y-3">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
            Real-Time Transparent Pricing
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Exchange Rates & Processing Fees</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            All rates are managed dynamically by DollarFlow administration and locked at order creation.
          </p>
        </div>

        {/* Current Active Rate Summary Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950/40 to-slate-900 border border-blue-500/30 text-center space-y-4 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
            <TrendingUp className="w-4 h-4" /> Live Active Rate
          </div>
          <div className="text-4xl sm:text-5xl font-black text-white">
            1 USD = <span className="text-blue-400">৳{exchangeRate.usd_to_bdt}</span> BDT
          </div>
          <div className="text-xs text-slate-400 max-w-md mx-auto">
            Fixed operational fee: ৳{exchangeRate.service_fee_fixed} BDT + {exchangeRate.service_fee_percent}% per transaction.
          </div>
        </div>

        {/* Live Interactive Calculator */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <h3 className="font-bold text-xl text-white">Live USD Funding Fee Calculator</h3>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase text-slate-400">Select or Enter USD Amount ($)</label>
            <div className="flex gap-2 mb-3">
              {[1, 5, 10, 25, 50, 100, 200, 500].map((num) => (
                <button
                  key={num}
                  onClick={() => setUsdVal(num)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    usdVal === num ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  ${num}
                </button>
              ))}
            </div>
            <input
              type="number"
              min={exchangeRate.min_usd}
              max={exchangeRate.max_usd}
              value={usdVal}
              onChange={(e) => setUsdVal(parseFloat(e.target.value) || 1)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white font-bold text-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>USD Amount:</span>
              <span className="font-semibold text-white">${usdVal} USD</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Exchange Rate:</span>
              <span className="font-semibold text-white">1 USD = ৳{exchangeRate.usd_to_bdt} BDT</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>USD Subtotal in BDT:</span>
              <span className="font-semibold text-white">৳{totals.subtotalBdt} BDT</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Processing Service Fee:</span>
              <span className="font-semibold text-white">৳{totals.serviceFeeBdt} BDT</span>
            </div>
            <div className="pt-3 border-t border-slate-800 flex justify-between text-base font-bold">
              <span className="text-white">Total Amount Payable (bKash):</span>
              <span className="text-emerald-400 text-lg">৳{totals.totalBdt} BDT</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('/load-usd')}
            className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2"
          >
            <span>Proceed to Load ${usdVal} USD</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
