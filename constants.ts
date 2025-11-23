import { AdPlatform, Campaign, CampaignStatus, Client, MetricData, ChartDataPoint } from "./types";

export const MOCK_CLIENTS: Client[] = [
    {
        id: 'c1',
        name: 'Urban Bites',
        industry: 'Food & Beverage',
        contactEmail: 'marketing@urbanbites.com',
        monthlyBudget: 50000,
        activeCampaigns: 2,
        avatarUrl: 'https://picsum.photos/id/292/200/200'
    },
    {
        id: 'c2',
        name: 'TechFlow Solutions',
        industry: 'SaaS',
        contactEmail: 'growth@techflow.io',
        monthlyBudget: 120000,
        activeCampaigns: 4,
        avatarUrl: 'https://picsum.photos/id/119/200/200'
    },
    {
        id: 'c3',
        name: 'Luxe Apparel',
        industry: 'E-commerce',
        contactEmail: 'sarah@luxeapparel.co',
        monthlyBudget: 85000,
        activeCampaigns: 3,
        avatarUrl: 'https://picsum.photos/id/338/200/200'
    },
    {
        id: 'c4',
        name: 'GreenEarth NGO',
        industry: 'Non-Profit',
        contactEmail: 'donate@greenearth.org',
        monthlyBudget: 20000,
        activeCampaigns: 1,
        avatarUrl: 'https://picsum.photos/id/582/200/200'
    }
];

export const MOCK_CAMPAIGNS: Campaign[] = [
    {
        id: 'camp1',
        title: 'Summer Menu Launch',
        clientId: 'c1',
        clientName: 'Urban Bites',
        platforms: [AdPlatform.META, AdPlatform.BLINKIT],
        status: CampaignStatus.ACTIVE,
        budget: 25000,
        spent: 12500,
        startDate: '2023-06-01'
    },
    {
        id: 'camp2',
        title: 'Q3 Lead Gen',
        clientId: 'c2',
        clientName: 'TechFlow Solutions',
        platforms: [AdPlatform.LINKEDIN, AdPlatform.GOOGLE],
        status: CampaignStatus.ACTIVE,
        budget: 60000,
        spent: 45000,
        startDate: '2023-07-15'
    },
    {
        id: 'camp3',
        title: 'Black Friday Early Access',
        clientId: 'c3',
        clientName: 'Luxe Apparel',
        platforms: [AdPlatform.META, AdPlatform.TIKTOK],
        status: CampaignStatus.DRAFT,
        budget: 40000,
        spent: 0,
        startDate: '2023-11-01'
    }
];

export const KPI_DATA: MetricData[] = [
    { name: 'Total Revenue', value: 1250000, change: 12.5, isPositive: true },
    { name: 'Active Clients', value: 24, change: 4.2, isPositive: true },
    { name: 'Total Ad Spend', value: 850000, change: 8.1, isPositive: false },
    { name: 'Avg. ROAS', value: 3.8, change: 2.4, isPositive: true },
];

export const LEAD_DATA: ChartDataPoint[] = [
    { name: 'Mon', value: 120, value2: 80 },
    { name: 'Tue', value: 132, value2: 95 },
    { name: 'Wed', value: 101, value2: 110 },
    { name: 'Thu', value: 134, value2: 105 },
    { name: 'Fri', value: 190, value2: 140 },
    { name: 'Sat', value: 230, value2: 180 },
    { name: 'Sun', value: 210, value2: 170 },
];

export const PLATFORM_DATA: ChartDataPoint[] = [
    { name: 'Meta', value: 45 },
    { name: 'Google', value: 30 },
    { name: 'LinkedIn', value: 15 },
    { name: 'Other', value: 10 },
];