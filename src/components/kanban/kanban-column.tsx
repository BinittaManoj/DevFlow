"use client";

import { useState } from "react";
import { ColumnId, Task } from "@/types/kanban";
import { TaskCard } from "./task-card";
import { Plus, X } from "lucide-react";
import { useBoardStore } from "@/store/board-store";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

interface KanbanColumnProps {
  id: ColumnId;
  title: string;
  tasks: Task[];
}

export function KanbanColumn({ id, title, tasks }: KanbanColumnProps) {
  const addTask = useBoardStore((state) => state.addTask);
  const [isAdding, setIsAdding] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("medium");

  const { setNodeRef } = useDroppable({
    id,
    data: {
      type: "Column",
    },
  });

  const taskIds = tasks.map((t) => t.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addTask(taskTitle.trim(), id, priority);
    setTaskTitle("");
    setIsAdding(false);
  };

  return (
    <div
      ref={setNodeRef}
      className="flex flex-col w-full min-w-[280px] bg-neutral-50/80 border border-neutral-200/60 p-4 rounded-2xl h-fit max-h-[calc(100vh-14rem)]"
    >
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-neutral-700 text-sm tracking-tight">{title}</h3>
          <span className="text-xs bg-neutral-200 text-neutral-600 font-bold px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto pr-1 pb-2 flex-1">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>

      {isAdding ? (
        <form onSubmit={handleSubmit} className="bg-white p-3 rounded-xl border border-neutral-200 mt-2 space-y-3 shadow-sm">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="w-full text-sm outline-none border-b border-neutral-100 pb-1 font-medium text-neutral-800 placeholder-neutral-400"
            autoFocus
          />
          <div className="flex items-center justify-between">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Task["priority"])}
              className="text-xs font-medium bg-neutral-50 border border-neutral-200 text-neutral-600 p-1 rounded outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="p-1 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 rounded"
              >
                <X className="h-4 w-4" />
              </button>
              <button
                type="submit"
                className="bg-neutral-900 text-white text-xs font-semibold px-2.5 py-1 rounded hover:bg-neutral-800 transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center justify-center gap-2 mt-2 w-full py-2 border border-dashed border-neutral-300 rounded-xl text-xs font-medium text-neutral-500 hover:bg-white hover:border-neutral-400 hover:text-neutral-700 transition-all"
        >
          <Plus className="h-3.5 w-3.5" />
          Add a task
        </button>
      )}
    </div>
  );
}