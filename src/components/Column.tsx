import { Column as ColumnType, Task } from '../types/kanban';
import { TaskCard } from './TaskCard';
import { AddTask } from './AddTask';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onAddTask: (title: string, description?: string) => void;
  onDeleteTask: (taskId: string) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  isDragOver: boolean;
}

export function Column({
  column,
  tasks,
  onAddTask,
  onDeleteTask,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  isDragOver,
}: ColumnProps) {
  return (
    <div className="flex flex-col bg-card/60 backdrop-blur-sm rounded-2xl p-5 min-h-[500px] w-full md:w-80 flex-shrink-0 border border-border/50 shadow-lg">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-foreground tracking-tight">{column.title}</h2>
        <span className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
          {tasks.length}
        </span>
      </div>

      <div
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={`flex-1 transition-all duration-300 rounded-xl ${
          isDragOver ? 'bg-gradient-to-br from-primary/10 to-primary/5 ring-2 ring-primary/40 shadow-glow' : ''
        }`}
      >
        <div className="space-y-0">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))}
        </div>
      </div>

      <div className="mt-3">
        <AddTask onAddTask={onAddTask} />
      </div>
    </div>
  );
}
