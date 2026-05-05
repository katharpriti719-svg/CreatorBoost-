import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  BarChart3, 
  TrendingUp, 
  Video, 
  Lightbulb, 
  MessageSquare, 
  Calendar, 
  Bot, 
  LogOut,
  Zap,
  Menu,
  X,
  User
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function DashboardLayout() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', icon: BarChart3, path: '/dashboard', end: true },
    { name: 'Reel Tracker', icon: BarChart3, path: '/dashboard/reels' },
    { name: 'Trends', icon: TrendingUp, path: '/dashboard/trends' },
    { name: 'Script Writer', icon: Video, path: '/dashboard/script-writer' },
    { name: 'Content Ideas', icon: Lightbulb, path: '/dashboard/content-ideas' },
    { name: 'Captions', icon: MessageSquare, path: '/dashboard/captions' },
    { name: 'Growth Planner', icon: Calendar, path: '/dashboard/growth-planner', pro: true },
    { name: 'CreatorBot', icon: Bot, path: '/dashboard/creator-bot', pro: true },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-brand-dark flex">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:sticky top-0 h-screen w-72 bg-brand-dark border-r border-white/5 z-50 transition-transform duration-300 flex flex-col",
        sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-brand-purple to-brand-orange rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white uppercase">CreatorBoost</span>
          </div>
          <button className="md:hidden text-gray-400" onClick={() => setSidebarOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-grow px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => cn(
                "flex items-center justify-between p-3 rounded-xl transition-all font-medium group",
                isActive 
                  ? "bg-brand-purple text-white shadow-lg shadow-brand-purple/20" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </div>
              {item.pro && profile?.plan !== 'pro' && (
                <span className="px-1.5 py-0.5 bg-brand-orange/20 text-brand-orange text-[9px] font-black uppercase rounded border border-brand-orange/30 group-hover:bg-brand-orange group-hover:text-white group-hover:border-transparent transition-all">PRO</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="p-4 rounded-2xl glass mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-500 to-orange-500 flex items-center justify-center text-white font-bold">
                {profile?.displayName?.[0] || <User className="w-5 h-5" />}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">{profile?.displayName || 'Creator'}</p>
                <p className="text-[10px] text-gray-500 truncate uppercase tracking-widest font-black">
                  {profile?.plan === 'pro' ? '✅ Pro Creator' : 'Free Account'}
                </p>
              </div>
            </div>
            {profile?.plan === 'free' && (
              <button 
                onClick={() => navigate('/#pricing')}
                className="w-full py-2 bg-brand-orange text-white text-xs font-bold rounded-lg hover:bg-orange-600 transition-all uppercase tracking-tighter"
              >
                Upgrade to Pro
              </button>
            )}
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-3 text-gray-500 hover:text-red-400 font-medium transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-h-screen overflow-x-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-brand-dark/80 backdrop-blur-md sticky top-0 z-40">
           <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-brand-purple to-brand-orange rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">CB</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-gray-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <div className="p-4 md:p-8 flex-grow">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
