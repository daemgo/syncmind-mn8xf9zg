"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Users, UserPlus, TrendingUp } from "lucide-react";
import type { CustomerReport } from "@/types/reports";

interface CustomerReportCardProps {
  data: CustomerReport;
}

const customerChartConfig: ChartConfig = {
  count: {
    label: "客户数",
    color: "var(--color-chart-1)",
  },
};

const industryColors = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-1)",
];

export function CustomerReportCard({ data }: CustomerReportCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const stats = [
    {
      title: "总客户数",
      value: data.totalCustomers.toString(),
      change: "+18",
      trend: "up" as const,
      icon: Users,
      bg: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "本月新增",
      value: data.newCustomers.toString(),
      change: "+12.5%",
      trend: "up" as const,
      icon: UserPlus,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
    },
    {
      title: "活跃客户",
      value: data.activeCustomers.toString(),
      change: "+8.3%",
      trend: "up" as const,
      icon: TrendingUp,
      bg: "bg-violet-50",
      color: "text-violet-600",
    },
    {
      title: "留存率",
      value: `${data.customerRetentionRate}%`,
      change: "+2.1%",
      trend: "up" as const,
      icon: TrendingUp,
      bg: "bg-amber-50",
      color: "text-amber-600",
    },
  ];

  const industryData = data.customersByIndustry.map((item, index) => ({
    ...item,
    fill: industryColors[index],
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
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
                <TrendingUp className="h-3 w-3 text-emerald-600" />
                <span className="text-emerald-600">{stat.change}</span>
                <span className="text-muted-foreground">较上月</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">行业分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={customerChartConfig} className="h-[220px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={industryData}
                  dataKey="count"
                  nameKey="industry"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  strokeWidth={2}
                  stroke="var(--color-background)"
                >
                  {industryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {industryData.map((item) => (
                <div key={item.industry} className="flex items-center gap-2 text-xs">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-muted-foreground">{item.industry}</span>
                  <span className="ml-auto font-medium">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">获客渠道</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={customerChartConfig} className="h-[280px] w-full">
              <BarChart data={data.customersBySource}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="source"
                  className="text-xs"
                  tick={{ fill: "var(--color-muted-foreground)" }}
                />
                <YAxis className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-chart-2)" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="text-base font-medium">高价值客户</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.topCustomers.map((customer) => (
              <div
                key={customer.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card"
              >
                <div>
                  <p className="font-medium">{customer.name}</p>
                  <p className="text-sm text-muted-foreground">{customer.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{formatCurrency(customer.totalValue)}</p>
                  <p className="text-xs text-muted-foreground">{customer.ordersCount} 笔订单</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
