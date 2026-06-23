export interface Task {
  id: number;
  userId: string;
  title: string;
  completed: boolean;
}

export interface CreateTaskPayload {
  title: string;
}
