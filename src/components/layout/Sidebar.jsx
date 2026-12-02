import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, Route, MessageSquare, User as UserIcon, FileText, Award, Code2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSidebar, SidebarToggleIcon } from '../../context/SidebarContext';

const Sidebar = () => {
  const { user } = useAuth();
  const { isOpen, toggleSidebar, setIsOpen } = useSidebar();

  const studentNavItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Learning Path', path: '/learning-path', icon: Route },
    { name: 'Coding Practice', path: '/coding-practice', icon: Code2 },
    { name: 'Exam Portal', path: '/exams', icon: FileText },
    { name: 'Academic Record', path: '/academic-record', icon: Award },
    { name: 'AI Tutor', path: '/ai-tutor', icon: MessageSquare },
  ];

  const handleNavClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px] z-40 md:hidden"
        />
      )}

      <aside
        className={`bg-card border-r border-gray-100 flex flex-col h-full transition-all duration-300 ease-in-out shrink-0 select-none z-50 ${
          isOpen
            ? 'fixed inset-y-0 left-0 w-64 opacity-100 shadow-2xl md:shadow-none md:static'
            : 'fixed inset-y-0 left-0 w-0 -translate-x-full overflow-hidden border-none opacity-0 pointer-events-none md:static'
        }`}
      >
        {/* Sidebar Header with EduMind AI and Toggle Close Button */}
        <div className="p-5 flex items-center justify-between border-b border-gray-100/80">
          <div className="flex items-center gap-2 text-primary font-bold text-xl truncate select-none">
            <BrainCircuit size={26} className="text-primary shrink-0" />
            <span className="truncate">EduMind AI</span>
          </div>
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0 border border-transparent hover:border-slate-200"
            title="Collapse Sidebar (Ctrl+B)"
            aria-label="Collapse Sidebar"
          >
            <SidebarToggleIcon isOpen={isOpen} className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          {studentNavItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200 ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-secondary-text hover:bg-gray-50 hover:text-main-text'
                }`
              }
            >
              <item.icon size={20} className="shrink-0" />
              <span className="truncate">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Student Profile Card */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-xl overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
              <UserIcon size={18} />
            </div>
            <div className="truncate">
              <p className="text-sm font-semibold text-main-text truncate">{user?.name || 'Alex'}</p>
              <span className="inline-block text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">
                Student
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
