import type { CreateTaskPayload, Task } from '../types/Task';

const API_BASE = '/api/tasks';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch(API_BASE);
  return handleResponse<Task[]>(response);
}

export async function createTask(payload: CreateTaskPayload): Promise<Task> {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse<Task>(response);
}

export async function toggleTask(id: number): Promise<Task> {
  const response = await fetch(`${API_BASE}/${id}/toggle`, { method: 'PATCH' });
  return handleResponse<Task>(response);
}

export async function deleteTask(id: number): Promise<void> {
  const response = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  return handleResponse<void>(response);
}
