import { useState } from 'react';
import { useKanbanBoard } from '../hooks/useKanbanBoard';
import { Column } from './Column';
import { ColumnId } from '../types/kanban';
import { Trash2 } from 'lucide-react';

export function KanbanBoard() {
  const { board, addTask, deleteTask, moveTask, clearBoard } = useKanbanBoard();
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<ColumnId | null>(null);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverColumnId(null);
  };

  const handleDragOver = (e: React.DragEvent, columnId: ColumnId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumnId(columnId);
  };

  const handleDrop = (e: React.DragEvent, destinationColumnId: ColumnId) => {
    e.preventDefault();
    
    if (!draggedTaskId) return;

    const task = board.tasks[draggedTaskId];
    if (!task) return;

    const sourceColumnId = task.columnId;
    const destinationColumn = board.columns[destinationColumnId];
    
    // Calculate drop index (append to end of column)
    const destinationIndex = destinationColumn.taskIds.length;

    if (sourceColumnId !== destinationColumnId || destinationIndex !== destinationColumn.taskIds.indexOf(draggedTaskId)) {
      moveTask(draggedTaskId, sourceColumnId, destinationColumnId, destinationIndex);
    }

    setDragOverColumnId(null);
  };

  const handleClearBoard = () => {
    if (window.confirm('Are you sure you want to clear all tasks? This action cannot be undone.')) {
      clearBoard();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent mb-2">
              Kanban Board
            </h1>
            <p className="text-muted-foreground text-lg">Organize your tasks efficiently</p>
          </div>
          
          {Object.keys(board.tasks).length > 0 && (
            <button
              onClick={handleClearBoard}
              className="flex items-center gap-2 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors border border-destructive/20 hover:border-destructive/40"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          )}
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {board.columnOrder.map((columnId) => {
            const column = board.columns[columnId];
            const tasks = column.taskIds.map((taskId) => board.tasks[taskId]).filter(Boolean);

            return (
              <Column
                key={column.id}
                column={column}
                tasks={tasks}
                onAddTask={(title, description) => addTask(columnId, title, description)}
                onDeleteTask={deleteTask}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, columnId)}
                onDrop={(e) => handleDrop(e, columnId)}
                isDragOver={dragOverColumnId === columnId}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
