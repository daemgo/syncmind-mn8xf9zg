"use client";

import Link from "next/link";
import { useState } from "react";
import { MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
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
import type { Customer } from "@/types/customers";
import { customersMock } from "@/mock/customers";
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

export function CustomersTable() {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const total = customersMock.length;
  const totalPages = Math.ceil(total / pageSize);

  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = customersMock.slice(startIndex, endIndex);

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-medium">
            客户列表
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              共 {total} 条
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>客户名称</TableHead>
                <TableHead>公司</TableHead>
                <TableHead>联系人</TableHead>
                <TableHead>电话</TableHead>
                <TableHead>行业</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>等级</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead className="w-[50px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((customer) => (
                <TableRow
                  key={customer.id}
                  className="cursor-pointer hover:bg-muted/50"
                >
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell className="max-w-[180px] truncate">{customer.company}</TableCell>
                  <TableCell>{customer.contact}</TableCell>
                  <TableCell className="font-mono text-sm">{customer.phone}</TableCell>
                  <TableCell>
                    {customer.industry ? getDictLabel("customers_industry", customer.industry) : "-"}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(customer.status)}>
                      {getDictLabel("customers_status", customer.status)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {customer.level ? (
                      <Badge className={levelBadgeStyle(customer.level)}>
                        {customer.level}级
                      </Badge>
                    ) : "-"}
                  </TableCell>
                  <TableCell>{customer.owner}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(customer.createdAt).toLocaleDateString("zh-CN")}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/customers/${customer.id}`}>查看详情</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/customers/${customer.id}/edit`}>编辑</Link>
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
            <p className="text-sm text-muted-foreground">
              显示 {startIndex + 1}-{Math.min(endIndex, total)} 条，共 {total} 条
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <Button
                  key={pageNum}
                  variant="outline"
                  size="sm"
                  className={
                    page === pageNum
                      ? "bg-primary text-primary-foreground"
                      : ""
                  }
                  onClick={() => setPage(pageNum)}
                >
                  {pageNum}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
