/**
 * Kanban Board Data Models
 * Defines the core TypeScript interfaces for tasks and columns
 */

export type ColumnId = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  columnId: ColumnId;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Column {
  id: ColumnId;
  title: string;
  taskIds: string[];
}

export interface KanbanBoard {
  tasks: Record<string, Task>;
  columns: Record<ColumnId, Column>;
  columnOrder: ColumnId[];
}

export interface DragState {
  draggedTaskId: string | null;
  sourceColumnId: ColumnId | null;
}
