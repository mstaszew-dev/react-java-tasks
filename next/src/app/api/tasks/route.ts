import { auth } from '@/auth';
import { NextResponse } from 'next/server';
import { createTask, listTasks } from '@/lib/taskService';

async function requireUserId(): Promise<string | NextResponse> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return userId;
}

export async function GET() {
  const userId = await requireUserId();
  if (userId instanceof NextResponse) {
    return userId;
  }
  return NextResponse.json(listTasks(userId));
}

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (userId instanceof NextResponse) {
    return userId;
  }

  let body: { title?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const title = body.title?.trim();
  if (!title) {
    return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  }
  if (title.length > 200) {
    return NextResponse.json(
      { error: 'Title must be at most 200 characters' },
      { status: 400 },
    );
  }

  const task = createTask(userId, title);
  return NextResponse.json(task, { status: 201 });
}
