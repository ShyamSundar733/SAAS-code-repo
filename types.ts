export enum CampaignStatus {
    DRAFT = 'Draft',
    ACTIVE = 'Active',
    PAUSED = 'Paused',
    COMPLETED = 'Completed'
}

export enum AdPlatform {
    META = 'Meta Ads',
    GOOGLE = 'Google Ads',
    LINKEDIN = 'LinkedIn',
    TIKTOK = 'TikTok',
    BLINKIT = 'Blinkit Ads',
    ZEPTO = 'Zepto Ads'
}

export interface Client {
    id: string;
    name: string;
    industry: string;
    contactEmail: string;
    monthlyBudget: number;
    activeCampaigns: number;
    avatarUrl: string;
}

export interface Campaign {
    id: string;
    title: string;
    clientId: string;
    clientName: string;
    platforms: AdPlatform[];
    status: CampaignStatus;
    budget: number;
    spent: number;
    startDate: string;
    generatedCopy?: {
        headline: string;
        body: string;
    };
}

export interface MetricData {
    name: string;
    value: number;
    change?: number; // percentage
    isPositive?: boolean;
}

export interface ChartDataPoint {
    name: string;
    value: number;
    value2?: number;
}