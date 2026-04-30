import { useMemo } from "react";
import { useTimer } from "../../../hooks/useTimer";
import { TimerControls } from "./TimerControls";

function formatSeconds(totalSeconds: number) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function PomodoroTimer() {
  const { mode, isRunning, remainingSeconds, start, pause, reset, toggleMode } = useTimer();
  const modeLabel = useMemo(() => (mode === "focus" ? "集中" : "休憩"), [mode]);

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-900/70 p-5 backdrop-blur">
      <h2 className="text-xl font-semibold text-slate-100">ポモドーロタイマー</h2>
      <p className="mt-2 text-sm text-slate-400">現在モード: {modeLabel}</p>
      <p className="mt-3 text-5xl font-bold tracking-wider text-cyan-300">{formatSeconds(remainingSeconds)}</p>
      <TimerControls
        isRunning={isRunning}
        onStart={start}
        onPause={pause}
        onReset={reset}
        onToggleMode={toggleMode}
      />
    </section>
  );
}
