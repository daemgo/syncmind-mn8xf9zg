import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FollowupsFilter } from "@/components/followups/followups-filter";
import { FollowupsTable } from "@/components/followups/followups-table";
import { dictionaries } from "@/lib/dict";

// Status tabs from statusFlows
const statusTabs = ["全部", ...dictionaries.followups_status.map((s) => s.label)];

export default function FollowupsListPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">跟进记录</h1>
            <p className="text-sm text-muted-foreground">管理客户跟进记录和沟通历史</p>
          </div>
          <Button asChild>
            <Link href="/followups/create">
              <Plus className="mr-1.5 h-4 w-4" />
              新增记录
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-4">
        {/* Status Tabs */}
        <Tabs defaultValue="全部">
          <TabsList>
            {statusTabs.map((tab) => (
              <TabsTrigger key={tab} value={tab} className="text-sm">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Filter Bar */}
        <FollowupsFilter />

        {/* Data Table */}
        <FollowupsTable />
      </div>
    </div>
  );
}
