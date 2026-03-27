"use client";

import { useState } from "react";
import { ReportsFilter } from "@/components/reports/reports-filter";
import { SalesReportCard } from "@/components/reports/sales-report-card";
import { salesReportsMock } from "@/mock/reports";

export default function SalesReportPage() {
  const [period, setPeriod] = useState("本月");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReports = salesReportsMock.filter((report) =>
    report.period.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentReport = filteredReports[0] || salesReportsMock[0];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-semibold tracking-tight">销售报表</h1>
          <p className="text-sm text-muted-foreground">查看销售业绩、收入趋势和销售漏斗分析</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <ReportsFilter
          period={period}
          onPeriodChange={setPeriod}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        <SalesReportCard data={currentReport} />
      </div>
    </div>
  );
}
