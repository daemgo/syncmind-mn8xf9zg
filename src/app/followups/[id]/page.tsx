import { notFound } from "next/navigation";
import { followupsMock } from "@/mock/followups";
import { FollowupsDetail } from "@/components/followups/followups-detail";

export default async function FollowupDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = followupsMock.find((item) => item.id === id);

  if (!data) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-6">
        <FollowupsDetail data={data} />
      </div>
    </div>
  );
}
