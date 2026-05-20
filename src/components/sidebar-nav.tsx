"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Kanban, Settings, FolderKanban } from "lucide-react";
import { cn } from "@/lib/utils";

export function SidebarNav() {
  const pathname = usePathname();

  const mainLinks = [
    { label: "Overview", href: "/", icon: LayoutDashboard },
    { label: "Active Board", href: "/board", icon: Kanban },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  const mockProjects = [
    { name: "Website Redesign", id: "proj-1" },
    { name: "Mobile App v2", id: "proj-2" },
    { name: "Auth Integration", id: "proj-3" },
  ];

  return (
    <div className="flex flex-col gap-6 h-full justify-between">
      <div className="space-y-6">
        <div>
          <div className="px-3 mb-2 text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Workspace
          </div>
          <nav className="space-y-1">
            {mainLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <div className="px-3 mb-2 text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Projects
          </div>
          <div className="space-y-1">
            {mockProjects.map((project) => (
              <div
                key={project.id}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-neutral-600 rounded-lg cursor-pointer hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
              >
                <FolderKanban className="h-4 w-4 text-neutral-400" />
                <span className="truncate">{project.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-4 px-3 text-xs text-neutral-400 font-medium">
        DevFlow Engine v1.0
      </div>
    </div>
  );
}