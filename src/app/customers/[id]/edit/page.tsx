import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomersForm } from "@/components/customers/customers-form";
import { customersMock } from "@/mock/customers";
import { notFound } from "next/navigation";

export default async function CustomersEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = customersMock.find((c) => c.id === id);

  if (!customer) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/customers/${id}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                返回详情
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">编辑客户</h1>
              <p className="text-sm text-muted-foreground">{customer.company}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <CustomersForm mode="edit" initialData={customer} />
      </div>
    </div>
  );
}
