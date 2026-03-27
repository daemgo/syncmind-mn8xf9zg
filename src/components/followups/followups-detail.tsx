"use client";

import Link from "next/link";
import { ArrowLeft, Phone, User, MessageCircle, Mail, MoreHorizontal as MoreIcon, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Followup } from "@/types/followup";
import { getDictLabel, getDictColor, getDictIcon } from "@/lib/dict";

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

// Mock data helpers
function getCustomerName(customerId: string): string {
  const customerMap: Record<string, string> = {
    C001: "张明 - 北京科技创新有限公司",
    C002: "王芳 - 上海金融服务集团",
    C003: "刘强 - 深圳智能制造股份",
    C004: "陈静 - 杭州在线教育科技",
    C005: "赵伟 - 广州零售连锁企业",
  };
  return customerMap[customerId] || customerId;
}

function getLeadName(leadId: string): string {
  const leadMap: Record<string, string> = {
    L001: "CRM系统采购项目",
    L002: "销售管理系统升级",
    L003: "教育行业CRM解决方案",
    L004: "零售门店管理系统",
    L005: "金融行业客户管理平台",
  };
  return leadMap[leadId] || leadId;
}

interface FollowupsDetailProps {
  data: Followup;
}

export function FollowupsDetail({ data }: FollowupsDetailProps) {
  const TypeIcon = getTypeIcon(data.type);

  return (
    <div className="space-y-6">
      {/* Breadcrumb with back button */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/followups">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </div>

      {/* Info Card */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium">跟进记录详情</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/followups/${data.id}/edit`}>
                  <Edit className="mr-1 h-4 w-4" />
                  编辑
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="text-destructive">
                <Trash2 className="mr-1 h-4 w-4" />
                删除
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">客户</dt>
              <dd className="mt-1 font-medium">
                <Link href={`/customers/${data.customer}`} className="text-primary hover:underline">
                  {getCustomerName(data.customer)}
                </Link>
              </dd>
            </div>

            {data.lead && (
              <div>
                <dt className="text-sm text-muted-foreground">关联线索</dt>
                <dd className="mt-1 font-medium">
                  <Link href={`/leads/${data.lead}`} className="text-primary hover:underline">
                    {getLeadName(data.lead)}
                  </Link>
                </dd>
              </div>
            )}

            <div>
              <dt className="text-sm text-muted-foreground">跟进方式</dt>
              <dd className="mt-1 font-medium">
                <div className="flex items-center gap-1.5">
                  <TypeIcon className="h-4 w-4 text-muted-foreground" />
                  <span>{getDictLabel("followups_type", data.type)}</span>
                </div>
              </dd>
            </div>

            <div>
              <dt className="text-sm text-muted-foreground">跟进日期</dt>
              <dd className="mt-1 font-medium">{data.date}</dd>
            </div>

            <div className="col-span-2">
              <dt className="text-sm text-muted-foreground">跟进内容</dt>
              <dd className="mt-1 font-medium">{data.content}</dd>
            </div>

            {data.attendees && (
              <div>
                <dt className="text-sm text-muted-foreground">参与人</dt>
                <dd className="mt-1 font-medium">{data.attendees}</dd>
              </div>
            )}

            <div>
              <dt className="text-sm text-muted-foreground">状态</dt>
              <dd className="mt-1">
                <Badge variant={statusVariant(data.status)}>{getDictLabel("followups_status", data.status)}</Badge>
              </dd>
            </div>

            {data.nextFollowup && (
              <div>
                <dt className="text-sm text-muted-foreground">下次跟进</dt>
                <dd className="mt-1 font-medium">{data.nextFollowup}</dd>
              </div>
            )}

            <div>
              <dt className="text-sm text-muted-foreground">记录人</dt>
              <dd className="mt-1 font-medium">{data.owner}</dd>
            </div>

            <div>
              <dt className="text-sm text-muted-foreground">创建时间</dt>
              <dd className="mt-1 text-sm">{data.createdAt}</dd>
            </div>

            <div>
              <dt className="text-sm text-muted-foreground">更新时间</dt>
              <dd className="mt-1 text-sm">{data.updatedAt}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Related Data Tabs */}
      <Tabs defaultValue="timeline">
        <TabsList>
          <TabsTrigger value="timeline">时间线</TabsTrigger>
          <TabsTrigger value="related">相关记录</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base font-medium">跟进时间线</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="relative flex flex-col items-center">
                    <div className="h-2 w-2 rounded-full mt-1.5 bg-emerald-500" />
                  </div>
                  <div className="pb-4">
                    <p className="text-sm leading-snug">{data.content}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {data.date} · {getDictLabel("followups_type", data.type)}
                    </p>
                  </div>
                </div>
                {/* Placeholder for timeline history */}
                <p className="text-sm text-muted-foreground">暂无更多历史记录</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="related">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base font-medium">相关跟进记录</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">暂无相关记录</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
