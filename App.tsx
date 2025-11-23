import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Clients from './components/Clients';
import Campaigns from './components/Campaigns';
import Analytics from './components/Analytics';
import { Bell, Search } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'clients': return <Clients />;
      case 'campaigns': return <Campaigns />;
      case 'analytics': return <Analytics />;
      case 'settings': 
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-fade-in">
            <div className="bg-slate-100 p-6 rounded-full mb-4">
              <Bell size={48} className="text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Settings & Billing</h2>
            <p className="text-slate-500 mt-2 max-w-md">
              Manage your subscription plan, team members, and integration API keys here. 
              (Placeholder for Settings module)
            </p>
          </div>
        );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans text-slate-900">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-10">
          <div className="flex items-center bg-slate-50 rounded-lg px-3 py-2 w-96 border border-transparent focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50/50 transition-all">
            <Search size={18} className="text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search campaigns, clients, or leads..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder-slate-400 text-slate-700"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <span className="text-sm font-medium text-slate-600">AgencyOS Pro Plan</span>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;