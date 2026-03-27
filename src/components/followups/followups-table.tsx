"use client";

import Link from "next/link";
import { MoreHorizontal, Phone, User, MessageCircle, Mail, MoreHorizontal as MoreIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { followupsMock } from "@/mock/followups";
import { dictionaries, getDictLabel, getDictColor, getDictIcon } from "@/lib/dict";

// Status variant helper
function statusVariant(status: string): "default" | "secondary" | "outline" | "destructive" {
  const color = getDictColor("followups_status", status);
  switch (color) {
    case "green":
      return "default";
    case "blue":
      return "secondary";
    case "red":
      return "destructive";
    case "gray":
    default:
      return "outline";
  }
}

// Type icon helper
function getTypeIcon(typeValue: string) {
  const iconName = getDictIcon("followups_type", typeValue);
  switch (iconName) {
    case "phone":
      return Phone;
    case "user":
      return User;
    case "messageCircle":
      return MessageCircle;
    case "mail":
      return Mail;
    case "moreHorizontal":
    default:
      return MoreIcon;
  }
}

// Customer name mock (simplified)
function getCustomerName(customerId: string): string {
  const customerMap: Record<string, string> = {
    C001: "张明",
    C002: "王芳",
    C003: "刘强",
    C004: "陈静",
    C005: "赵伟",
  };
  return customerMap[customerId] || customerId;
}

interface FollowupsTableProps {
  data?: typeof followupsMock;
}

export function FollowupsTable({ data = followupsMock }: FollowupsTableProps) {
  const [page, setPage] = React.useState(1);
  const pageSize = 10;
  const total = data.length;
  const totalPages = Math.ceil(total / pageSize);

  const paginatedData = data.slice((page - 1) * pageSize, page * pageSize);

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-medium">
            跟进记录
            <span className="ml-2 text-sm font-normal text-muted-foreground">共 {total} 条</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>跟进日期</TableHead>
                <TableHead>客户</TableHead>
                <TableHead>方式</TableHead>
                <TableHead>跟进内容</TableHead>
                <TableHead>参与人</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>下次跟进</TableHead>
                <TableHead>记录人</TableHead>
                <TableHead className="w-[50px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((item) => {
                const TypeIcon = getTypeIcon(item.type);
                return (
                  <TableRow key={item.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{item.date}</TableCell>
                    <TableCell>{getCustomerName(item.customer)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <TypeIcon className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm">{getDictLabel("followups_type", item.type)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-[300px] truncate text-sm">{item.content}</div>
                    </TableCell>
                    <TableCell className="text-sm">{item.attendees || "-"}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(item.status)}>
                        {getDictLabel("followups_status", item.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{item.nextFollowup || "-"}</TableCell>
                    <TableCell className="text-sm">{item.owner}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/followups/${item.id}`}>查看详情</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/followups/${item.id}/edit`}>编辑</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          显示 {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, total)} 条，共 {total} 条
        </p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
            上一页
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <Button
              key={pageNum}
              variant="outline"
              size="sm"
              className={page === pageNum ? "bg-primary text-primary-foreground" : ""}
              onClick={() => setPage(pageNum)}
            >
              {pageNum}
            </Button>
          ))}
          <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            下一页
          </Button>
        </div>
      </div>
    </>
  );
}

// Add React import
import React from "react";
