import { useTaskContext } from '@/contexts/TaskContext';
import { TaskItem } from './TaskItem';
import { CheckCircle2 } from 'lucide-react';

export function TaskList() {
  const { getFilteredTasks } = useTaskContext();
  const tasks = getFilteredTasks();

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle2 className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
        <p className="text-lg font-medium text-muted-foreground">No tasks yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          Click the + button to create your first task
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
