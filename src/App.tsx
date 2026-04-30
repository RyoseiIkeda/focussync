import { useMemo, useState } from "react";
import { PomodoroTimer } from "./components/features/timer/PomodoroTimer";
import { TaskFilterTabs } from "./components/features/tasks/TaskFilterTabs";
import { TaskInput } from "./components/features/tasks/TaskInput";
import { TaskList } from "./components/features/tasks/TaskList";
import { Header } from "./components/layout/Header";
import { MainLayout } from "./components/layout/MainLayout";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Task, TaskFilter } from "./types";

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("focussync.tasks", []);
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("all");

  const counts = useMemo(() => {
    const active = tasks.filter((t) => !t.completed).length;
    return {
      all: tasks.length,
      active,
      completed: tasks.length - active,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (taskFilter === "active") return tasks.filter((t) => !t.completed);
    if (taskFilter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, taskFilter]);

  const emptyFilteredMessage =
    tasks.length > 0 && filteredTasks.length === 0
      ? "この表示に該当するタスクはありません。"
      : undefined;

  const addTask = (title: string) => {
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const editTask = (id: string, title: string) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, title } : task)));
  };

  return (
    <>
      <div className="mx-auto max-w-4xl p-4 sm:p-6">
        <Header />
      </div>
      <MainLayout>
        <PomodoroTimer />
        <section className="rounded-xl border border-slate-700 bg-slate-900/70 p-5 backdrop-blur">
          <h2 className="text-xl font-semibold text-slate-100">タスク管理</h2>
          <p className="mt-1 text-sm text-slate-400">追加・編集・完了・削除をローカル保存します</p>
          <div className="mt-4">
            <TaskInput onAddTask={addTask} />
            <TaskFilterTabs value={taskFilter} onChange={setTaskFilter} counts={counts} />
            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
              emptyFilteredMessage={emptyFilteredMessage}
            />
          </div>
        </section>
      </MainLayout>
    </>
  );
}

export default App;
