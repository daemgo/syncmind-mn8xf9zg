import type { Followup } from "@/types/followup";

// Mock followups data from init-plan.json
export const followupsMock: Followup[] = [
  {
    id: "F001",
    customer: "C001",
    lead: "L001",
    type: "visit",
    date: "2026-03-25",
    content: "现场演示产品功能，客户对移动端功能非常满意，讨论了实施计划和时间节点",
    attendees: "李销售、张明（客户IT经理）",
    nextFollowup: "2026-04-01",
    status: "completed",
    owner: "李销售",
    createdAt: "2026-03-25T18:00:00",
    updatedAt: "2026-03-25T18:00:00"
  },
  {
    id: "F002",
    customer: "C003",
    lead: "L002",
    type: "phone",
    date: "2026-03-26",
    content: "电话沟通客户需求，确认了系统升级的核心诉求：移动端支持、数据分析功能、权限管理",
    attendees: "张销售",
    nextFollowup: "2026-03-30",
    status: "following",
    owner: "张销售",
    createdAt: "2026-03-26T10:00:00",
    updatedAt: "2026-03-26T10:00:00"
  },
  {
    id: "F003",
    customer: "C004",
    lead: "L003",
    type: "online",
    date: "2026-03-26",
    content: "视频会议演示产品，客户对价格有疑虑，正在申请内部审批",
    attendees: "王销售、陈静（客户采购负责人）",
    nextFollowup: "2026-03-28",
    status: "following",
    owner: "王销售",
    createdAt: "2026-03-26T14:30:00",
    updatedAt: "2026-03-26T14:30:00"
  },
  {
    id: "F004",
    customer: "C001",
    lead: "L001",
    type: "email",
    date: "2026-03-22",
    content: "发送产品详细方案和报价单",
    attendees: "李销售",
    nextFollowup: "2026-03-25",
    status: "completed",
    owner: "李销售",
    createdAt: "2026-03-22T16:00:00",
    updatedAt: "2026-03-22T16:00:00"
  },
  {
    id: "F005",
    customer: "C002",
    lead: "L005",
    type: "visit",
    date: "2026-03-08",
    content: "签署合同，确认实施计划",
    attendees: "李销售、王芳（客户总监）",
    nextFollowup: "2026-03-15",
    status: "completed",
    owner: "李销售",
    createdAt: "2026-03-08T17:00:00",
    updatedAt: "2026-03-08T17:00:00"
  }
];
