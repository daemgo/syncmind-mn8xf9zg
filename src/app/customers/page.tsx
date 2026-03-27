"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomersFilter } from "@/components/customers/customers-filter";
import { CustomersTable } from "@/components/customers/customers-table";

export default function CustomersListPage() {
  const [activeTab, setActiveTab] = useState("全部");

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">客户管理</h1>
            <p className="text-sm text-muted-foreground">管理客户信息和跟进状态</p>
          </div>
          <Button asChild>
            <Link href="/customers/new">
              <Plus className="mr-1.5 h-4 w-4" />
              新建客户
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-4">
        {/* Status Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="全部" className="text-sm">全部</TabsTrigger>
            <TabsTrigger value="潜在" className="text-sm">潜在</TabsTrigger>
            <TabsTrigger value="跟进中" className="text-sm">跟进中</TabsTrigger>
            <TabsTrigger value="已成交" className="text-sm">已成交</TabsTrigger>
            <TabsTrigger value="已流失" className="text-sm">已流失</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Filter Bar */}
        <CustomersFilter />

        {/* Data Table */}
        <CustomersTable />
      </div>
    </div>
  );
}
