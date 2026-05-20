"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";

export function BoardFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get("search") || "";
  const currentPriority = searchParams.get("priority") || "all";

  function updateSearchParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  function handleClear() {
    router.push(pathname);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-neutral-50 p-4 rounded-xl border border-neutral-200/80 mb-6">
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={currentSearch}
          onChange={(e) => updateSearchParam("search", e.target.value)}
          className="w-full pl-9 pr-4 py-1.5 bg-white border border-neutral-200 rounded-lg text-sm outline-none placeholder-neutral-400 focus:border-neutral-400 font-medium text-neutral-800 transition-colors"
        />
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-neutral-500" />
          <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Priority:</span>
        </div>
        <select
          value={currentPriority}
          onChange={(e) => updateSearchParam("priority", e.target.value)}
          className="text-sm font-medium bg-white border border-neutral-200 text-neutral-700 px-3 py-1.5 rounded-lg outline-none focus:border-neutral-400 cursor-pointer transition-colors"
        >
          <option value="all">All Priorities</option>
          <option value="high">High Only</option>
          <option value="medium">Medium Only</option>
          <option value="low">Low Only</option>
        </select>

        {(currentSearch || currentPriority !== "all") && (
          <button
            onClick={handleClear}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/50 rounded-lg transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}