// Report type definitions

export interface SalesReport {
  id: string;
  period: string;
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  conversionRate: number;
  leadsByStage: StageBreakdown[];
  revenueByMonth: MonthlyRevenue[];
  topSalespeople: SalesPerformance[];
  generatedAt: string;
}

export interface CustomerReport {
  id: string;
  period: string;
  totalCustomers: number;
  newCustomers: number;
  activeCustomers: number;
  customersByIndustry: IndustryBreakdown[];
  customersBySource: SourceBreakdown[];
  customerRetentionRate: number;
  averageCustomerLifetime: number;
  topCustomers: CustomerValue[];
  generatedAt: string;
}

export interface PerformanceReport {
  id: string;
  period: string;
  salesperson: string;
  totalRevenue: number;
  leadsHandled: number;
  conversionRate: number;
  averageDealSize: number;
  followupsCompleted: number;
  followupsScheduled: number;
  ranking: number;
  trend: "up" | "down" | "stable";
  generatedAt: string;
}

export interface StageBreakdown {
  stage: string;
  count: number;
  amount: number;
  percentage: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  orders: number;
}

export interface SalesPerformance {
  name: string;
  revenue: number;
  deals: number;
  conversionRate: number;
}

export interface IndustryBreakdown {
  industry: string;
  count: number;
  percentage: number;
}

export interface SourceBreakdown {
  source: string;
  count: number;
  percentage: number;
}

export interface CustomerValue {
  id: string;
  name: string;
  company: string;
  totalValue: number;
  ordersCount: number;
}

export type ReportPeriod = "本月" | "本季度" | "本年" | "自定义";
export type ReportType = "sales" | "customers" | "performance";
