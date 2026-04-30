import { AlarmClockCheck } from "lucide-react";

export function Header() {
  return (
    <header className="mb-6 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 backdrop-blur">
      <AlarmClockCheck className="text-cyan-300" />
      <div>
        <h1 className="text-lg font-bold text-slate-100">FocusSync</h1>
        <p className="text-sm text-slate-400">ローカル完結型ポモドーロ＆タスク管理</p>
      </div>
    </header>
  );
}
