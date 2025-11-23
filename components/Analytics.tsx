import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { LEAD_DATA, PLATFORM_DATA } from '../constants';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

const Analytics: React.FC = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Analytics & Reports</h2>
                    <p className="text-slate-500">Deep dive into campaign performance across all platforms.</p>
                </div>
                <div className="flex gap-2">
                    <select className="bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>Last Quarter</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Leads by Day */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-900 mb-6">Daily Conversions</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={LEAD_DATA}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                <Tooltip 
                                    cursor={{fill: '#f8fafc'}}
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                />
                                <Bar dataKey="value" name="Leads" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="value2" name="Clicks" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Platform Split */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-900 mb-6">Spend by Platform</h3>
                    <div className="h-80 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={PLATFORM_DATA}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {PLATFORM_DATA.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-6 mt-4">
                        {PLATFORM_DATA.map((entry, index) => (
                            <div key={entry.name} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                                <span className="text-sm text-slate-600">{entry.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

             {/* Detailed Table */}
             <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-900">Performance Breakdown</h3>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Source</th>
                            <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Spend</th>
                            <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Impr.</th>
                            <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Clicks</th>
                            <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase text-right">CTR</th>
                            <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase text-right">ROAS</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50">
                            <td className="px-6 py-4 font-medium text-slate-900">Meta Ads</td>
                            <td className="px-6 py-4 text-right text-slate-600">$4,250</td>
                            <td className="px-6 py-4 text-right text-slate-600">85,000</td>
                            <td className="px-6 py-4 text-right text-slate-600">1,250</td>
                            <td className="px-6 py-4 text-right text-slate-600">1.47%</td>
                            <td className="px-6 py-4 text-right text-green-600 font-medium">4.2x</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                            <td className="px-6 py-4 font-medium text-slate-900">Google Search</td>
                            <td className="px-6 py-4 text-right text-slate-600">$2,800</td>
                            <td className="px-6 py-4 text-right text-slate-600">12,000</td>
                            <td className="px-6 py-4 text-right text-slate-600">840</td>
                            <td className="px-6 py-4 text-right text-slate-600">7.00%</td>
                            <td className="px-6 py-4 text-right text-green-600 font-medium">3.8x</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                            <td className="px-6 py-4 font-medium text-slate-900">Blinkit Ads</td>
                            <td className="px-6 py-4 text-right text-slate-600">$850</td>
                            <td className="px-6 py-4 text-right text-slate-600">45,000</td>
                            <td className="px-6 py-4 text-right text-slate-600">920</td>
                            <td className="px-6 py-4 text-right text-slate-600">2.04%</td>
                            <td className="px-6 py-4 text-right text-green-600 font-medium">5.1x</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Analytics;