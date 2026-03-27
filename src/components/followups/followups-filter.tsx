"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { dictionaries } from "@/lib/dict";

interface FollowupsFilterProps {
  keyword?: string;
  type?: string;
  status?: string;
  dateRange?: string;
  onKeywordChange?: (value: string) => void;
  onTypeChange?: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onDateRangeChange?: (value: string) => void;
  onReset?: () => void;
}

export function FollowupsFilter({
  keyword = "",
  type = "all",
  status = "all",
  dateRange = "",
  onKeywordChange,
  onTypeChange,
  onStatusChange,
  onDateRangeChange,
  onReset,
}: FollowupsFilterProps) {
  const handleReset = () => {
    onKeywordChange?.("");
    onTypeChange?.("all");
    onStatusChange?.("all");
    onDateRangeChange?.("");
    onReset?.();
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Keyword search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索客户/内容"
              value={keyword}
              onChange={(e) => onKeywordChange?.(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Type filter */}
          <Select value={type} onValueChange={onTypeChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="方式筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部方式</SelectItem>
              {dictionaries.followups_type.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Status filter */}
          <Select value={status} onValueChange={onStatusChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="状态筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              {dictionaries.followups_status.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Date range filter */}
          <Select value={dateRange} onValueChange={onDateRangeChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="日期范围" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部日期</SelectItem>
              <SelectItem value="today">今天</SelectItem>
              <SelectItem value="week">本周</SelectItem>
              <SelectItem value="month">本月</SelectItem>
              <SelectItem value="quarter">本季度</SelectItem>
            </SelectContent>
          </Select>

          {/* Reset button */}
          <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
            重置
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
