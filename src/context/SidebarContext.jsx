import React, { createContext, useContext, useState, useEffect } from 'react';

// Custom SVG Icon matching the user's toggle design (rounded box with panel bar)
export const SidebarToggleIcon = ({ isOpen = true, className = "w-5 h-5" }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    {/* Outer rounded rectangle box */}
    <rect x="3" y="3" width="18" height="18" rx="4" />
    {/* Inner sidebar panel indicator */}
    <rect 
      x="5" 
      y="5" 
      width="6" 
      height="14" 
      rx="2" 
      fill="currentColor"
      className={isOpen ? "opacity-85" : "opacity-30"}
    />
  </svg>
);

const SidebarContext = createContext({
  isOpen: true,
  toggleSidebar: () => {},
  setIsOpen: () => {},
});

export const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        return false;
      }
      const saved = localStorage.getItem('edumind_sidebar_open');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('edumind_sidebar_open', JSON.stringify(isOpen));
    } catch (e) {
      // ignore
    }
  }, [isOpen]);

  // Global hotkey: Ctrl+B or Cmd+B toggles sidebar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleSidebar = () => setIsOpen(prev => !prev);

  return (
    <SidebarContext.Provider value={{ isOpen, toggleSidebar, setIsOpen }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebar = () => useContext(SidebarContext);

