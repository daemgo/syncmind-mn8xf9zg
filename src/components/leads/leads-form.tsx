"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { leadStageLabels, leadSourceLabels } from "@/types/leads";
import type { Lead, LeadStage, LeadSource } from "@/types/leads";

interface LeadsFormProps {
  mode: "create" | "edit";
  initialData?: Partial<Lead>;
}

// Mock customer options
const customerOptions = [
  { value: "C001", label: "北京科技创新有限公司" },
  { value: "C002", label: "上海金融服务集团" },
  { value: "C003", label: "深圳智能制造股份" },
  { value: "C004", label: "杭州在线教育科技" },
  { value: "C005", label: "广州零售连锁企业" },
];

// Owner options
const ownerOptions = [
  { value: "李销售", label: "李销售" },
  { value: "张销售", label: "张销售" },
  { value: "王销售", label: "王销售" },
];

export function LeadsForm({ mode, initialData }: LeadsFormProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          {mode === "create" ? "新建" : "编辑"}销售线索
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form>
          {/* Basic Info */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">基本信息</h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">线索标题</Label>
                <Input
                  id="title"
                  placeholder="请输入线索标题"
                  defaultValue={initialData?.title}
                  required
                />
              </div>

              {/* Customer */}
              <div className="space-y-2">
                <Label htmlFor="customer">客户</Label>
                <Select defaultValue={initialData?.customer}>
                  <SelectTrigger id="customer">
                    <SelectValue placeholder="请选择客户" />
                  </SelectTrigger>
                  <SelectContent>
                    {customerOptions.map((customer) => (
                      <SelectItem key={customer.value} value={customer.value}>
                        {customer.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Contact */}
              <div className="space-y-2">
                <Label htmlFor="contact">联系人</Label>
                <Input
                  id="contact"
                  placeholder="请输入联系人"
                  defaultValue={initialData?.contact}
                  required
                />
              </div>

              {/* Source */}
              <div className="space-y-2">
                <Label htmlFor="source">线索来源</Label>
                <Select defaultValue={initialData?.source}>
                  <SelectTrigger id="source">
                    <SelectValue placeholder="请选择线索来源" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(leadSourceLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Sales Info */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">销售信息</h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Stage */}
              <div className="space-y-2">
                <Label htmlFor="stage">阶段</Label>
                <Select defaultValue={initialData?.stage}>
                  <SelectTrigger id="stage">
                    <SelectValue placeholder="请选择阶段" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(leadStageLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Amount */}
              <div className="space-y-2">
                <Label htmlFor="amount">预计金额</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="请输入预计金额"
                  defaultValue={initialData?.amount}
                />
              </div>

              {/* Probability */}
              <div className="space-y-2">
                <Label htmlFor="probability">成交概率(%)</Label>
                <Input
                  id="probability"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="请输入成交概率"
                  defaultValue={initialData?.probability}
                />
              </div>

              {/* Expected Close Date */}
              <div className="space-y-2">
                <Label htmlFor="expectedCloseDate">预计成交日期</Label>
                <Input
                  id="expectedCloseDate"
                  type="date"
                  defaultValue={initialData?.expectedCloseDate}
                />
              </div>

              {/* Owner */}
              <div className="space-y-2">
                <Label htmlFor="owner">负责人</Label>
                <Select defaultValue={initialData?.owner}>
                  <SelectTrigger id="owner">
                    <SelectValue placeholder="请选择负责人" />
                  </SelectTrigger>
                  <SelectContent>
                    {ownerOptions.map((owner) => (
                      <SelectItem key={owner.value} value={owner.value}>
                        {owner.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">详细描述</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="description">需求描述</Label>
                <Textarea
                  id="description"
                  placeholder="请输入需求描述"
                  className="min-h-[120px]"
                  defaultValue={initialData?.description}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" type="button">
              取消
            </Button>
            <Button type="submit">提交</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
