import React from 'react';
import { LogOut, Bell, Search, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSidebar, SidebarToggleIcon } from '../../context/SidebarContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { isOpen, toggleSidebar } = useSidebar();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="h-16 sm:h-20 bg-background border-b border-gray-100 flex items-center justify-between gap-2 px-3 sm:px-6 md:px-8 sticky top-0 z-20 min-w-0">
      <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
        {/* Toggle button shown on mobile always or on desktop when sidebar is closed */}
        {!isOpen && (
          <button
            onClick={toggleSidebar}
            className="p-2 sm:p-2.5 rounded-xl text-slate-700 hover:text-primary bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition-all flex items-center justify-center shrink-0"
            title="Open Sidebar (Ctrl+B)"
            aria-label="Open Sidebar"
          >
            <SidebarToggleIcon isOpen={false} className="w-5 h-5 text-slate-700 hover:text-primary transition-colors" />
          </button>
        )}

        <div className="hidden sm:flex items-center bg-white border border-gray-200 rounded-full px-3.5 py-2 w-full max-w-xs md:max-w-sm shadow-2xs">
          <Search size={16} className="text-gray-400 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Search topics, questions..."
            className="bg-transparent border-none focus:outline-none w-full text-sm placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <button className="p-2 relative text-gray-500 hover:text-primary transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full"></span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-gray-200">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
            <User size={18} />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-main-text">{user?.name || 'Alex'}</p>
            <p className="text-xs text-secondary-text capitalize">{user?.role || 'Student'}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-1.5 text-xs font-semibold"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
