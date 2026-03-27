"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { leadStageLabels, leadSourceLabels } from "@/types/leads";
import type { Lead, LeadStage, LeadSource } from "@/types/leads";

interface LeadsDetailProps {
  data: Lead;
}

// Mock customer names mapping
const customerNames: Record<string, string> = {
  C001: "北京科技创新有限公司",
  C002: "上海金融服务集团",
  C003: "深圳智能制造股份",
  C004: "杭州在线教育科技",
  C005: "广州零售连锁企业",
};

// Status badge variant mapping
function stageVariant(stage: string) {
  const variants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
    initial: "outline",
    qualified: "secondary",
    proposal: "secondary",
    negotiation: "secondary",
    won: "default",
    lost: "destructive",
  };
  return variants[stage] || "outline";
}

// Format currency
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format date
function formatDate(dateStr: string): string {
  return dateStr.substring(0, 10);
}

// Format datetime
function formatDateTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function LeadsDetail({ data }: LeadsDetailProps) {
  return (
    <div className="space-y-6">
      {/* Header with back button */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/leads">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回列表
          </Link>
        </Button>
        <div className="flex-1" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/leads/${data.id}/edit`}>编辑</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>转化为商机</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Basic Info Card */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="text-base font-medium">基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">线索标题</dt>
              <dd className="mt-1 font-medium">{data.title}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">客户</dt>
              <dd className="mt-1 font-medium">{customerNames[data.customer] || data.customer}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">联系人</dt>
              <dd className="mt-1 font-medium">{data.contact}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">阶段</dt>
              <dd className="mt-1">
                <Badge variant={stageVariant(data.stage)}>
                  {leadStageLabels[data.stage as LeadStage]}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">预计金额</dt>
              <dd className="mt-1 font-medium">{data.amount ? formatCurrency(data.amount) : "-"}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">成交概率</dt>
              <dd className="mt-1 font-medium">
                {data.probability !== undefined ? `${data.probability}%` : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">预计成交日期</dt>
              <dd className="mt-1 font-medium">
                {data.expectedCloseDate ? formatDate(data.expectedCloseDate) : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">线索来源</dt>
              <dd className="mt-1 font-medium">
                {data.source ? leadSourceLabels[data.source as LeadSource] : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">负责人</dt>
              <dd className="mt-1 font-medium">{data.owner}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">创建时间</dt>
              <dd className="mt-1 font-medium text-sm">{formatDateTime(data.createdAt)}</dd>
            </div>
          </dl>
          {data.description && (
            <div className="mt-4">
              <dt className="text-sm text-muted-foreground">需求描述</dt>
              <dd className="mt-1 text-sm leading-relaxed">{data.description}</dd>
            </div>
          )}
          {data.lostReason && (
            <div className="mt-4">
              <dt className="text-sm text-muted-foreground">流失原因</dt>
              <dd className="mt-1 text-sm text-destructive">{data.lostReason}</dd>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Related Data Tabs */}
      <Tabs defaultValue="followups">
        <TabsList>
          <TabsTrigger value="followups">跟进记录</TabsTrigger>
        </TabsList>
        <TabsContent value="followups" className="mt-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground text-center py-8">暂无跟进记录</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
