import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FollowupsForm } from "@/components/followups/followups-form";
import { followupsMock } from "@/mock/followups";

export default async function FollowupEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = followupsMock.find((item) => item.id === id);

  if (!data) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with back button */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <Button variant="ghost" asChild>
            <Link href={`/followups/${id}`}>
              <ArrowLeft className="mr-1 h-4 w-4" />
              返回详情
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <FollowupsForm
          mode="edit"
          initialData={{
            customer: data.customer,
            lead: data.lead,
            type: data.type,
            date: data.date,
            status: data.status,
            content: data.content,
            attendees: data.attendees,
            nextFollowup: data.nextFollowup,
          }}
        />
      </div>
    </div>
  );
}
