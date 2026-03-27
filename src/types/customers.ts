// Customer type definitions
// Based on init-plan.json customers module

export interface Customer {
  id: string;
  name: string;
  company: string;
  contact: string;
  phone: string;
  email?: string;
  industry?: CustomerIndustry;
  source?: CustomerSource;
  status: CustomerStatus;
  level?: CustomerLevel;
  address?: string;
  owner: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type CustomerStatus = "potential" | "following" | "closed" | "lost";

export type CustomerIndustry = "internet" | "finance" | "manufacturing" | "retail" | "education" | "healthcare" | "other";

export type CustomerSource = "online" | "offline" | "referral" | "outbound" | "other";

export type CustomerLevel = "A" | "B" | "C" | "D";
