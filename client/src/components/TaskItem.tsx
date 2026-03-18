import { Task } from '@/types/task';
import { useTaskContext } from '@/contexts/TaskContext';
import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

interface TaskItemProps {
  task: Task;
}

const priorityColors = {
  low: 'text-gray-400',
  medium: 'text-blue-500',
  high: 'text-red-500',
};

const priorityBgColors = {
  low: 'bg-gray-100',
  medium: 'bg-blue-100',
  high: 'bg-red-100',
};

export function TaskItem({ task }: TaskItemProps) {
  const { toggleTaskCompletion, deleteTask } = useTaskContext();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteTask(task.id);
  };

  const handleToggle = () => {
    toggleTaskCompletion(task.id);
  };

  return (
    <div
      className={`flex items-start gap-4 p-4 border-b border-border transition-all duration-200 hover:bg-secondary/30 group ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={handleToggle}
        className="flex-shrink-0 mt-1 text-muted-foreground hover:text-primary transition-colors"
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {task.completed ? (
          <CheckCircle2 className="w-6 h-6 text-primary" />
        ) : (
          <Circle className="w-6 h-6" />
        )}
      </button>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        <h3
          className={`text-base font-medium transition-all ${
            task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
          }`}
        >
          {task.title}
        </h3>

        {task.description && (
          <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
        )}

        <div className="flex items-center gap-2 mt-2">
          {/* Priority Badge */}
          <span
            className={`text-xs font-medium px-2 py-1 rounded ${priorityBgColors[task.priority]} ${priorityColors[task.priority]}`}
          >
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>

          {/* Due Date */}
          {task.dueDate && (
            <span className="text-xs text-muted-foreground">
              Due {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
            </span>
          )}

          {/* Created Date */}
          <span className="text-xs text-muted-foreground ml-auto">
            {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>

      {/* Delete Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleDelete}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:bg-destructive/10"
        aria-label="Delete task"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
