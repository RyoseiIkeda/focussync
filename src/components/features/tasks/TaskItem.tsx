import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Task } from "../../../types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
};

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  return (
    <li className="rounded border border-slate-700 bg-slate-800/80 p-3">
      <div className="flex items-start gap-2">
        <input checked={task.completed} onChange={() => onToggle(task.id)} type="checkbox" className="mt-1" />
        <div className="flex-1">
          {isEditing ? (
            <div className="flex gap-2">
              <input
                value={draftTitle}
                onChange={(event) => setDraftTitle(event.target.value)}
                className="flex-1 rounded border border-slate-600 bg-slate-900 px-2 py-1 text-slate-100"
              />
              <button
                className="rounded bg-cyan-600 px-2 py-1 text-xs font-medium"
                onClick={() => {
                  const trimmed = draftTitle.trim();
                  if (!trimmed) return;
                  onEdit(task.id, trimmed);
                  setIsEditing(false);
                }}
              >
                保存
              </button>
            </div>
          ) : (
            <p className={task.completed ? "text-slate-500 line-through" : "text-slate-100"}>{task.title}</p>
          )}
          <p className="mt-1 text-xs text-slate-500">
            作成日: {new Date(task.createdAt).toLocaleString("ja-JP")}
          </p>
        </div>
        <div className="flex gap-1">
          <button className="rounded p-1 text-cyan-300 hover:bg-slate-700" onClick={() => setIsEditing((v) => !v)}>
            <Pencil size={16} />
          </button>
          <button className="rounded p-1 text-rose-300 hover:bg-slate-700" onClick={() => onDelete(task.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </li>
  );
}
