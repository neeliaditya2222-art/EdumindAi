import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useSidebar } from '../../context/SidebarContext';

const Layout = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const { isOpen } = useSidebar();

  if (isLandingPage) {
    return (
      <div className="min-h-screen bg-background">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden transition-all duration-300">
        <Navbar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-5 md:p-8">
          <div className={`${isOpen ? 'max-w-7xl' : 'max-w-[1600px]'} mx-auto transition-all duration-300`}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
