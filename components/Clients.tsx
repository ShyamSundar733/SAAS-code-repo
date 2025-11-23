import React from 'react';
import { MoreHorizontal, Phone, Mail, Plus } from 'lucide-react';
import { MOCK_CLIENTS } from '../constants';

const Clients: React.FC = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Client Management</h2>
                    <p className="text-slate-500">Manage your client roster, budgets, and contact details.</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors">
                    <Plus size={16} />
                    Add Client
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {MOCK_CLIENTS.map(client => (
                    <div key={client.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
                        {/* Card Header */}
                        <div className="p-6 flex items-start justify-between">
                            <div className="flex items-center gap-4">
                                <img src={client.avatarUrl} alt={client.name} className="w-14 h-14 rounded-full object-cover border border-slate-100" />
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">{client.name}</h3>
                                    <p className="text-sm text-slate-500">{client.industry}</p>
                                </div>
                            </div>
                            <button className="text-slate-400 hover:text-slate-600">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>

                        {/* Stats Strip */}
                        <div className="px-6 py-4 bg-slate-50 border-y border-slate-100 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs font-semibold text-slate-400 uppercase">Monthly Budget</p>
                                <p className="text-sm font-bold text-slate-900">${client.monthlyBudget.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-slate-400 uppercase">Active Ads</p>
                                <p className="text-sm font-bold text-slate-900">{client.activeCampaigns}</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="p-4 flex items-center gap-2">
                            <a href={`mailto:${client.contactEmail}`} className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 text-sm font-medium transition-colors">
                                <Mail size={16} />
                                Email
                            </a>
                            <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 text-sm font-medium transition-colors">
                                <Phone size={16} />
                                Call
                            </button>
                        </div>
                    </div>
                ))}

                {/* Add New Placeholder */}
                <button className="group flex flex-col items-center justify-center h-full min-h-[240px] rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-300 transition-all duration-200">
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <Plus size={24} className="text-slate-400 group-hover:text-indigo-600" />
                    </div>
                    <span className="text-slate-500 font-medium group-hover:text-indigo-700">Add New Client</span>
                </button>
            </div>
        </div>
    );
};

export default Clients;