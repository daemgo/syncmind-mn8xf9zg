"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { reportPeriods } from "@/mock/reports";

interface ReportsFilterProps {
  period: string;
  onPeriodChange: (period: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export function ReportsFilter({
  period,
  onPeriodChange,
  searchTerm,
  onSearchChange,
}: ReportsFilterProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Select value={period} onValueChange={onPeriodChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="报表周期" />
            </SelectTrigger>
            <SelectContent>
              {reportPeriods.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索报表..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            重置
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
