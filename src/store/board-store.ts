import { create } from "zustand";
import { Task, ColumnId } from "@/types/kanban";
import { 
  saveTaskToServerAction, 
  deleteTaskFromServerAction, 
  moveTaskOnServerAction 
} from "@/app/actions/kanban-actions";

interface BoardState {
  tasks: Task[];
  addTask: (title: string, columnId: ColumnId, priority: Task["priority"]) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  moveTask: (taskId: string, targetColumnId: ColumnId) => Promise<void>;
}

const initialTasks: Task[] = [
  { id: "1", columnId: "todo", title: "Configure project layout", priority: "medium", tags: ["Setup"] },
  { id: "2", columnId: "todo", title: "Integrate Clerk security", priority: "high", tags: ["Auth"] },
  { id: "3", columnId: "inprogress", title: "Build dynamic sidebar engine", priority: "low", tags: ["UI"] },
];

export const useBoardStore = create<BoardState>((set, get) => ({
  tasks: initialTasks,

  addTask: async (title, columnId, priority) => {
    const response = await saveTaskToServerAction(title, columnId, priority);
    if (response.success && response.task) {
      set((state) => ({
        tasks: [...state.tasks, response.task as Task]
      }));
    }
  },

  deleteTask: async (id) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id)
    }));

    try {
      const response = await deleteTaskFromServerAction(id);
      if (!response.success) throw new Error();
    } catch {
      alert("Failed to sync deletion with server.");
    }
  },

  moveTask: async (taskId, targetColumnId) => {
    const previousTasks = get().tasks;

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, columnId: targetColumnId } : task
      )
    }));

    try {
      const response = await moveTaskOnServerAction(taskId, targetColumnId);
      if (!response.success) throw new Error();
    } catch {
      set({ tasks: previousTasks });
      alert("Server sync failed. Rolling back layout position.");
    }
  }
}));