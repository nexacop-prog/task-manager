import { TaskProvider } from '@/contexts/TaskContext';
import { TaskStats } from '@/components/TaskStats';
import { FilterTabs } from '@/components/FilterTabs';
import { TaskList } from '@/components/TaskList';
import { AddTaskForm } from '@/components/AddTaskForm';
import { CheckCircle2 } from 'lucide-react';

/**
 * Modern Minimalist Task Manager
 * Design Philosophy: Clean, focused interface with emerald green accents
 * Layout: Asymmetric two-column (stats panel + task list)
 */
export default function Home() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">Task Manager</h1>
            </div>
            <p className="text-muted-foreground">Stay focused. Get things done.</p>
          </div>
        </header>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4">
            {/* Sidebar: Stats Panel */}
            <div className="lg:col-span-1">
              <div className="sticky top-4 bg-background rounded-lg border border-border overflow-hidden shadow-sm">
                <TaskStats />
              </div>
            </div>

            {/* Main: Task List */}
            <div className="lg:col-span-2">
              <div className="bg-background rounded-lg border border-border overflow-hidden shadow-sm">
                <FilterTabs />
                <TaskList />
              </div>
            </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <AddTaskForm />
      </div>
    </TaskProvider>
  );
}
