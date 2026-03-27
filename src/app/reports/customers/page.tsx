"use client";

import { useState } from "react";
import { ReportsFilter } from "@/components/reports/reports-filter";
import { CustomerReportCard } from "@/components/reports/customer-report-card";
import { customerReportsMock } from "@/mock/reports";

export default function CustomerReportPage() {
  const [period, setPeriod] = useState("本月");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReports = customerReportsMock.filter((report) =>
    report.period.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentReport = filteredReports[0] || customerReportsMock[0];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-semibold tracking-tight">客户分析</h1>
          <p className="text-sm text-muted-foreground">客户增长、行业分布和获客渠道分析</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <ReportsFilter
          period={period}
          onPeriodChange={setPeriod}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        <CustomerReportCard data={currentReport} />
      </div>
    </div>
  );
}
