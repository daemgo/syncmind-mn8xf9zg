import Link from "next/link";
import { BarChart3, TrendingUp, Users, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { salesReportsMock, customerReportsMock, performanceReportsMock } from "@/mock/reports";

export default function ReportsPage() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const latestSalesReport = salesReportsMock[0];
  const latestCustomerReport = customerReportsMock[0];
  const latestPerformanceReports = performanceReportsMock.filter(r => r.period.includes("03"));

  const reports = [
    {
      title: "销售报表",
      description: "查看销售业绩、收入趋势和销售漏斗分析",
      href: "/reports/sales",
      icon: BarChart3,
      stats: [
        { label: "总收入", value: formatCurrency(latestSalesReport.totalRevenue) },
        { label: "订单数", value: latestSalesReport.totalOrders.toString() },
        { label: "转化率", value: `${latestSalesReport.conversionRate}%` },
      ],
    },
    {
      title: "客户分析",
      description: "客户增长、行业分布和获客渠道分析",
      href: "/reports/customers",
      icon: Users,
      stats: [
        { label: "总客户", value: latestCustomerReport.totalCustomers.toString() },
        { label: "新增", value: latestCustomerReport.newCustomers.toString() },
        { label: "活跃", value: latestCustomerReport.activeCustomers.toString() },
      ],
    },
    {
      title: "绩效统计",
      description: "销售人员业绩排名和绩效对比分析",
      href: "/reports/performance",
      icon: Award,
      stats: [
        { label: "销售人数", value: latestPerformanceReports.length.toString() },
        { label: "最高业绩", value: formatCurrency(latestPerformanceReports[0]?.totalRevenue || 0) },
        { label: "平均转化", value: `${Math.round(latestPerformanceReports.reduce((acc, r) => acc + r.conversionRate, 0) / latestPerformanceReports.length)}%` },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-semibold tracking-tight">数据报表</h1>
          <p className="text-sm text-muted-foreground">销售分析、客户洞察和绩效管理</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <Link key={report.href} href={report.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-medium">{report.title}</CardTitle>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <report.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{report.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {report.stats.map((stat) => (
                      <div key={stat.label} className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">{stat.label}</span>
                        <span className="font-semibold">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    查看详情
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base font-medium">快速概览</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="p-4 rounded-lg border bg-card">
                  <p className="text-sm text-muted-foreground">本月总收入</p>
                  <p className="text-2xl font-bold mt-1">{formatCurrency(latestSalesReport.totalRevenue)}</p>
                  <p className="text-xs text-emerald-600 mt-1">↑ 12.5% 较上月</p>
                </div>
                <div className="p-4 rounded-lg border bg-card">
                  <p className="text-sm text-muted-foreground">活跃客户</p>
                  <p className="text-2xl font-bold mt-1">{latestCustomerReport.activeCustomers}</p>
                  <p className="text-xs text-emerald-600 mt-1">↑ 8.3% 较上月</p>
                </div>
                <div className="p-4 rounded-lg border bg-card">
                  <p className="text-sm text-muted-foreground">销售订单</p>
                  <p className="text-2xl font-bold mt-1">{latestSalesReport.totalOrders}</p>
                  <p className="text-xs text-emerald-600 mt-1">↑ 8.3% 较上月</p>
                </div>
                <div className="p-4 rounded-lg border bg-card">
                  <p className="text-sm text-muted-foreground">平均转化率</p>
                  <p className="text-2xl font-bold mt-1">{latestSalesReport.conversionRate}%</p>
                  <p className="text-xs text-red-500 mt-1">↓ 1.2% 较上月</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
