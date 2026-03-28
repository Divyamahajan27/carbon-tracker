import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, LayoutDashboard, PlusCircle, Trophy, LogOut } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/log', name: 'Log Habit', icon: PlusCircle },
    { path: '/leaderboard', name: 'Leaderboard', icon: Trophy },
  ];

  return (
    <nav className="glass-card sticky top-0 z-50 rounded-none border-t-0 border-x-0 border-white/5 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary-500/10 p-2 rounded-xl group-hover:bg-primary-500/20 transition-colors">
            <Leaf className="w-6 h-6 text-primary-500" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
            EcoTracker
          </span>
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-4 flex-1 justify-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-white/10 text-primary-400 font-medium' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden md:block">{item.name}</span>
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">{user.name}</p>
            <p className="text-xs text-slate-400">{user.college}</p>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
