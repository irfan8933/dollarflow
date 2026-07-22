import React from 'react';
import { OrderStatus } from '../../types';
import { Clock, CheckCircle2, RefreshCw, XCircle, AlertCircle, ArrowLeftRight } from 'lucide-react';

interface StatusBadgeProps {
  status: OrderStatus;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  let style = 'bg-slate-800/80 text-slate-300 border-slate-700';
  let icon = <Clock className="w-3.5 h-3.5" />;

  switch (status) {
    case 'Payment Verification':
      style = 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      icon = <Clock className="w-3.5 h-3.5 animate-pulse text-amber-400" />;
      break;
    case 'Payment Verified':
      style = 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />;
      break;
    case 'Processing':
      style = 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      icon = <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-400" />;
      break;
    case 'Approved':
      style = 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 text-indigo-300" />;
      break;
    case 'Successful':
      style = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
      break;

    case 'Cancelled':
      style = 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      icon = <XCircle className="w-3.5 h-3.5 text-slate-400" />;
      break;
    case 'Rejected':
      style = 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      icon = <AlertCircle className="w-3.5 h-3.5 text-rose-400" />;
      break;
    case 'Refunded':
      style = 'bg-purple-500/10 text-purple-300 border-purple-500/20';
      icon = <ArrowLeftRight className="w-3.5 h-3.5 text-purple-300" />;
      break;
  }

  const sizeClass =
    size === 'sm'
      ? 'px-2 py-0.5 text-xs gap-1'
      : size === 'lg'
      ? 'px-3.5 py-1.5 text-sm gap-2 font-medium'
      : 'px-2.5 py-1 text-xs gap-1.5 font-medium';

  return (
    <span className={`inline-flex items-center rounded-full border ${style} ${sizeClass} tracking-wide whitespace-nowrap`}>
      {icon}
      <span>{status}</span>
    </span>
  );
};
