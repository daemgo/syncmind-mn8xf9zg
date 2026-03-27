import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadsForm } from "@/components/leads/leads-form";
import { leadsMock } from "@/mock/leads";
import Link from "next/link";

export default async function LeadsEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = leadsMock.find((item) => item.id === id);

  if (!data) {
    notFound();
  }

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
          <h1 className="text-2xl font-semibold tracking-tight">编辑销售线索</h1>
          <p className="text-sm text-muted-foreground">修改线索信息</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <LeadsForm mode="edit" initialData={data} />
      </div>
    </div>
  );
}
