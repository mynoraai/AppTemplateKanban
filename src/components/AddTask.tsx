import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface AddTaskProps {
  onAddTask: (title: string, description?: string) => void;
}

export function AddTask({ onAddTask }: AddTaskProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim()) {
      onAddTask(title.trim(), description.trim() || undefined);
      setTitle('');
      setDescription('');
      setIsExpanded(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-muted-foreground hover:text-primary hover:bg-gradient-to-br hover:from-primary/10 hover:to-primary/5 rounded-xl transition-all duration-300 border-2 border-dashed border-border hover:border-primary/50 hover:shadow-md group"
      >
        <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
        <span className="text-sm font-semibold">Add Task</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gradient-to-br from-card to-card/80 border border-border/60 rounded-xl p-4 mb-3 shadow-lg backdrop-blur-sm">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title..."
        autoFocus
        className="w-full bg-background/50 border border-input rounded-lg px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
      />
      
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)..."
        rows={2}
        className="w-full bg-background/50 border border-input rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
      />
      
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary/80 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02]"
        >
          Add Task
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="px-4 py-2 hover:bg-accent rounded-lg transition-all hover:scale-105"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
