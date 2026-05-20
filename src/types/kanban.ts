export type ColumnId = "todo" | "inprogress" | "done";

export interface Task {
  id: string;
  columnId: ColumnId;
  title: string;
  description?: string;
  priority: "low" | "medium" | "high";
  tags: string[];
}

export interface Column {
  id: ColumnId;
  title: string;
}