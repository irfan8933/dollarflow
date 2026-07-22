import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { OrderStatus } from '../../types';
import { Search, Filter, Eye, CreditCard, ArrowRight, PlusCircle } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const MyOrdersPage: React.FC<Props> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { orders } = useData();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [cardFilter, setCardFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'usd_high'>('newest');

  const myOrders = orders.filter((o) => o.user_id === user?.id || o.user_email === user?.email);

  const filteredOrders = myOrders.filter((o) => {
    const matchesSearch =
      o.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (o.transaction_id && o.transaction_id.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || o.order_status === statusFilter;
    const matchesCard = cardFilter === 'ALL' || o.card_type === cardFilter;

    return matchesSearch && matchesStatus && matchesCard;
  }).sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    if (sortBy === 'oldest') return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
    if (sortBy === 'usd_high') return b.usd_amount - a.usd_amount;
    return 0;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-extrabold text-white">My Order History</h1>
            <p className="text-xs text-slate-400">View and track all your USD card funding requests.</p>
          </div>

          <button
            onClick={() => onNavigate('/load-usd')}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Load USD Now</span>
          </button>
        </div>

        {/* Filters and Search Bar */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Order ID or TrxID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="Payment Verification">Payment Verification</option>
            <option value="Payment Verified">Payment Verified</option>
            <option value="Processing">Processing</option>
            <option value="Approved">Approved</option>
            <option value="Successful">Successful</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Rejected">Rejected</option>
            <option value="Refunded">Refunded</option>
          </select>

          {/* Card Filter */}
          <select
            value={cardFilter}
            onChange={(e) => setCardFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Card Types</option>
            <option value="visa">Visa</option>
            <option value="mastercard">Mastercard</option>
          </select>

          {/* Sorting */}
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="usd_high">Highest USD Amount</option>
          </select>

        </div>

        {/* Orders Table & Cards */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          {filteredOrders.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <CreditCard className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No orders match your search criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('ALL');
                  setCardFilter('ALL');
                }}
                className="text-xs text-blue-400 underline font-medium"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div>
              {/* Desktop View Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase">
                      <th className="py-3.5 px-3">Order ID</th>
                      <th className="py-3.5 px-3">Card</th>
                      <th className="py-3.5 px-3">USD Amount</th>
                      <th className="py-3.5 px-3">Rate</th>
                      <th className="py-3.5 px-3">Total BDT</th>
                      <th className="py-3.5 px-3">TrxID</th>
                      <th className="py-3.5 px-3">Status</th>
                      <th className="py-3.5 px-3">Date</th>
                      <th className="py-3.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="py-3.5 px-3 font-mono font-bold text-white">{o.order_number}</td>
                        <td className="py-3.5 px-3 uppercase text-slate-300 font-medium">
                          {o.card_type} ({o.masked_card_identifier})
                        </td>
                        <td className="py-3.5 px-3 font-bold text-emerald-400">${o.usd_amount}</td>
                        <td className="py-3.5 px-3 text-slate-400">৳{o.exchange_rate}</td>
                        <td className="py-3.5 px-3 font-semibold text-white">৳{o.total_bdt}</td>
                        <td className="py-3.5 px-3 font-mono text-slate-400">{o.transaction_id || '-'}</td>
                        <td className="py-3.5 px-3">
                          <StatusBadge status={o.order_status} size="sm" />
                        </td>
                        <td className="py-3.5 px-3 text-slate-500 text-[11px]">
                          {new Date(o.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <button
                            onClick={() => onNavigate(`/orders/${o.id}`)}
                            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List View */}
              <div className="md:hidden space-y-3">
                {filteredOrders.map((o) => (
                  <div
                    key={o.id}
                    onClick={() => onNavigate(`/orders/${o.id}`)}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 cursor-pointer hover:border-slate-700"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-sm text-white">{o.order_number}</span>
                      <StatusBadge status={o.order_status} size="sm" />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="uppercase text-slate-400">{o.card_type} • {o.masked_card_identifier}</span>
                      <span className="font-bold text-emerald-400">${o.usd_amount} USD</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800">
                      <span>Total: ৳{o.total_bdt} BDT</span>
                      <span className="text-blue-400 font-bold flex items-center gap-1">
                        View Details <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
