import type { Lead } from "@/types/leads";

// Mock leads data from init-plan.json
export const leadsMock: Lead[] = [
  {
    id: "L001",
    title: "CRM系统采购项目",
    customer: "C001",
    contact: "张明",
    stage: "proposal",
    amount: 150000,
    probability: 60,
    expectedCloseDate: "2026-04-30",
    source: "online",
    owner: "李销售",
    description: "需要为销售团队50人配置CRM系统，预算15万左右，要求支持移动端",
    createdAt: "2026-03-15T10:30:00",
    updatedAt: "2026-03-25T14:20:00"
  },
  {
    id: "L002",
    title: "销售管理系统升级",
    customer: "C003",
    contact: "刘强",
    stage: "qualified",
    amount: 200000,
    probability: 40,
    expectedCloseDate: "2026-05-15",
    source: "event",
    owner: "张销售",
    description: "现有系统老旧，需要全面升级，计划Q2启动",
    createdAt: "2026-03-20T14:00:00",
    updatedAt: "2026-03-26T11:30:00"
  },
  {
    id: "L003",
    title: "教育行业CRM解决方案",
    customer: "C004",
    contact: "陈静",
    stage: "negotiation",
    amount: 80000,
    probability: 75,
    expectedCloseDate: "2026-04-10",
    source: "outbound",
    owner: "王销售",
    description: "在线教育机构，需要管理学员和销售线索",
    createdAt: "2026-03-10T11:00:00",
    updatedAt: "2026-03-26T16:00:00"
  },
  {
    id: "L004",
    title: "零售门店管理系统",
    customer: "C005",
    contact: "赵伟",
    stage: "lost",
    amount: 50000,
    probability: 0,
    expectedCloseDate: "2026-03-20",
    source: "online",
    owner: "李销售",
    description: "连锁零售门店管理，预算紧张",
    lostReason: "预算不足，选择竞品",
    createdAt: "2026-01-15T15:30:00",
    updatedAt: "2026-03-05T09:00:00"
  },
  {
    id: "L005",
    title: "金融行业客户管理平台",
    customer: "C002",
    contact: "王芳",
    stage: "won",
    amount: 300000,
    probability: 100,
    expectedCloseDate: "2026-03-10",
    source: "referral",
    owner: "李销售",
    description: "金融服务集团，高端定制需求",
    createdAt: "2026-02-20T09:00:00",
    updatedAt: "2026-03-10T16:30:00"
  }
];
