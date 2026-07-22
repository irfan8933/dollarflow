import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Smartphone, Save, CheckCircle2 } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const AdminPaymentSettingsPage: React.FC<Props> = ({ onNavigate }) => {
  const { bkashSetting, updateBkashSetting } = useData();

  const [accNum, setAccNum] = useState(bkashSetting.account_number);
  const [accType, setAccType] = useState(bkashSetting.account_type);
  const [accName, setAccName] = useState(bkashSetting.account_name);
  const [instructions, setInstructions] = useState(bkashSetting.instructions);
  const [isActive, setIsActive] = useState(bkashSetting.is_active);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateBkashSetting({
      account_number: accNum,
      account_type: accType,
      account_name: accName,
      instructions,
      is_active: isActive,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-rose-400" /> Official bKash Gateway Settings
          </h1>
          <p className="text-xs text-slate-400">Configure the active bKash payment account and instructions shown to users.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          
          {saved && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>bKash settings updated successfully!</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Official bKash Send Money Number
            </label>
            <input
              type="text"
              required
              value={accNum}
              onChange={(e) => setAccNum(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-rose-400 text-xl font-mono font-bold focus:outline-none focus:border-rose-500"
            />
            <span className="text-[10px] text-slate-500 mt-1 block">
              Default required bKash personal number: 01616828106
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Account Type
              </label>
              <select
                value={accType}
                onChange={(e) => setAccType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-rose-500 font-semibold"
              >
                <option value="Personal (Send Money)">Personal (Send Money)</option>
                <option value="Merchant (Payment)">Merchant (Payment)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Account Display Name
              </label>
              <input
                type="text"
                required
                value={accName}
                onChange={(e) => setAccName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-rose-500 font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Payment Instructions Text
            </label>
            <textarea
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-rose-500"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <input
              type="checkbox"
              id="isActiveCheck"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-rose-500 focus:ring-0"
            />
            <label htmlFor="isActiveCheck" className="text-xs font-semibold text-slate-300 cursor-pointer">
              Enable bKash payment option for card funding checkout
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Save bKash Configuration
          </button>
        </form>

      </div>
    </div>
  );
};
