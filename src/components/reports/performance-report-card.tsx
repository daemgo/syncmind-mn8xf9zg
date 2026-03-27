"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { TrendingUp, TrendingDown, Minus, Award } from "lucide-react";
import type { PerformanceReport } from "@/types/reports";

interface PerformanceReportCardProps {
  data: PerformanceReport[];
}

const performanceChartConfig: ChartConfig = {
  revenue: {
    label: "业绩",
    color: "var(--color-chart-1)",
  },
  conversionRate: {
    label: "转化率",
    color: "var(--color-chart-2)",
  },
};

export function PerformanceReportCard({ data }: PerformanceReportCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-emerald-600" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getRankingBadge = (ranking: number) => {
    switch (ranking) {
      case 1:
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">冠军</Badge>;
      case 2:
        return <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100">亚军</Badge>;
      case 3:
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">季军</Badge>;
      default:
        return null;
    }
  };

  const chartData = data.map((item) => ({
    name: item.salesperson,
    revenue: item.totalRevenue,
    conversionRate: item.conversionRate,
  }));

  return (
    <div className="space-y-6">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="text-base font-medium">业绩对比</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={performanceChartConfig} className="h-[280px] w-full">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="name"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis className="text-xs" tick={{ fill: "var(--color-muted-foreground)" }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="revenue" fill="var(--color-chart-1)" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{report.salesperson}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      {getTrendIcon(report.trend)}
                      <span className="text-xs text-muted-foreground">
                        排名 #{report.ranking}
                      </span>
                    </div>
                  </div>
                </div>
                {getRankingBadge(report.ranking)}
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">总业绩</span>
                  <span className="text-lg font-bold">{formatCurrency(report.totalRevenue)}</span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">线索数</span>
                  <span className="text-sm font-medium">{report.leadsHandled}</span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">转化率</span>
                  <span className="text-sm font-medium">{report.conversionRate}%</span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">平均客单</span>
                  <span className="text-sm font-medium">{formatCurrency(report.averageDealSize)}</span>
                </div>

                <div className="pt-3 border-t">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm text-muted-foreground">已完成跟进</span>
                    <span className="text-sm font-medium">{report.followupsCompleted}</span>
                  </div>
                  <div className="flex justify-between items-baseline mt-2">
                    <span className="text-sm text-muted-foreground">待跟进</span>
                    <span className="text-sm font-medium">{report.followupsScheduled}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
