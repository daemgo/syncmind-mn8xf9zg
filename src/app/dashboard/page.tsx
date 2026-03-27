"use client";

import { ArrowUp, ArrowDown, Users, Target, UserPlus, Clock, Phone, MessageCircle, Mail, User as UserIcon, MoreHorizontal } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { customersMock } from "@/mock/customers";
import { leadsMock } from "@/mock/leads";
import { followupsMock } from "@/mock/followups";

// Calculate stats from mock data
const totalCustomers = customersMock.length;
const activeLeads = leadsMock.filter(l => !["won", "lost"].includes(l.stage)).length;
const pendingFollowups = followupsMock.filter(f => f.status === "pending" || f.status === "following").length;
const conversionRate = ((leadsMock.filter(l => l.stage === "won").length / leadsMock.length) * 100).toFixed(1);

// Stats cards data
const statsData = [
  {
    title: "总客户数",
    value: totalCustomers,
    icon: Users,
    bg: "bg-emerald-50",
    color: "text-emerald-600",
    trend: "up",
    change: "12.5"
  },
  {
    title: "活跃线索",
    value: activeLeads,
    icon: Target,
    bg: "bg-blue-50",
    color: "text-blue-600",
    trend: "up",
    change: "8.3"
  },
  {
    title: "待跟进任务",
    value: pendingFollowups,
    icon: Clock,
    bg: "bg-violet-50",
    color: "text-violet-600",
    trend: "down",
    change: "5.2"
  },
  {
    title: "成交转化率",
    value: `${conversionRate}%`,
    icon: UserPlus,
    bg: "bg-amber-50",
    color: "text-amber-600",
    trend: "up",
    change: "3.1"
  }
];

// Sales funnel data (leads by stage)
const salesFunnelData = [
  { stage: "初步接触", count: leadsMock.filter(l => l.stage === "initial").length, fill: "var(--color-chart-1)" },
  { stage: "需求确认", count: leadsMock.filter(l => l.stage === "qualified").length, fill: "var(--color-chart-2)" },
  { stage: "方案报价", count: leadsMock.filter(l => l.stage === "proposal").length, fill: "var(--color-chart-3)" },
  { stage: "谈判中", count: leadsMock.filter(l => l.stage === "negotiation").length, fill: "var(--color-chart-4)" },
  { stage: "已成交", count: leadsMock.filter(l => l.stage === "won").length, fill: "var(--color-chart-5)" }
];

const funnelChartConfig = {
  count: { label: "线索数", color: "hsl(var(--chart-1))" }
};

// Customer industry distribution
const industryData = [
  { name: "互联网", value: customersMock.filter(c => c.industry === "internet").length, fill: "var(--color-chart-1)" },
  { name: "金融", value: customersMock.filter(c => c.industry === "finance").length, fill: "var(--color-chart-2)" },
  { name: "制造业", value: customersMock.filter(c => c.industry === "manufacturing").length, fill: "var(--color-chart-3)" },
  { name: "教育", value: customersMock.filter(c => c.industry === "education").length, fill: "var(--color-chart-4)" },
  { name: "零售", value: customersMock.filter(c => c.industry === "retail").length, fill: "var(--color-chart-5)" }
];

const industryChartConfig = {
  value: { label: "客户数", color: "hsl(var(--chart-1))" }
};

// Customer growth trend (mock data for last 7 weeks)
const growthTrendData = [
  { week: "第1周", customers: 2 },
  { week: "第2周", customers: 3 },
  { week: "第3周", customers: 3 },
  { week: "第4周", customers: 4 },
  { week: "第5周", customers: 4 },
  { week: "第6周", customers: 5 },
  { week: "第7周", customers: 5 }
];

const growthChartConfig = {
  customers: { label: "客户数", color: "var(--color-chart-1)" }
};

// Followup type distribution
const followupTypeData = [
  { name: "电话", value: followupsMock.filter(f => f.type === "phone").length, fill: "var(--color-chart-1)" },
  { name: "拜访", value: followupsMock.filter(f => f.type === "visit").length, fill: "var(--color-chart-2)" },
  { name: "线上沟通", value: followupsMock.filter(f => f.type === "online").length, fill: "var(--color-chart-3)" },
  { name: "邮件", value: followupsMock.filter(f => f.type === "email").length, fill: "var(--color-chart-4)" }
];

const followupTypeChartConfig = {
  value: { label: "跟进数", color: "hsl(var(--chart-1))" }
};

// Expected amount by stage
const amountByStageData = [
  { stage: "需求确认", amount: leadsMock.filter(l => l.stage === "qualified").reduce((sum, l) => sum + (l.amount || 0), 0) / 10000 },
  { stage: "方案报价", amount: leadsMock.filter(l => l.stage === "proposal").reduce((sum, l) => sum + (l.amount || 0), 0) / 10000 },
  { stage: "谈判中", amount: leadsMock.filter(l => l.stage === "negotiation").reduce((sum, l) => sum + (l.amount || 0), 0) / 10000 },
  { stage: "已成交", amount: leadsMock.filter(l => l.stage === "won").reduce((sum, l) => sum + (l.amount || 0), 0) / 10000 }
];

