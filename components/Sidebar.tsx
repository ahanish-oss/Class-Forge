
import React from 'react';
import { LayoutDashboard, Users, Lightbulb, BarChart3, Settings, LogOut, Briefcase } from 'lucide-react';
import { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems: { icon: any; label: NavTab }[] = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Users, label: 'Students' },
    { icon: Lightbulb, label: 'Idea Review' },
    { icon: Briefcase, label: 'Projects' },
    { icon: BarChart3, label: 'Analytics' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-200 fixed left-0 top-0 flex flex-col z-20">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
          <span className="text-xl font-bold tracking-tight text-slate-900">ClassForge</span>
        </div>
        
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => onTabChange(item.label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === item.label 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={18} className={activeTab === item.label ? 'text-indigo-600' : 'text-slate-400'} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-100">
        <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Class Code</p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono font-bold text-slate-700">FORGE-2025</span>
            <button className="text-[10px] text-indigo-600 font-bold hover:underline">COPY</button>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
