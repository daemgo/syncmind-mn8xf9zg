"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

interface LeadsFilterProps {
  keyword?: string;
  stage?: string;
  owner?: string;
  onKeywordChange?: (value: string) => void;
  onStageChange?: (value: string) => void;
  onOwnerChange?: (value: string) => void;
  onReset?: () => void;
}

export function LeadsFilter({
  keyword = "",
  stage = "",
  owner = "",
  onKeywordChange,
  onStageChange,
  onOwnerChange,
  onReset,
}: LeadsFilterProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Keyword search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="线索标题/客户/联系人"
              value={keyword}
              onChange={(e) => onKeywordChange?.(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Stage filter */}
          <Select value={stage} onValueChange={onStageChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="阶段筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部阶段</SelectItem>
              <SelectItem value="initial">初步接触</SelectItem>
              <SelectItem value="qualified">需求确认</SelectItem>
              <SelectItem value="proposal">方案报价</SelectItem>
              <SelectItem value="negotiation">谈判中</SelectItem>
              <SelectItem value="won">已成交</SelectItem>
              <SelectItem value="lost">已丢失</SelectItem>
            </SelectContent>
          </Select>

          {/* Owner filter */}
          <Select value={owner} onValueChange={onOwnerChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="负责人筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部负责人</SelectItem>
              <SelectItem value="李销售">李销售</SelectItem>
              <SelectItem value="张销售">张销售</SelectItem>
              <SelectItem value="王销售">王销售</SelectItem>
            </SelectContent>
          </Select>

          {/* Reset button */}
          <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={onReset}>
            重置
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
