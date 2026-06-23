'use client';

import { useCallback, useEffect, useState } from 'react';
import * as taskApi from '@/api/tasks';
import type { Task } from '@/types/Task';

interface UseTasksResult {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (title: string) => Promise<void>;
  toggleTask: (id: number) => Promise<void>;
  removeTask: (id: number) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const addTask = useCallback(async (title: string) => {
    setError(null);
    try {
      const created = await taskApi.createTask({ title });
      setTasks((current) => [...current, created]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task');
      throw err;
    }
  }, []);

  const toggleTask = useCallback(async (id: number) => {
    setError(null);
    try {
      const updated = await taskApi.toggleTask(id);
      setTasks((current) =>
        current.map((task) => (task.id === id ? updated : task)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
      throw err;
    }
  }, []);

  const removeTask = useCallback(async (id: number) => {
    setError(null);
    try {
      await taskApi.deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      throw err;
    }
  }, []);

  return { tasks, loading, error, addTask, toggleTask, removeTask, refresh };
}
