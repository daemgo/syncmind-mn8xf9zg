import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FollowupsForm } from "@/components/followups/followups-form";

export default function FollowupCreatePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with back button */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <Button variant="ghost" asChild>
            <Link href="/followups">
              <ArrowLeft className="mr-1 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <FollowupsForm mode="create" />
      </div>
    </div>
  );
}
