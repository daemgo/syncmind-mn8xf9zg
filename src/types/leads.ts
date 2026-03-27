// Lead type definitions
// Based on init-plan.json leads module

export interface Lead {
  id: string;
  title: string;
  customer: string;
  contact: string;
  stage: LeadStage;
  amount?: number;
  probability?: number;
  expectedCloseDate?: string;
  source?: LeadSource;
  owner: string;
  description?: string;
  lostReason?: string;
  createdAt: string;
  updatedAt: string;
}

export type LeadStage =
  | "initial"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";

export type LeadSource =
  | "phone"
  | "online"
  | "referral"
  | "event"
  | "outbound"
  | "other";

// Stage labels mapping
export const leadStageLabels: Record<LeadStage, string> = {
  initial: "初步接触",
  qualified: "需求确认",
  proposal: "方案报价",
  negotiation: "谈判中",
  won: "已成交",
  lost: "已丢失",
};

// Source labels mapping
export const leadSourceLabels: Record<LeadSource, string> = {
  phone: "电话咨询",
  online: "线上咨询",
  referral: "客户介绍",
  event: "市场活动",
  outbound: "主动开发",
  other: "其他",
};
