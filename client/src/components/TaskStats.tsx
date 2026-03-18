import { useTaskContext } from '@/contexts/TaskContext';
import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

export function TaskStats() {
  const { getTaskStats } = useTaskContext();
  const stats = getTaskStats();

  const completionPercentage = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className="bg-background border-b border-border p-6 space-y-6">
      {/* Completion Progress */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-foreground">Today's Progress</h3>
          <span className="text-2xl font-bold text-primary">{completionPercentage}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div
            className="bg-primary h-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Total Tasks */}
        <div className="flex flex-col items-center p-3 bg-secondary/50 rounded-lg">
          <ListTodo className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-bold text-foreground">{stats.total}</p>
          <p className="text-xs text-muted-foreground">Total Tasks</p>
        </div>

        {/* Active Tasks */}
        <div className="flex flex-col items-center p-3 bg-secondary/50 rounded-lg">
          <Circle className="w-5 h-5 text-blue-500 mb-2" />
          <p className="text-2xl font-bold text-foreground">{stats.active}</p>
          <p className="text-xs text-muted-foreground">Active</p>
        </div>

        {/* Completed Tasks */}
        <div className="flex flex-col items-center p-3 bg-secondary/50 rounded-lg">
          <CheckCircle2 className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-bold text-foreground">{stats.completed}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
      </div>
    </div>
  );
}
