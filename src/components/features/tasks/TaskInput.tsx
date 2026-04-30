import { FormEvent, useState } from "react";

type TaskInputProps = {
  onAddTask: (title: string) => void;
};

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    onAddTask(trimmed);
    setTitle("");
  };

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="flex-1 rounded border border-slate-600 bg-slate-800 px-3 py-2 text-slate-100 placeholder:text-slate-500"
        placeholder="新しいタスクを入力"
      />
      <button className="rounded bg-emerald-500 px-4 py-2 font-medium text-slate-900" type="submit">
        追加
      </button>
    </form>
  );
}
