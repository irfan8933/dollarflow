import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Headphones, Send, CheckCircle2 } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<Props> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { createTicket } = useData();

  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<'Payment Issue' | 'Order Issue' | 'Card Funding Issue' | 'Refund' | 'Account' | 'Other'>('Order Issue');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) return;

    if (!user) {
      onNavigate('/login');
      return;
    }

    await createTicket(subject, category, message);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <Headphones className="w-10 h-10 text-blue-400 mx-auto" />
          <h1 className="text-3xl font-extrabold text-white">Contact & Support</h1>
          <p className="text-slate-400 text-sm">Have a question or issue with your order? Our support team is here to help.</p>
        </div>

        {submitted ? (
          <div className="p-8 rounded-3xl bg-slate-900 border border-emerald-500/30 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="font-bold text-xl text-white">Support Ticket Submitted!</h3>
            <p className="text-xs text-slate-400">
              Your support ticket has been created. You can track replies and chat with our team in your dashboard.
            </p>
            <button
              onClick={() => onNavigate('/support-tickets')}
              className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs"
            >
              View Support Tickets →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Subject</label>
              <input
                type="text"
                required
                placeholder="e.g. Assistance with bKash verification for order DF-2026-9822"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                <option value="Payment Issue">Payment Issue</option>
                <option value="Order Issue">Order Issue</option>
                <option value="Card Funding Issue">Card Funding Issue</option>
                <option value="Refund">Refund Request</option>
                <option value="Account">Account Security</option>
                <option value="Other">Other Query</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Message</label>
              <textarea
                required
                rows={4}
                placeholder="Describe your issue or query in detail..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Support Ticket</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
