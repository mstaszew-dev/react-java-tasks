import { auth } from '@/auth';
import { TaskBoard } from '@/components/TaskBoard';

export default async function HomePage() {
  const session = await auth();

  return <TaskBoard userName={session?.user?.name ?? session?.user?.email} />;
}
