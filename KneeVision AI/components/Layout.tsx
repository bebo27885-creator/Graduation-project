import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  Settings, 
  Bell, 
  LogOut,
  Menu
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800';
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 flex-shrink-0 hidden md:flex flex-col text-slate-300">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <Activity className="h-6 w-6 text-blue-500" />
            <span>MedAI</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link to="/upload" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive('/upload')}`}>
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link to="/patients" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive('/patients')}`}>
            <Users size={20} />
            <span className="font-medium">Patients</span>
          </Link>
          <Link to="/analysis" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive('/analysis')}`}>
            <Activity size={20} />
            <span className="font-medium">Analysis</span>
          </Link>
          <Link to="/settings" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive('/settings')}`}>
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
            <LogOut size={20} />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shadow-sm z-10">
          <div className="md:hidden flex items-center gap-2 text-slate-900 font-bold">
             <Menu className="h-6 w-6 text-slate-500" />
             <span>MedAI</span>
          </div>
          
          <div className="hidden md:block text-slate-500 text-sm">
            Medical Imaging Intelligence Platform v2.4.0
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
              DR
            </div>
          </div>
        </header>

        {/* Page Content Scrollable Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;