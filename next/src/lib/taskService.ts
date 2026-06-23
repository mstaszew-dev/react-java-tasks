export interface Task {
  id: number;
  userId: string;
  title: string;
  completed: boolean;
}

let idSequence = 1;
const tasks: Task[] = [
  {
    id: idSequence++,
    userId: '1',
    title: 'Learn React with TypeScript',
    completed: false,
  },
  {
    id: idSequence++,
    userId: '1',
    title: 'Sign in with Auth.js',
    completed: true,
  },
];

export function listTasks(userId: string): Task[] {
  return tasks.filter((task) => task.userId === userId);
}

export function createTask(userId: string, title: string): Task {
  const task: Task = {
    id: idSequence++,
    userId,
    title: title.trim(),
    completed: false,
  };
  tasks.push(task);
  return task;
}

export function toggleTask(
  userId: string,
  taskId: number,
): Task | undefined {
  const index = tasks.findIndex(
    (task) => task.id === taskId && task.userId === userId,
  );
  if (index === -1) {
    return undefined;
  }
  const existing = tasks[index];
  const updated: Task = {
    ...existing,
    completed: !existing.completed,
  };
  tasks[index] = updated;
  return updated;
}

export function deleteTask(userId: string, taskId: number): boolean {
  const index = tasks.findIndex(
    (task) => task.id === taskId && task.userId === userId,
  );
  if (index === -1) {
    return false;
  }
  tasks.splice(index, 1);
  return true;
}
