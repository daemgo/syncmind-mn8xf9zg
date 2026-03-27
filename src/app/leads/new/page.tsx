import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadsForm } from "@/components/leads/leads-form";
import Link from "next/link";

export default function LeadsCreatePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <Button variant="ghost" size="sm" asChild className="mb-2">
            <Link href="/leads">
              <ArrowLeft className="mr-1 h-4 w-4" />
              返回列表
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold tracking-tight">新增销售线索</h1>
          <p className="text-sm text-muted-foreground">填写以下信息创建新线索</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <LeadsForm mode="create" />
      </div>
    </div>
  );
}
