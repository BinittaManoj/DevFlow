"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { KanbanColumn } from "@/components/kanban/kanban-column";
import { BoardFilters } from "@/components/kanban/board-filters";
import { SafeHydrate } from "@/components/kanban/safe-hydrate";
import { useBoardStore } from "@/store/board-store";
import { Column, ColumnId } from "@/types/kanban";
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";

const columns: Column[] = [
  { id: "todo", title: "To Do" },
  { id: "inprogress", title: "In Progress" },
  { id: "done", title: "Done" },
];

function BoardContent() {
  const tasks = useBoardStore((state) => state.tasks);
  const moveTask = useBoardStore((state) => state.moveTask);
  const searchParams = useSearchParams();

  const searchQuery = (searchParams.get("search") || "").toLowerCase().trim();
  const priorityFilter = searchParams.get("priority") || "all";

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery) ||
      (task.description || "").toLowerCase().includes(searchQuery) ||
      task.tags.some((tag) => tag.toLowerCase().includes(searchQuery));

    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const overId = over.id as string;
    const overType = over.data.current?.type;

    if (overType === "Column") {
      moveTask(taskId, overId as ColumnId);
      return;
    }

    if (overType === "Task") {
      const targetColumnId = over.data.current?.task.columnId as ColumnId;
      moveTask(taskId, targetColumnId);
    }
  }

  return (
    <>
      <BoardFilters />
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start overflow-x-auto pb-4">
          {columns.map((col) => (
            <KanbanColumn
              key={col.id}
              id={col.id}
              title={col.title}
              tasks={filteredTasks.filter((task) => task.columnId === col.id)}
            />
          ))}
        </div>
      </DndContext>
    </>
  );
}

export default function BoardPage() {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Active Board</h1>
        <p className="text-sm text-neutral-500">Manage and move your workflow tracks in real time.</p>
      </div>

      <SafeHydrate>
        <Suspense 
          fallback={
            <div className="w-full h-48 flex items-center justify-center text-sm text-neutral-400">
              Loading workspace engines...
            </div>
          }
        >
          <BoardContent />
        </Suspense>
      </SafeHydrate>
    </div>
  );
}