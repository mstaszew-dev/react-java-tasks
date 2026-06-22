import { Header } from './components/Header';
import { StatusMessage } from './components/StatusMessage';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { useTasks } from './hooks/useTasks';
import './App.css';

function App() {
  const { tasks, loading, error, addTask, toggleTask, removeTask } = useTasks();
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="app-shell">
      <Header total={tasks.length} completed={completedCount} />
      <TaskForm onSubmit={addTask} />
      {loading && <StatusMessage message="Loading tasks from the Java API..." />}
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

export default App;
