import type { Task } from "../../../types";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  /** フィルタで0件だが全体にはタスクがあるとき */
  emptyFilteredMessage?: string;
};

export function TaskList({ tasks, onToggle, onDelete, onEdit, emptyFilteredMessage }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="mt-4 text-sm text-slate-400">
        {emptyFilteredMessage ?? "まだタスクはありません。"}
      </p>
    );
  }

  return (
    <ul className="mt-4 space-y-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </ul>
  );
}
