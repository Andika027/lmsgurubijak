import React from 'react';
import { LayoutDashboard, BookOpen, Award, User as UserIcon, LogOut, Settings, PlusCircle } from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  activeTab: string;
  onNavigate: (tab: string) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, activeTab, onNavigate, onLogout }) => {
  const teacherNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'Semua Kursus', icon: BookOpen },
    { id: 'profile', label: 'Profil Saya', icon: UserIcon },
  ];

  const adminNavItems = [
    { id: 'admin_dashboard', label: 'Kelola Kursus', icon: LayoutDashboard },
    { id: 'admin_users', label: 'Data Guru', icon: UserIcon },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  const navItems = user.role === 'admin' ? adminNavItems : teacherNavItems;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex z-20">
        <div className="p-6 flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${user.role === 'admin' ? 'bg-slate-800' : 'bg-indigo-600'}`}>
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <div>
            <span className="font-bold text-xl text-slate-800 tracking-tight block leading-none">GuruBijak</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
              {user.role === 'admin' ? 'Admin Panel' : 'Learning'}
            </span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id 
                  ? user.role === 'admin' ? 'bg-slate-100 text-slate-900' : 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="mb-4 px-4 flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600">
              <UserIcon size={16} />
            </div>
            <div className="overflow-hidden">
              <div className="text-sm font-medium text-slate-900 truncate">{user.name}</div>
              <div className="text-xs text-slate-500 truncate">{user.email}</div>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 md:hidden flex items-center px-4 justify-between">
           <span className="font-bold text-lg text-slate-800">GuruBijak {user.role === 'admin' && '(Admin)'}</span>
           <button onClick={onLogout} className="text-slate-500"><LogOut size={20} /></button>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;