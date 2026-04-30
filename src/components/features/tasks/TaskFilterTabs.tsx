import type { TaskFilter } from "../../../types";

type TaskFilterTabsProps = {
  value: TaskFilter;
  onChange: (filter: TaskFilter) => void;
  counts: { all: number; active: number; completed: number };
};

const tabs: { id: TaskFilter; label: string }[] = [
  { id: "all", label: "すべて" },
  { id: "active", label: "未完了" },
  { id: "completed", label: "完了" },
];

export function TaskFilterTabs({ value, onChange, counts }: TaskFilterTabsProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="タスクの表示切替">
      {tabs.map(({ id, label }) => {
        const count = counts[id];
        const selected = value === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              selected
                ? "bg-cyan-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
            onClick={() => onChange(id)}
          >
            {label}
            <span className="ml-1.5 tabular-nums text-xs opacity-80">({count})</span>
          </button>
        );
      })}
    </div>
  );
}
