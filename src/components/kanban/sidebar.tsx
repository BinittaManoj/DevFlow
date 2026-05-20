import Link from "next/link";
import { LayoutDashboard, CheckSquare, Settings } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-neutral-200 bg-neutral-50/50 flex flex-col p-4 gap-2">
      <div className="font-bold text-lg px-3 py-2 text-neutral-900 tracking-tight">
        TaskFlow Engine
      </div>
      <nav className="flex flex-col gap-1 mt-4">
        <Link 
          href="/board" 
          prefetch={true} 
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
        >
          <LayoutDashboard className="h-4 w-4" />
          Active Board
        </Link>
        <Link 
          href="/tasks" 
          prefetch={true} 
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-neutral-500 hover:bg-neutral-100 transition-colors"
        >
          <CheckSquare className="h-4 w-4" />
          List View
        </Link>
      </nav>
    </aside>
  );
}