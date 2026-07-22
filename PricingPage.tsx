import React from 'react';
import { CardType } from '../../types';
import { ShieldCheck, Wifi } from 'lucide-react';

interface CardVisualProps {
  cardType: CardType;
  cardholderName?: string;
  maskedNumber?: string;
  selected?: boolean;
  onClick?: () => void;
  interactive?: boolean;
}

export const CardVisual: React.FC<CardVisualProps> = ({
  cardType,
  cardholderName = 'CARDHOLDER NAME',
  maskedNumber = '•••• •••• •••• 4829',
  selected = false,
  onClick,
  interactive = true,
}) => {
  const isVisa = cardType === 'visa';

  return (
    <div
      onClick={onClick}
      className={`relative group w-full max-w-sm aspect-[1.586/1] rounded-2xl p-6 flex flex-col justify-between select-none cursor-pointer transition-all duration-300 transform shadow-xl overflow-hidden ${
        selected
          ? 'ring-4 ring-blue-500 ring-offset-2 ring-offset-slate-950 scale-[1.02]'
          : interactive
          ? 'hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10'
          : ''
      } ${
        isVisa
          ? 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white border border-blue-500/20'
          : 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/20'
      }`}
    >
      {/* Background Glossy Shine */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-all duration-500" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Row */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-wider text-sm bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-200">
            DollarFlow
          </span>
          <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
            USD Prepaid
          </span>
        </div>
        <Wifi className="w-5 h-5 text-slate-400 rotate-90" />
      </div>

      {/* Chip & Contactless Visual */}
      <div className="relative z-10 flex items-center justify-between my-2">
        <div className="w-11 h-8 rounded-md bg-gradient-to-tr from-amber-300 via-amber-200 to-amber-400 p-0.5 shadow-inner border border-amber-500/30 flex items-center justify-center">
          <div className="w-full h-full border border-amber-600/40 rounded-[3px] grid grid-cols-2 gap-0.5 p-0.5">
            <div className="border-r border-b border-amber-700/30" />
            <div className="border-b border-amber-700/30" />
            <div className="border-r border-amber-700/30" />
            <div className="" />
          </div>
        </div>
        <div className="flex items-center gap-1 text-slate-400 text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Verified Funding</span>
        </div>
      </div>

      {/* Masked Number */}
      <div className="relative z-10 font-mono tracking-widest text-lg sm:text-xl font-medium text-slate-100 my-1 drop-shadow-md">
        {maskedNumber}
      </div>

      {/* Footer: Cardholder Name & Brand Logo */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <div className="text-[9px] uppercase tracking-wider text-slate-400">Cardholder</div>
          <div className="font-medium text-xs sm:text-sm tracking-wide text-slate-200 uppercase truncate max-w-[180px]">
            {cardholderName || 'CARDHOLDER NAME'}
          </div>
        </div>

        {/* Brand Logo Visual */}
        <div className="flex items-center">
          {isVisa ? (
            <div className="text-xl sm:text-2xl font-black italic tracking-tighter text-blue-400 font-serif drop-shadow-md">
              VISA
            </div>
          ) : (
            <div className="flex items-center -space-x-2">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-rose-500/90 shadow-lg" />
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-400/90 shadow-lg mix-blend-screen" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
