import { notFound } from "next/navigation";
import { CustomersDetail } from "@/components/customers/customers-detail";
import { customersMock } from "@/mock/customers";

export default async function CustomersDetailPage({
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
          <h1 className="text-2xl font-semibold tracking-tight">客户详情</h1>
          <p className="text-sm text-muted-foreground">{customer.company}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <CustomersDetail data={customer} />
      </div>
    </div>
  );
}
