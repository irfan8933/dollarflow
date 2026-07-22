import React from 'react';
import { useData } from '../../context/DataContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { OrderStatus } from '../../types';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
  Headphones,
  CreditCard,
  DollarSign,
  Smartphone,
  ExternalLink,
} from 'lucide-react';

interface Props {
  orderId: string;
  onNavigate: (path: string) => void;
}

export const OrderDetailsPage: React.FC<Props> = ({ orderId, onNavigate }) => {
  const { orders } = useData();

  const order = orders.find((o) => o.id === orderId || o.order_number === orderId);

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 text-center space-y-4">
        <CreditCard className="w-12 h-12 text-slate-600 mx-auto" />
        <h2 className="text-2xl font-bold text-white">Order Not Found</h2>
        <p className="text-xs text-slate-400">We couldn&apos;t find an order matching ID &quot;{orderId}&quot;.</p>
        <button
          onClick={() => onNavigate('/orders')}
          className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs"
        >
          Back to My Orders
        </button>
      </div>
    );
  }

  // Vertical Timeline Sequence
  const timelineSteps: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'Payment Verification', label: 'Order Submitted', desc: 'bKash Transaction ID received and awaiting manual verification.' },
    { status: 'Payment Verified', label: 'Payment Verified', desc: 'bKash payment confirmed by administration.' },
    { status: 'Processing', label: 'Funding Processing', desc: 'Card funding request dispatched to card partner operator.' },
    { status: 'Approved', label: 'Approved', desc: 'Funding approved and queued for completion.' },
    { status: 'Successful', label: 'Funding Completed', desc: 'USD funds loaded onto your card successfully.' },
  ];

  const statusPriority: Record<OrderStatus, number> = {
    'Payment Verification': 1,
    'Payment Verified': 2,
    Processing: 3,
    Approved: 4,
    Successful: 5,
    Cancelled: -1,
    Rejected: -1,
    Refunded: -1,
  };

  const currentLevel = statusPriority[order.order_status] || 1;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation & Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('/orders')}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to My Orders
          </button>

          <button
            onClick={() => onNavigate('/contact')}
            className="px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 text-xs font-semibold flex items-center gap-2"
          >
            <Headphones className="w-4 h-4" /> Contact Support
          </button>
        </div>

        {/* Top Summary Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest">Order ID</span>
              <h1 className="text-2xl font-extrabold text-white font-mono">{order.order_number}</h1>
              <p className="text-xs text-slate-400 mt-1">
                Created: {new Date(order.created_at).toLocaleString()}
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <span className="text-xs text-slate-400 block font-semibold">Current Status</span>
              <StatusBadge status={order.order_status} size="lg" />
            </div>
          </div>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">USD Amount</span>
              <span className="text-lg font-black text-emerald-400">${order.usd_amount}.00 USD</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Locked Rate</span>
              <span className="text-sm font-bold text-white">1 USD = ৳{order.exchange_rate}</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Total BDT Paid</span>
              <span className="text-sm font-bold text-white">৳{order.total_bdt} BDT</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Transaction ID</span>
              <span className="text-sm font-mono font-bold text-rose-400 truncate block">{order.transaction_id || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Status Timeline Progress */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <h3 className="font-bold text-lg text-white">Order Status Timeline</h3>

          {currentLevel === -1 ? (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
              ⚠️ Order is currently {order.order_status}. Please contact support if you need further clarification.
            </div>
          ) : (
            <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-800">
              {timelineSteps.map((stepItem, idx) => {
                const stepLevel = idx + 1;
                const isPassed = currentLevel >= stepLevel;
                const isCurrent = currentLevel === stepLevel;

                return (
                  <div key={idx} className="relative flex items-start gap-4 z-10">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border transition-all ${
                        isCurrent
                          ? 'bg-blue-600 border-blue-400 text-white ring-4 ring-blue-500/20 animate-pulse'
                          : isPassed
                          ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                          : 'bg-slate-950 border-slate-800 text-slate-600'
                      }`}
                    >
                      {isPassed ? '✓' : stepLevel}
                    </div>

                    <div className="space-y-0.5 pt-0.5">
                      <h4
                        className={`text-sm font-bold ${
                          isCurrent
                            ? 'text-blue-400'
                            : isPassed
                            ? 'text-white'
                            : 'text-slate-500'
                        }`}
                      >
                        {stepItem.label}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{stepItem.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Detailed Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card & Funding Info */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-400" /> Card Information
            </h3>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Card Product:</span>
                <span className="font-bold text-white uppercase">{order.card_type}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Cardholder Name:</span>
                <span className="font-semibold text-white">{order.cardholder_name}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Masked Card Identifier:</span>
                <span className="font-mono font-bold text-white">{order.masked_card_identifier}</span>
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-rose-400" /> Payment Details
            </h3>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Payment Method:</span>
                <span className="font-bold text-rose-400 uppercase">bKash Send Money</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Sender Phone:</span>
                <span className="font-mono text-white">{order.sender_bash_number || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Transaction ID:</span>
                <span className="font-mono font-bold text-rose-400">{order.transaction_id || 'N/A'}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
