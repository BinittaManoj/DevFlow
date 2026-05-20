'use server'

import { ColumnId, Task } from "@/types/kanban"

export async function saveTaskToServerAction(title: string, columnId: ColumnId, priority: Task["priority"]) {
  await new Promise((resolve) => setTimeout(resolve, 300))

  return {
    success: true,
    task: {
      id: Math.random().toString(36).substring(2, 9),
      columnId,
      title,
      priority,
      tags: ["ServerSynced"]
    }
  }
}

export async function moveTaskOnServerAction(taskId: string, targetColumnId: ColumnId) {
  await new Promise((resolve) => setTimeout(resolve, 150))
  return { success: true, taskId, targetColumnId }
}

export async function deleteTaskFromServerAction(taskId: string) {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return { success: true, taskId }
}