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
import type { Customer } from "@/types/customers";

interface CustomersFormProps {
  mode: "create" | "edit";
  initialData?: Partial<Customer>;
  onSubmit?: (data: Partial<Customer>) => void;
  onCancel?: () => void;
}

export function CustomersForm({
  mode,
  initialData,
  onSubmit,
  onCancel
}: CustomersFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission handler
    onSubmit?.(initialData || {});
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          {mode === "create" ? "新建" : "编辑"}客户
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">基本信息</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  客户名称 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="请输入客户名称"
                  defaultValue={initialData?.name}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-sm font-medium">
                  公司名称 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="company"
                  placeholder="请输入公司名称"
                  defaultValue={initialData?.company}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact" className="text-sm font-medium">
                  联系人 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="contact"
                  placeholder="请输入联系人"
                  defaultValue={initialData?.contact}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">
                  联系电话 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="请输入联系电话"
                  defaultValue={initialData?.phone}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  邮箱
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="请输入邮箱"
                  defaultValue={initialData?.email}
                />
              </div>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">详细信息</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry" className="text-sm font-medium">
                  行业
                </Label>
                <Select defaultValue={initialData?.industry}>
                  <SelectTrigger id="industry">
                    <SelectValue placeholder="请选择行业" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internet">互联网</SelectItem>
                    <SelectItem value="finance">金融</SelectItem>
                    <SelectItem value="manufacturing">制造业</SelectItem>
                    <SelectItem value="retail">零售</SelectItem>
                    <SelectItem value="education">教育</SelectItem>
                    <SelectItem value="healthcare">医疗</SelectItem>
                    <SelectItem value="other">其他</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="source" className="text-sm font-medium">
                  客户来源
                </Label>
                <Select defaultValue={initialData?.source}>
                  <SelectTrigger id="source">
                    <SelectValue placeholder="请选择客户来源" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">线上推广</SelectItem>
                    <SelectItem value="offline">线下活动</SelectItem>
                    <SelectItem value="referral">客户介绍</SelectItem>
                    <SelectItem value="outbound">主动开发</SelectItem>
                    <SelectItem value="other">其他</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status" className="text-sm font-medium">
                  客户状态 <span className="text-destructive">*</span>
                </Label>
                <Select defaultValue={initialData?.status} required>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="请选择客户状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="potential">潜在</SelectItem>
                    <SelectItem value="following">跟进中</SelectItem>
                    <SelectItem value="closed">已成交</SelectItem>
                    <SelectItem value="lost">已流失</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="level" className="text-sm font-medium">
                  客户等级
                </Label>
                <Select defaultValue={initialData?.level}>
                  <SelectTrigger id="level">
                    <SelectValue placeholder="请选择客户等级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">A级（高价值）</SelectItem>
                    <SelectItem value="B">B级（中价值）</SelectItem>
                    <SelectItem value="C">C级（普通）</SelectItem>
                    <SelectItem value="D">D级（低价值）</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="address" className="text-sm font-medium">
                  地址
                </Label>
                <Input
                  id="address"
                  placeholder="请输入地址"
                  defaultValue={initialData?.address}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="owner" className="text-sm font-medium">
                  负责人 <span className="text-destructive">*</span>
                </Label>
                <Select defaultValue={initialData?.owner} required>
                  <SelectTrigger id="owner">
                    <SelectValue placeholder="请选择负责人" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="李销售">李销售</SelectItem>
                    <SelectItem value="张销售">张销售</SelectItem>
                    <SelectItem value="王销售">王销售</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Other Information */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">其他信息</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="notes" className="text-sm font-medium">
                  备注
                </Label>
                <Textarea
                  id="notes"
                  placeholder="请输入备注信息"
                  rows={4}
                  defaultValue={initialData?.notes}
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="mt-6 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              取消
            </Button>
            <Button type="submit">提交</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
