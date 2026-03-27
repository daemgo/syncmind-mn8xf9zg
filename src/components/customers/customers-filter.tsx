"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

interface CustomersFilterProps {
  keyword?: string;
  status?: string;
  industry?: string;
  level?: string;
  onKeywordChange?: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onIndustryChange?: (value: string) => void;
  onLevelChange?: (value: string) => void;
  onReset?: () => void;
}

export function CustomersFilter({
  keyword = "",
  status = "",
  industry = "",
  level = "",
  onKeywordChange,
  onStatusChange,
  onIndustryChange,
  onLevelChange,
  onReset
}: CustomersFilterProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Keyword search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="客户名称/联系人/电话"
              value={keyword}
              onChange={(e) => onKeywordChange?.(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Status select */}
          <Select value={status} onValueChange={onStatusChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="状态筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              <SelectItem value="potential">潜在</SelectItem>
              <SelectItem value="following">跟进中</SelectItem>
              <SelectItem value="closed">已成交</SelectItem>
              <SelectItem value="lost">已流失</SelectItem>
            </SelectContent>
          </Select>

          {/* Industry select */}
          <Select value={industry} onValueChange={onIndustryChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="行业筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部行业</SelectItem>
              <SelectItem value="internet">互联网</SelectItem>
              <SelectItem value="finance">金融</SelectItem>
              <SelectItem value="manufacturing">制造业</SelectItem>
              <SelectItem value="retail">零售</SelectItem>
              <SelectItem value="education">教育</SelectItem>
              <SelectItem value="healthcare">医疗</SelectItem>
              <SelectItem value="other">其他</SelectItem>
            </SelectContent>
          </Select>

          {/* Level select */}
          <Select value={level} onValueChange={onLevelChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="等级筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部等级</SelectItem>
              <SelectItem value="A">A级</SelectItem>
              <SelectItem value="B">B级</SelectItem>
              <SelectItem value="C">C级</SelectItem>
              <SelectItem value="D">D级</SelectItem>
            </SelectContent>
          </Select>

          {/* Reset button */}
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground"
            onClick={onReset}
          >
            重置
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
