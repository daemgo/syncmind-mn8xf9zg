"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { dictionaries, getDictLabel } from "@/lib/dict";

interface FollowupsFormProps {
  mode: "create" | "edit";
  initialData?: {
    customer?: string;
    lead?: string;
    type?: string;
    date?: string;
    status?: string;
    content?: string;
    attendees?: string;
    nextFollowup?: string;
  };
  onSubmit?: (data: unknown) => void;
}

// Mock customers for select
const mockCustomers = [
  { id: "C001", name: "张明 - 北京科技创新有限公司" },
  { id: "C002", name: "王芳 - 上海金融服务集团" },
  { id: "C003", name: "刘强 - 深圳智能制造股份" },
  { id: "C004", name: "陈静 - 杭州在线教育科技" },
  { id: "C005", name: "赵伟 - 广州零售连锁企业" },
];

// Mock leads for select
const mockLeads = [
  { id: "L001", name: "L001 - CRM系统采购项目" },
  { id: "L002", name: "L002 - 销售管理系统升级" },
  { id: "L003", name: "L003 - 教育行业CRM解决方案" },
  { id: "L004", name: "L004 - 零售门店管理系统" },
  { id: "L005", name: "L005 - 金融行业客户管理平台" },
];

export function FollowupsForm({ mode, initialData }: FollowupsFormProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-base font-medium">{mode === "create" ? "新增" : "编辑"}跟进记录</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) => e.preventDefault()}>
          {/* Basic Info */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">基本信息</h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Customer */}
              <div className="space-y-2">
                <Label htmlFor="customer" className="text-sm font-medium">
                  客户 <span className="text-destructive">*</span>
                </Label>
                <Select defaultValue={initialData?.customer}>
                  <SelectTrigger id="customer">
                    <SelectValue placeholder="选择客户" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCustomers.map((customer) => (
                      <SelectItem key={customer.id} value={customer.id}>
                        {customer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Lead (optional) */}
              <div className="space-y-2">
                <Label htmlFor="lead" className="text-sm font-medium">
                  关联线索
                </Label>
                <Select defaultValue={initialData?.lead}>
                  <SelectTrigger id="lead">
                    <SelectValue placeholder="选择关联线索（可选）" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">无关联线索</SelectItem>
                    {mockLeads.map((lead) => (
                      <SelectItem key={lead.id} value={lead.id}>
                        {lead.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Type */}
              <div className="space-y-2">
                <Label htmlFor="type" className="text-sm font-medium">
                  跟进方式 <span className="text-destructive">*</span>
                </Label>
                <Select defaultValue={initialData?.type}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="选择跟进方式" />
                  </SelectTrigger>
                  <SelectContent>
                    {dictionaries.followups_type.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="date" className="text-sm font-medium">
                  跟进日期 <span className="text-destructive">*</span>
                </Label>
                <Input
                  type="date"
                  id="date"
                  defaultValue={initialData?.date || new Date().toISOString().split("T")[0]}
                />
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label htmlFor="status" className="text-sm font-medium">
                  状态 <span className="text-destructive">*</span>
                </Label>
                <Select defaultValue={initialData?.status || "pending"}>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="选择状态" />
                  </SelectTrigger>
                  <SelectContent>
                    {dictionaries.followups_status.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Followup Details */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">跟进详情</h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Content */}
              <div className="col-span-2 space-y-2">
                <Label htmlFor="content" className="text-sm font-medium">
                  跟进内容 <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="content"
                  rows={4}
                  placeholder="请输入跟进内容..."
                  defaultValue={initialData?.content}
                />
              </div>

              {/* Attendees */}
              <div className="space-y-2">
                <Label htmlFor="attendees" className="text-sm font-medium">
                  参与人
                </Label>
                <Input
                  id="attendees"
                  placeholder="输入参与人，用逗号分隔"
                  defaultValue={initialData?.attendees}
                />
              </div>

              {/* Next Followup */}
              <div className="space-y-2">
                <Label htmlFor="nextFollowup" className="text-sm font-medium">
                  下次跟进
                </Label>
                <Input type="date" id="nextFollowup" defaultValue={initialData?.nextFollowup} />
              </div>
            </div>
          </div>

          {/* Submit/Cancel buttons */}
          <div className="mt-6 flex justify-end gap-3">
            <Button type="button" variant="outline">
              取消
            </Button>
            <Button type="submit">提交</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
