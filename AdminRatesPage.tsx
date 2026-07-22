import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import {
  PlusCircle,
  CreditCard,
  Clock,
  CheckCircle2,
  XCircle,
  TrendingUp,
  ArrowRight,
  Headphones,
  Bell,
  Eye,
  DollarSign,
  ShieldCheck,
} from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const UserDashboardPage: React.FC<Props> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { orders, notifications, exchangeRate } = useData();

  const userOrders = orders.filter((o) => o.user_id === user?.id || o.user_email === user?.email);
  const totalOrdersCount = userOrders.length;
  const processingCount = userOrders.filter((o) => ['Payment Verification', 'Processing'].includes(o.order_status)).length;
  const successfulCount = userOrders.filter((o) => ['Approved', 'Successful'].includes(o.order_status)).length;
  const cancelledCount = userOrders.filter((o) => ['Cancelled', 'Rejected'].includes(o.order_status)).length;

  const totalUsdFunded = userOrders
    .filter((o) => ['Approved', 'Successful'].includes(o.order_status))
    .reduce((sum, o) => sum + o.usd_amount, 0);

  const recentOrders = userOrders.slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Header & Load USD Primary Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-semibold border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Account Status: Active
            </div>
            <h1 className="text-2xl sm:text-3xl font-black italic text-white">
              Welcome back, {user?.full_name || 'Member'}! 👋
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-normal">
              Current Exchange Rate: <span className="font-bold text-blue-400">1 USD = ৳{exchangeRate.usd_to_bdt} BDT</span>
            </p>
          </div>

          <button
            onClick={() => onNavigate('/load-usd')}
            className="w-full md:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-900/50 flex items-center justify-center gap-3 transform active:scale-95 transition-all shrink-0 relative z-10"
          >
            <PlusCircle className="w-5 h-5" />
            <span>+ Load USD Now</span>
          </button>
        </div>

        {/* Top Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
              <CreditCard className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">{totalOrdersCount}</div>
            <div className="text-[11px] text-slate-500 font-medium">Total requests created</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-amber-600">
              <span className="text-xs font-bold uppercase tracking-wider">In Processing</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">{processingCount}</div>
            <div className="text-[11px] text-amber-600 font-semibold">Pending verification</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-emerald-600">
              <span className="text-xs font-bold uppercase tracking-wider">Successful</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">{successfulCount}</div>
            <div className="text-[11px] text-emerald-600 font-semibold">${totalUsdFunded} USD Loaded</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Cancelled</span>
              <XCircle className="w-4 h-4 text-rose-500" />
            </div>
            <div className="text-2xl font-black text-slate-900">{cancelledCount}</div>
            <div className="text-[11px] text-slate-500 font-medium">Rejected or refunded</div>
          </div>
        </div>

        {/* Quick Actions & Recent Orders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Recent Orders Section */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-black italic text-lg text-slate-900">Recent USD Funding Orders</h3>
                <p className="text-xs text-slate-500 font-normal">Track status updates and payment verifications</p>
              </div>
              <button
                onClick={() => onNavigate('/orders')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <span>View All Orders ({totalOrdersCount})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentOrders.length === 0 ? (
              <div className="p-12 text-center text-slate-400 space-y-4">
                <CreditCard className="w-12 h-12 text-slate-300 mx-auto" />
                <p className="text-sm font-semibold text-slate-600">You haven&apos;t created any funding orders yet.</p>
                <button
                  onClick={() => onNavigate('/load-usd')}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-200"
                >
                  Create Your First Order
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Desktop Table View */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50 text-slate-500 font-bold uppercase">
                        <th className="py-3 px-3">Order ID</th>
                        <th className="py-3 px-3">Card</th>
                        <th className="py-3 px-3">USD</th>
                        <th className="py-3 px-3">Total BDT</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recentOrders.map((o) => (
                        <tr key={o.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-3 font-mono font-bold text-slate-900">{o.order_number}</td>
                          <td className="py-3 px-3 uppercase text-slate-600 font-medium">
                            {o.card_type} ({o.masked_card_identifier})
                          </td>
                          <td className="py-3 px-3 font-bold text-emerald-600">${o.usd_amount}</td>
                          <td className="py-3 px-3 text-slate-700">৳{o.total_bdt}</td>
                          <td className="py-3 px-3">
                            <StatusBadge status={o.order_status} size="sm" />
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => onNavigate(`/orders/${o.id}`)}
                              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-blue-600 hover:bg-slate-200"
                              title="View Order Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards View */}
                <div className="sm:hidden space-y-3">
                  {recentOrders.map((o) => (
                    <div
                      key={o.id}
                      onClick={() => onNavigate(`/orders/${o.id}`)}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 cursor-pointer hover:border-blue-300"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-sm text-slate-900">{o.order_number}</span>
                        <StatusBadge status={o.order_status} size="sm" />
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="uppercase">{o.card_type} • {o.masked_card_identifier}</span>
                        <span className="font-bold text-emerald-600 text-sm">${o.usd_amount} USD</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                        <span>Total: ৳{o.total_bdt} BDT</span>
                        <span className="text-blue-600 font-bold flex items-center gap-1">
                          Details <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions & Support Panel */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-slate-900">Quick Actions</h3>
              <div className="space-y-2.5">
                <button
                  onClick={() => onNavigate('/load-usd')}
                  className="w-full p-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-700 font-bold text-xs flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <PlusCircle className="w-4 h-4 text-blue-600" />
                    + Submit New USD Order
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onNavigate('/orders')}
                  className="w-full p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    My Order History
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onNavigate('/support-tickets')}
                  className="w-full p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-amber-600" />
                    Support Tickets
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Notification Panel */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                  <Bell className="w-4 h-4 text-blue-600" /> Notifications
                </h3>
                <button
                  onClick={() => onNavigate('/notifications')}
                  className="text-[11px] text-blue-600 font-bold hover:underline"
                >
                  View All
                </button>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {notifications.slice(0, 3).map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <div className="font-bold text-slate-800 truncate">{n.title}</div>
                    <div className="text-[11px] text-slate-500 line-clamp-2">{n.message}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
