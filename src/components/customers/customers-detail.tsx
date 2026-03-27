"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Customer } from "@/types/customers";
import { getDictLabel } from "@/lib/dict";

// Status badge variant helper
function statusVariant(status: string) {
  const variants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
    potential: "outline",
    following: "secondary",
    closed: "default",
    lost: "destructive",
  };
  return variants[status] || "outline";
}

// Level badge style helper
function levelBadgeStyle(level: string) {
  const styles: Record<string, string> = {
    A: "border-red-200 bg-red-50 text-red-700",
    B: "border-orange-200 bg-orange-50 text-orange-700",
    C: "border-blue-200 bg-blue-50 text-blue-700",
    D: "border-gray-200 bg-gray-50 text-gray-700",
  };
  return styles[level] || styles["D"];
}

interface CustomersDetailProps {
  data: Customer;
}

export function CustomersDetail({ data }: CustomersDetailProps) {
  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link href="/customers">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回列表
        </Button>
      </Link>

      {/* Basic Information Card */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="text-base font-medium">基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">客户名称</dt>
              <dd className="mt-1 font-medium">{data.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">公司名称</dt>
              <dd className="mt-1 font-medium">{data.company}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">联系人</dt>
              <dd className="mt-1 font-medium">{data.contact}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">联系电话</dt>
              <dd className="mt-1 font-medium font-mono">{data.phone}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">邮箱</dt>
              <dd className="mt-1 font-medium">{data.email || "-"}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">行业</dt>
              <dd className="mt-1 font-medium">
                {data.industry ? getDictLabel("customers_industry", data.industry) : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">客户来源</dt>
              <dd className="mt-1 font-medium">
                {data.source ? getDictLabel("customers_source", data.source) : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">客户状态</dt>
              <dd className="mt-1">
                <Badge variant={statusVariant(data.status)}>
                  {getDictLabel("customers_status", data.status)}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">客户等级</dt>
              <dd className="mt-1">
                {data.level ? (
                  <Badge className={levelBadgeStyle(data.level)}>
                    {data.level}级
                  </Badge>
                ) : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">负责人</dt>
              <dd className="mt-1 font-medium">{data.owner}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-muted-foreground">地址</dt>
              <dd className="mt-1 font-medium">{data.address || "-"}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-muted-foreground">备注</dt>
              <dd className="mt-1 font-medium">{data.notes || "-"}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Related Data Tabs */}
      <Tabs defaultValue="followups" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="followups">跟进记录</TabsTrigger>
          <TabsTrigger value="leads">商机</TabsTrigger>
        </TabsList>

        {/* Followups Tab */}
        <TabsContent value="followups" className="mt-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base font-medium">跟进记录</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                暂无跟进记录
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leads Tab */}
        <TabsContent value="leads" className="mt-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base font-medium">关联商机</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                暂无关联商机
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" asChild>
          <Link href={`/customers/${data.id}/edit`}>编辑</Link>
        </Button>
        <Button variant="destructive">删除</Button>
      </div>
    </div>
  );
}
