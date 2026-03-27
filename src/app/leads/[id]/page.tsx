import { notFound } from "next/navigation";
import { LeadsDetail } from "@/components/leads/leads-detail";
import { leadsMock } from "@/mock/leads";

export default async function LeadsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = leadsMock.find((item) => item.id === id);

  if (!data) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-6">
        <LeadsDetail data={data} />
      </div>
    </div>
  );
}
