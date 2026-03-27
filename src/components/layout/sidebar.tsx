"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Target,
  Phone,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

// System name
const systemName = "syncMind";

// Menu items from sitemap
const menuItems = [
  {
    id: "dashboard",
    name: "工作台",
    icon: LayoutDashboard,
    route: "/dashboard",
    children: [],
  },
  {
    id: "customers",
    name: "客户管理",
    icon: Users,
    route: "/customers",
    children: [
      { label: "客户列表", route: "/customers" },
      { label: "新增客户", route: "/customers/new" },
      { label: "客户详情", route: "/customers/:id" },
      { label: "编辑客户", route: "/customers/:id/edit" },
    ],
  },
  {
    id: "leads",
    name: "销售线索",
    icon: Target,
    route: "/leads",
    children: [
      { label: "线索列表", route: "/leads" },
      { label: "新增线索", route: "/leads/new" },
      { label: "线索详情", route: "/leads/:id" },
      { label: "编辑线索", route: "/leads/:id/edit" },
    ],
  },
  {
    id: "followups",
    name: "跟进记录",
    icon: Phone,
    route: "/followups",
    children: [
      { label: "跟进记录", route: "/followups" },
      { label: "新增记录", route: "/followups/new" },
      { label: "记录详情", route: "/followups/:id" },
      { label: "编辑记录", route: "/followups/:id/edit" },
    ],
  },
  {
    id: "reports",
    name: "数据报表",
    icon: BarChart3,
    route: "/reports",
    children: [
      { label: "销售报表", route: "/reports/sales" },
      { label: "客户分析", route: "/reports/customers" },
      { label: "绩效统计", route: "/reports/performance" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-20 h-screen w-60 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
      {/* Logo/Brand */}
      <div className="px-4 py-5 border-b border-sidebar-border">
        <h2 className="text-lg font-semibold text-sidebar-foreground">
          {systemName}
        </h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {menuItems.map((item) => (
          <div key={item.id}>
            {/* Main menu item */}
            <Link
              href={item.route}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                pathname === item.route ||
                  pathname.startsWith(item.route + "/")
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              <span className="flex-1">{item.name}</span>
              {item.children.length > 0 && (
                <ChevronRight className="h-4 w-4 opacity-50" />
              )}
            </Link>

            {/* Sub menu items (if any) */}
            {item.children.length > 0 &&
              pathname.startsWith(item.route + "/") && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.route}
                      href={child.route}
                      className={cn(
                        "block rounded-lg px-3 py-1.5 text-xs transition-colors",
                        pathname === child.route ||
                          (child.route.includes(":id") &&
                            pathname.match(/\/[^/]+$/))
                          ? "bg-sidebar-accent/50 text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/60 hover:bg-sidebar-accent/30 hover:text-sidebar-foreground"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
