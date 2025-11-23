import React, { useState, useCallback } from 'react';
import { Plus, Sparkles, PlayCircle, PauseCircle, CheckCircle, Loader2, X } from 'lucide-react';
import { MOCK_CAMPAIGNS, MOCK_CLIENTS } from '../constants';
import { AdPlatform, CampaignStatus } from '../types';
import { generateAdCopy } from '../services/geminiService';

const Campaigns: React.FC = () => {
    const [isCreating, setIsCreating] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    
    // Form State
    const [selectedClient, setSelectedClient] = useState('');
    const [campaignName, setCampaignName] = useState('');
    const [platform, setPlatform] = useState<AdPlatform>(AdPlatform.META);
    const [productName, setProductName] = useState('');
    const [audience, setAudience] = useState('');
    const [generatedCopy, setGeneratedCopy] = useState<{headline: string, body: string} | null>(null);

    const handleGenerateAI = useCallback(async () => {
        if (!productName || !audience) return;
        
        setIsGenerating(true);
        const result = await generateAdCopy(productName, audience, platform);
        setGeneratedCopy(result);
        setIsGenerating(false);
    }, [productName, audience, platform]);

    const handleSave = () => {
        // Logic to save campaign would go here
        setIsCreating(false);
        setGeneratedCopy(null);
        setCampaignName('');
        setProductName('');
        setAudience('');
    };

    if (isCreating) {
        return (
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 animate-fade-in">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        Create New Campaign
                        <span className="text-xs font-normal px-2 py-1 bg-purple-100 text-purple-700 rounded-full flex items-center gap-1">
                            <Sparkles size={12} /> AI Powered
                        </span>
                    </h2>
                    <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-slate-600">
                        <X size={24} />
                    </button>
                </div>
                
                <div className="p-6 space-y-6">
                    {/* Step 1: Basics */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Client</label>
                            <select 
                                value={selectedClient}
                                onChange={(e) => setSelectedClient(e.target.value)}
                                className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                            >
                                <option value="">Select Client...</option>
                                {MOCK_CLIENTS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Platform</label>
                            <select 
                                value={platform}
                                onChange={(e) => setPlatform(e.target.value as AdPlatform)}
                                className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                            >
                                {Object.values(AdPlatform).map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Campaign Name</label>
                        <input 
                            type="text" 
                            value={campaignName}
                            onChange={(e) => setCampaignName(e.target.value)}
                            placeholder="e.g. Q3 Sales Push"
                            className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                    </div>

                    {/* Step 2: AI Generator */}
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                            <Sparkles className="text-indigo-600" size={18} />
                            AI Content Generator
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Product / Service</label>
                                <input 
                                    type="text"
                                    value={productName}
                                    onChange={(e) => setProductName(e.target.value)}
                                    placeholder="e.g. Organic Protein Powder"
                                    className="w-full p-2 border border-slate-200 rounded-lg text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Target Audience</label>
                                <input 
                                    type="text"
                                    value={audience}
                                    onChange={(e) => setAudience(e.target.value)}
                                    placeholder="e.g. Fitness enthusiasts aged 25-40"
                                    className="w-full p-2 border border-slate-200 rounded-lg text-sm"
                                />
                            </div>
                        </div>

                        <button 
                            onClick={handleGenerateAI}
                            disabled={isGenerating || !productName || !audience}
                            className={`w-full py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
                                isGenerating || !productName || !audience
                                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                            }`}
                        >
                            {isGenerating ? <Loader2 className="animate-spin" size={16}/> : <Sparkles size={16}/>}
                            {isGenerating ? 'Thinking...' : 'Generate Ad Copy'}
                        </button>

                        {generatedCopy && (
                            <div className="mt-6 space-y-4 animate-fade-in">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Generated Headline</label>
                                    <div className="p-3 bg-white border border-slate-200 rounded-lg text-slate-800 shadow-sm">
                                        {generatedCopy.headline}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Primary Text</label>
                                    <div className="p-3 bg-white border border-slate-200 rounded-lg text-slate-800 shadow-sm text-sm leading-relaxed">
                                        {generatedCopy.body}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                        <button 
                            onClick={() => setIsCreating(false)}
                            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium text-sm transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleSave}
                            className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium text-sm transition-colors"
                        >
                            Create Campaign
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Campaigns</h2>
                    <p className="text-slate-500">Create, manage and optimize your ad campaigns.</p>
                </div>
                <button 
                    onClick={() => setIsCreating(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
                >
                    <Plus size={16} />
                    New Campaign
                </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Campaign Name</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Platform</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Spent / Budget</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {MOCK_CAMPAIGNS.map(campaign => (
                            <tr key={campaign.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <p className="font-medium text-slate-900">{campaign.title}</p>
                                    <p className="text-xs text-slate-500">ID: {campaign.id}</p>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{campaign.clientName}</td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-1">
                                        {campaign.platforms.map(p => (
                                            <span key={p} className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-100">
                                                {p.split(' ')[0]}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                                        campaign.status === CampaignStatus.ACTIVE ? 'bg-green-100 text-green-800' :
                                        campaign.status === CampaignStatus.DRAFT ? 'bg-slate-100 text-slate-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {campaign.status === CampaignStatus.ACTIVE && <PlayCircle size={12} />}
                                        {campaign.status === CampaignStatus.DRAFT && <PauseCircle size={12} />}
                                        {campaign.status === CampaignStatus.COMPLETED && <CheckCircle size={12} />}
                                        {campaign.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-indigo-500 rounded-full" 
                                                style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                                            />
                                        </div>
                                        <span className="text-xs text-slate-500 font-medium">
                                            ${(campaign.spent/1000).toFixed(1)}k / ${(campaign.budget/1000).toFixed(1)}k
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">Manage</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Campaigns;