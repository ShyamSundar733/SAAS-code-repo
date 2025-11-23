import React from 'react';
import { LayoutDashboard, Users, Megaphone, PieChart, Settings, LogOut, Zap } from 'lucide-react';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'clients', label: 'Clients', icon: Users },
        { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
        { id: 'analytics', label: 'Analytics', icon: PieChart },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="h-screen w-64 bg-slate-900 text-white flex flex-col fixed left-0 top-0 z-10 transition-all duration-300">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3 border-b border-slate-800">
                <div className="bg-indigo-600 p-2 rounded-lg">
                    <Zap size={20} className="text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight">AgencyOS</span>
            </div>

            {/* Menu */}
            <nav className="flex-1 py-6 px-3 space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 group ${
                                isActive 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <Icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'} />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* User Profile / Footer */}
            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 cursor-pointer">
                    <img 
                        src="https://picsum.photos/id/64/100/100" 
                        alt="User" 
                        className="w-10 h-10 rounded-full object-cover border-2 border-slate-600"
                    />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">Alex Morgan</p>
                        <p className="text-xs text-slate-400 truncate">Agency Owner</p>
                    </div>
                    <LogOut size={16} className="text-slate-500 hover:text-white" />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;