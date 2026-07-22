import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  LayoutDashboard,
  PlusCircle,
  CreditCard,
  User,
  Sliders,
} from 'lucide-react';

interface MobileBottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentPath, onNavigate }) => {
  const { user, isAdmin } = useAuth();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-slate-200 px-2 py-1 shadow-xl">
      <div className="flex items-center justify-around max-w-md mx-auto">
        
        {/* Home */}
        <button
          onClick={() => onNavigate('/')}
          className={`flex flex-col items-center py-1.5 px-3 rounded-xl transition-all ${
            currentPath === '/' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Home</span>
        </button>

        {/* Dashboard */}
        <button
          onClick={() => onNavigate(user ? '/dashboard' : '/login')}
          className={`flex flex-col items-center py-1.5 px-3 rounded-xl transition-all ${
            currentPath === '/dashboard' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Dashboard</span>
        </button>

        {/* Center Primary Action: Load USD */}
        <button
          onClick={() => onNavigate('/load-usd')}
          className="flex flex-col items-center -mt-5"
        >
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200 border-2 border-white transform active:scale-90 transition-transform">
            <PlusCircle className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold text-blue-600 mt-0.5">Load USD</span>
        </button>

        {/* My Orders */}
        <button
          onClick={() => onNavigate(user ? '/orders' : '/login')}
          className={`flex flex-col items-center py-1.5 px-3 rounded-xl transition-all ${
            currentPath === '/orders' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <CreditCard className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Orders</span>
        </button>

        {/* Admin or Profile */}
        {isAdmin ? (
          <button
            onClick={() => onNavigate('/admin')}
            className={`flex flex-col items-center py-1.5 px-3 rounded-xl transition-all ${
              currentPath.startsWith('/admin') ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sliders className="w-5 h-5 mb-0.5 text-blue-600" />
            <span className="text-[10px] text-blue-600 font-semibold">Admin</span>
          </button>
        ) : (
          <button
            onClick={() => onNavigate(user ? '/profile' : '/login')}
            className={`flex flex-col items-center py-1.5 px-3 rounded-xl transition-all ${
              currentPath === '/profile' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">Profile</span>
          </button>
        )}
      </div>
    </div>
  );
};
