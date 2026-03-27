"use client";

import { useState } from "react";
import { ReportsFilter } from "@/components/reports/reports-filter";
import { PerformanceReportCard } from "@/components/reports/performance-report-card";
import { performanceReportsMock } from "@/mock/reports";

export default function PerformanceReportPage() {
  const [period, setPeriod] = useState("本月");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReports = performanceReportsMock.filter((report) =>
    report.period.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentPeriodReports = period === "本月"
    ? filteredReports.filter(r => r.period.includes("03"))
    : filteredReports;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-semibold tracking-tight">绩效统计</h1>
          <p className="text-sm text-muted-foreground">销售人员业绩排名和绩效对比分析</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <ReportsFilter
          period={period}
          onPeriodChange={setPeriod}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        <PerformanceReportCard data={currentPeriodReports} />
      </div>
    </div>
  );
}
