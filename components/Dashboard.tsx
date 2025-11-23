import React from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign, Users, Activity, Target } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { KPI_DATA, LEAD_DATA, MOCK_CAMPAIGNS } from '../constants';

const Dashboard: React.FC = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
                    <p className="text-slate-500">Welcome back, here's what's happening with your agency.</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Download Report
                </button>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {KPI_DATA.map((kpi, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-slate-500">{kpi.name}</p>
                                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                                    {kpi.name.includes('Revenue') || kpi.name.includes('Spend') ? '$' : ''}
                                    {kpi.value.toLocaleString()}
                                </h3>
                            </div>
                            <div className={`p-2 rounded-lg ${kpi.isPositive ? 'bg-green-50' : 'bg-red-50'}`}>
                                {kpi.name.includes('Revenue') && <DollarSign size={20} className="text-green-600" />}
                                {kpi.name.includes('Clients') && <Users size={20} className="text-blue-600" />}
                                {kpi.name.includes('Spend') && <Activity size={20} className="text-orange-600" />}
                                {kpi.name.includes('ROAS') && <Target size={20} className="text-purple-600" />}
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm">
                            <span className={`flex items-center ${kpi.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                {kpi.isPositive ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
                                {kpi.change}%
                            </span>
                            <span className="text-slate-400 ml-2">vs last month</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-900 mb-6">Lead Generation Trend</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={LEAD_DATA}>
                                <defs>
                                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#1e293b' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activity / Campaigns */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Campaigns</h3>
                    <div className="space-y-4">
                        {MOCK_CAMPAIGNS.map(campaign => (
                            <div key={campaign.id} className="flex items-center p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                                <div className="h-10 w-10 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                                    {campaign.clientName.substring(0,2).toUpperCase()}
                                </div>
                                <div className="ml-3 flex-1 overflow-hidden">
                                    <p className="text-sm font-medium text-slate-900 truncate">{campaign.title}</p>
                                    <p className="text-xs text-slate-500">{campaign.platforms.join(', ')}</p>
                                </div>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                    campaign.status === 'Active' ? 'bg-green-100 text-green-700' :
                                    campaign.status === 'Draft' ? 'bg-slate-100 text-slate-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                    {campaign.status}
                                </span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 text-sm text-indigo-600 font-medium hover:text-indigo-700 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors">
                        View All Campaigns
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;