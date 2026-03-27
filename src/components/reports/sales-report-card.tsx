"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { SalesReport } from "@/types/reports";

interface SalesReportCardProps {
  data: SalesReport;
}

const salesChartConfig: ChartConfig = {
  revenue: {
    label: "收入",
    color: "var(--color-chart-1)",
  },
  orders: {
    label: "订单",
    color: "var(--color-chart-2)",
  },
};

const stageColors = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-1)",
];

export function SalesReportCard({ data }: SalesReportCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const stats = [
    {
      title: "总收入",
      value: formatCurrency(data.totalRevenue),
      change: "+12.5%",
      trend: "up" as const,
      icon: TrendingUp,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
    },
    {
      title: "订单数",
      value: data.totalOrders.toString(),
      change: "+8.3%",
      trend: "up" as const,
      icon: TrendingUp,
      bg: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "平均订单额",
      value: formatCurrency(data.averageOrderValue),
      change: "+3.8%",
      trend: "up" as const,
      icon: TrendingUp,
      bg: "bg-violet-50",
      color: "text-violet-600",
    },
    {
      title: "转化率",
      value: `${data.conversionRate}%`,
      change: "-1.2%",
      trend: "down" as const,
      icon: TrendingDown,
      bg: "bg-amber-50",
      color: "text-amber-600",
    },
  ];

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
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-emerald-600" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={stat.trend === "up" ? "text-emerald-600" : "text-red-500"}>
                  {stat.change}
                </span>
                <span className="text-muted-foreground">较上月</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">收入趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={salesChartConfig} className="h-[280px] w-full">
              <LineChart data={data.revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="month"
                  className="text-xs"
                  tick={{ fill: "var(--color-muted-foreground)" }}
                />
                <YAxis className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-chart-1)"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "var(--color-chart-1)" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">销售漏斗</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={salesChartConfig} className="h-[280px] w-full">
              <BarChart data={data.leadsByStage}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="stage"
                  className="text-xs"
                  tick={{ fill: "var(--color-muted-foreground)" }}
                />
                <YAxis className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-chart-1)" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="text-base font-medium">销售排名</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.topSalespeople.map((person, index) => (
              <div
                key={person.name}
                className="flex items-center justify-between p-4 rounded-lg border bg-card"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                      index === 0
                        ? "bg-amber-100 text-amber-700"
                        : index === 1
                          ? "bg-slate-100 text-slate-700"
                          : index === 2
                            ? "bg-orange-100 text-orange-700"
                            : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{person.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {person.deals} 笔订单 · {person.conversionRate}% 转化率
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{formatCurrency(person.revenue)}</p>
                  <p className="text-xs text-muted-foreground">总业绩</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
