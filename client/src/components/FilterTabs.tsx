import { useTaskContext } from '@/contexts/TaskContext';
import { TaskFilter } from '@/types/task';
import { Button } from '@/components/ui/button';

const filters: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'All Tasks' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function FilterTabs() {
  const { filter, setFilter } = useTaskContext();

  return (
    <div className="flex gap-2 p-4 border-b border-border bg-background">
      {filters.map(({ value, label }) => (
        <Button
          key={value}
          variant={filter === value ? 'default' : 'outline'}
          onClick={() => setFilter(value)}
          className={filter === value ? 'bg-primary text-primary-foreground' : ''}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
