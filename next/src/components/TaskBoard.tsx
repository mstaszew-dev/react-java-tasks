'use client';

import { Header } from '@/components/Header';
import { SignOutButton } from '@/components/SignOutButton';
import { StatusMessage } from '@/components/StatusMessage';
import { TaskForm } from '@/components/TaskForm';
import { TaskList } from '@/components/TaskList';
import { useTasks } from '@/hooks/useTasks';

interface TaskBoardProps {
  userName?: string | null;
}

export function TaskBoard({ userName }: TaskBoardProps) {
  const { tasks, loading, error, addTask, toggleTask, removeTask } = useTasks();
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="app-shell">
      <Header
        total={tasks.length}
        completed={completedCount}
        userName={userName}
        signOutSlot={<SignOutButton />}
      />
      <TaskForm onSubmit={addTask} />
      {loading && <StatusMessage message="Loading your tasks..." />}
      {error && <StatusMessage message={error} variant="error" />}
      {!loading && (
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={removeTask}
        />
      )}
    </main>
  );
}