const amountChartConfig = {
  amount: { label: "金额(万元)", color: "var(--color-chart-1)" }
};

// Get followup icon
function getFollowupIcon(type: string) {
  switch (type) {
    case "电话":
      return Phone;
    case "拜访":
      return UserIcon;
    case "线上沟通":
      return MessageCircle;
    case "邮件":
      return Mail;
    default:
      return MessageCircle;
  }
}

// Status badge variant
function getStatusVariant(status: string) {
  switch (status) {
    case "已完成":
    case "已成交":
      return "default";
    case "跟进中":
    case "谈判中":
    case "方案报价":
      return "secondary";
    case "待跟进":
    case "潜在":
    case "初步接触":
      return "outline";
    case "已流失":
    case "已丢失":
    case "已取消":
      return "destructive";
    default:
      return "outline";
  }
}

// Recent followups (latest 5)
const recentFollowups = [...followupsMock]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 5);

// High value leads (top 5 by amount)
const highValueLeads = [...leadsMock]
  .filter(l => l.stage !== "lost")
  .sort((a, b) => (b.amount || 0) - (a.amount || 0))
  .slice(0, 5);

// Get customer name by id
function getCustomerName(id: string): string {
  const customer = customersMock.find(c => c.id === id);
  return customer?.company || id;
}

// Format currency
function formatCurrency(amount: number): string {
  return `¥${amount.toLocaleString()}`;
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-semibold tracking-tight">数据仪表盘</h1>
          <p className="text-sm text-muted-foreground">销售业务数据总览与趋势分析</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat) => (
            <Card key={stat.title} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <div className={`${stat.bg} ${stat.color} rounded-lg p-2`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  {stat.trend === "up" ? (
                    <ArrowUp className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <ArrowDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className={stat.trend === "up" ? "text-emerald-600" : "text-red-500"}>
                    {stat.change}%
                  </span>
                  <span className="text-muted-foreground">较上月</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row 1: Sales Funnel & Industry Distribution */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Sales Funnel Bar Chart */}
          <Card className="hover:shadow-md transition-shadow lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">销售漏斗</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={funnelChartConfig} className="h-[280px] w-full">
                <BarChart data={salesFunnelData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="stage" className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                  <YAxis className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {salesFunnelData.map((entry) => (
                      <Cell key={entry.stage} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Industry Distribution Pie Chart */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">客户行业分布</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={industryChartConfig} className="h-[220px] w-full">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Pie data={industryData} dataKey="value" nameKey="name"
                       cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                       strokeWidth={2} stroke="var(--color-background)">
                    {industryData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {industryData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="ml-auto font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2: Growth Trend & Followup Types */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Customer Growth Trend */}
          <Card className="hover:shadow-md transition-shadow lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">客户增长趋势</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={growthChartConfig} className="h-[280px] w-full">
                <LineChart data={growthTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="week" className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                  <YAxis className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="customers" stroke="var(--color-chart-1)" strokeWidth={2}
                        dot={{ r: 4, fill: "var(--color-chart-1)" }} activeDot={{ r: 6 }} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Followup Type Distribution */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">跟进方式分布</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={followupTypeChartConfig} className="h-[220px] w-full">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Pie data={followupTypeData} dataKey="value" nameKey="name"
                       cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                       strokeWidth={2} stroke="var(--color-background)">
                    {followupTypeData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {followupTypeData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="ml-auto font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 3: Amount by Stage */}
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow lg:col-span-3">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">预计金额统计（按阶段）</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={amountChartConfig} className="h-[220px] w-full">
                <BarChart data={amountByStageData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="stage" className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                  <YAxis className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="amount" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Data Tables Row */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Recent Followups */}
          <Card className="hover:shadow-md transition-shadow lg:col-span-2">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-medium">
                最近跟进记录
                <span className="ml-2 text-sm font-normal text-muted-foreground">共 {recentFollowups.length} 条</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>日期</TableHead>
                    <TableHead>客户</TableHead>
                    <TableHead>方式</TableHead>
                    <TableHead>内容</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="w-[50px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentFollowups.map((followup) => {
                    const FollowupIcon = getFollowupIcon(followup.type);
                    return (
                      <TableRow key={followup.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell className="font-mono text-sm">{followup.date}</TableCell>
                        <TableCell className="font-medium">{getCustomerName(followup.customer)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            <FollowupIcon className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-sm">{followup.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate text-sm">{followup.content}</TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(followup.status)}>{followup.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>查看详情</DropdownMenuItem>
                              <DropdownMenuItem>编辑</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* High Value Leads */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-medium">
                高价值线索
                <span className="ml-2 text-sm font-normal text-muted-foreground">TOP 5</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>标题</TableHead>
                    <TableHead className="text-right">金额</TableHead>
                    <TableHead className="w-[50px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {highValueLeads.map((lead) => (
                    <TableRow key={lead.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell>
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium truncate max-w-[140px]">{lead.title}</p>
                          <p className="text-xs text-muted-foreground">{getCustomerName(lead.customer)}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium text-sm">
                        {formatCurrency(lead.amount || 0)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>查看详情</DropdownMenuItem>
                            <DropdownMenuItem>编辑</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
