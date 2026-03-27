// Data dictionary from spec globalRules
// Contains all enum options and their metadata (label, value, color)

export const dictionaries = {
  // Customer status (from statusFlows)
  customers_status: [
    { label: "潜在", value: "potential", color: "gray" },
    { label: "跟进中", value: "following", color: "blue" },
    { label: "已成交", value: "closed", color: "green" },
    { label: "已流失", value: "lost", color: "red" },
  ],

  // Customer industry
  customers_industry: [
    { label: "互联网", value: "internet" },
    { label: "金融", value: "finance" },
    { label: "制造业", value: "manufacturing" },
    { label: "零售", value: "retail" },
    { label: "教育", value: "education" },
    { label: "医疗", value: "healthcare" },
    { label: "其他", value: "other" },
  ],

  // Customer source
  customers_source: [
    { label: "线上推广", value: "online" },
    { label: "线下活动", value: "offline" },
    { label: "客户介绍", value: "referral" },
    { label: "主动开发", value: "outbound" },
    { label: "其他", value: "other" },
  ],

  // Customer level
  customers_level: [
    { label: "A级（高价值）", value: "A", color: "red" },
    { label: "B级（中价值）", value: "B", color: "orange" },
    { label: "C级（普通）", value: "C", color: "blue" },
    { label: "D级（低价值）", value: "D", color: "gray" },
  ],

  // Lead stage (from statusFlows)
  leads_stage: [
    { label: "初步接触", value: "initial", color: "gray" },
    { label: "需求确认", value: "qualified", color: "blue" },
    { label: "方案报价", value: "proposal", color: "yellow" },
    { label: "谈判中", value: "negotiation", color: "orange" },
    { label: "已成交", value: "won", color: "green" },
    { label: "已丢失", value: "lost", color: "red" },
  ],

  // Lead source
  leads_source: [
    { label: "电话咨询", value: "phone" },
    { label: "线上咨询", value: "online" },
    { label: "客户介绍", value: "referral" },
    { label: "市场活动", value: "event" },
    { label: "主动开发", value: "outbound" },
    { label: "其他", value: "other" },
  ],

  // Followup type
  followups_type: [
    { label: "电话", value: "phone", icon: "phone" },
    { label: "拜访", value: "visit", icon: "user" },
    { label: "线上沟通", value: "online", icon: "messageCircle" },
    { label: "邮件", value: "email", icon: "mail" },
    { label: "其他", value: "other", icon: "moreHorizontal" },
  ],

  // Followup status (from statusFlows)
  followups_status: [
    { label: "待跟进", value: "pending", color: "gray" },
    { label: "跟进中", value: "following", color: "blue" },
    { label: "已完成", value: "completed", color: "green" },
    { label: "已取消", value: "cancelled", color: "red" },
  ],
} as const;

// Helper: get options for a dictionary
export function getDictOptions(dictId: string) {
  return dictionaries[dictId as keyof typeof dictionaries] || [];
}

// Helper: get label for a value
export function getDictLabel(dictId: string, value: string): string {
  const options = getDictOptions(dictId);
  return options.find((o) => o.value === value)?.label || value;
}

// Helper: get color for a value
export function getDictColor(dictId: string, value: string): string | undefined {
  const options = getDictOptions(dictId);
  const option = options.find((o) => o.value === value);
  return option && 'color' in option ? option.color : undefined;
}

// Helper: get icon for a value (for followup types)
export function getDictIcon(dictId: string, value: string): string | undefined {
  const options = getDictOptions(dictId);
  const option = options.find((o) => o.value === value);
  return option && 'icon' in option ? option.icon : undefined;
}
