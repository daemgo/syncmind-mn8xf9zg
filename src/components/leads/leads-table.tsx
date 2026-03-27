"use client";

import Link from "next/link";
import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { leadsMock } from "@/mock/leads";
import { leadStageLabels } from "@/types/leads";
import { getDictLabel } from "@/lib/dict";
import type { Lead } from "@/types/leads";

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

// Mock customer names mapping (from customer IDs in leads)
const customerNames: Record<string, string> = {
  C001: "北京科技创新有限公司",
  C002: "上海金融服务集团",
  C003: "深圳智能制造股份",
  C004: "杭州在线教育科技",
  C005: "广州零售连锁企业",
};

export function LeadsTable() {
  const data = leadsMock;
  const count = data.length;

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-medium">
            销售线索
            <span className="ml-2 text-sm font-normal text-muted-foreground">共 {count} 条</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>线索标题</TableHead>
                <TableHead>客户</TableHead>
                <TableHead>联系人</TableHead>
                <TableHead>阶段</TableHead>
                <TableHead className="text-right">预计金额</TableHead>
                <TableHead className="text-right">成交概率</TableHead>
                <TableHead>预计成交</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead className="w-[50px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((lead) => (
                <TableRow key={lead.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-medium">{lead.title}</TableCell>
                  <TableCell>{customerNames[lead.customer] || lead.customer}</TableCell>
                  <TableCell>{lead.contact}</TableCell>
                  <TableCell>
                    <Badge variant={stageVariant(lead.stage)}>
                      {leadStageLabels[lead.stage]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {lead.amount ? formatCurrency(lead.amount) : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    {lead.probability !== undefined ? `${lead.probability}%` : "-"}
                  </TableCell>
                  <TableCell>
                    {lead.expectedCloseDate ? formatDate(lead.expectedCloseDate) : "-"}
                  </TableCell>
                  <TableCell>{lead.owner}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/leads/${lead.id}`}>查看详情</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/leads/${lead.id}/edit`}>编辑</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">显示 1-{count} 条，共 {count} 条</p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
