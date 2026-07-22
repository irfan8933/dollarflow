import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { TicketCategory, TicketStatus } from '../../types';
import { Headphones, Plus, Send, MessageSquare, Clock, CheckCircle2, Paperclip } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const SupportTicketsPage: React.FC<Props> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { tickets, ticketMessages, createTicket, sendTicketMessage } = useData();

  const myTickets = tickets.filter((t) => t.user_id === user?.id || t.user_email === user?.email);

  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    myTickets.length > 0 ? myTickets[0].id : null
  );

  // New ticket modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<TicketCategory>('Order Issue');
  const [initialMsg, setInitialMsg] = useState('');

  // Reply message input
  const [replyText, setReplyText] = useState('');

  const selectedTicket = myTickets.find((t) => t.id === selectedTicketId);
  const activeMessages = ticketMessages.filter((m) => m.ticket_id === selectedTicketId);

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !initialMsg) return;

    const newTkt = await createTicket(subject, category, initialMsg);
    setSelectedTicketId(newTkt.id);
    setShowCreateModal(false);
    setSubject('');
    setInitialMsg('');
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText || !selectedTicketId) return;

    await sendTicketMessage(selectedTicketId, replyText);
    setReplyText('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
              <Headphones className="w-6 h-6 text-blue-400" /> Support Tickets
            </h1>
            <p className="text-xs text-slate-400">Chat directly with DollarFlow administration for assistance.</p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>+ Create New Ticket</span>
          </button>
        </div>

        {/* Support Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[500px]">
          
          {/* Ticket List Column */}
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 px-2">Your Tickets ({myTickets.length})</h3>

            {myTickets.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">
                No support tickets yet. Click &quot;Create New Ticket&quot; to reach support.
              </div>
            ) : (
              <div className="space-y-2 max-h-[480px] overflow-y-auto">
                {myTickets.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTicketId(t.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all space-y-1.5 ${
                      selectedTicketId === t.id
                        ? 'bg-blue-600/10 border-blue-500/40'
                        : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-slate-400">{t.ticket_number}</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold border border-blue-500/20">
                        {t.status}
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-white truncate">{t.subject}</h4>
                    <p className="text-[10px] text-slate-500">{t.category}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Conversation Thread */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
            {selectedTicket ? (
              <div className="flex flex-col h-full justify-between space-y-4">
                
                {/* Thread Header */}
                <div className="pb-4 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs text-blue-400 font-bold">{selectedTicket.ticket_number}</span>
                    <h3 className="text-lg font-extrabold text-white">{selectedTicket.subject}</h3>
                    <span className="text-xs text-slate-400">Category: {selectedTicket.category}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 text-xs font-bold border border-blue-500/20">
                    Status: {selectedTicket.status}
                  </span>
                </div>

                {/* Messages Chat Stream */}
                <div className="flex-1 space-y-3 overflow-y-auto max-h-[350px] p-2">
                  {activeMessages.map((m) => {
                    const isUserMsg = m.sender_id === user?.id || m.sender_role === 'user';
                    return (
                      <div
                        key={m.id}
                        className={`flex flex-col ${isUserMsg ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-md p-3.5 rounded-2xl text-xs space-y-1 ${
                            isUserMsg
                              ? 'bg-blue-600 text-white rounded-tr-none'
                              : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                          }`}
                        >
                          <div className="font-bold text-[10px] opacity-80">{m.sender_name}</div>
                          <p className="leading-relaxed">{m.message}</p>
                          <div className="text-[9px] opacity-60 text-right pt-1">
                            {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Reply Form */}
                <form onSubmit={handleSendReply} className="pt-3 border-t border-slate-800 flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Type your message reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 text-white text-xs focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>

              </div>
            ) : (
              <div className="py-20 text-center text-slate-500 space-y-2">
                <MessageSquare className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-xs font-semibold text-slate-400">Select a support ticket on the left to view the conversation thread.</p>
              </div>
            )}
          </div>

        </div>

        {/* Create Ticket Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4">
              <h3 className="font-bold text-lg text-white">Create New Support Ticket</h3>
              
              <form onSubmit={handleCreateTicket} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Question regarding bKash transaction"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none focus:border-blue-500"
                  >
                    <option value="Order Issue">Order Issue</option>
                    <option value="Payment Issue">Payment Issue</option>
                    <option value="Card Funding Issue">Card Funding Issue</option>
                    <option value="Refund">Refund</option>
                    <option value="Account">Account</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Message</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe your issue..."
                    value={initialMsg}
                    onChange={(e) => setInitialMsg(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
                  >
                    Create Ticket
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
