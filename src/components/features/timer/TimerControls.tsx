type TimerControlsProps = {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onToggleMode: () => void;
};

export function TimerControls({
  isRunning,
  onStart,
  onPause,
  onReset,
  onToggleMode,
}: TimerControlsProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {isRunning ? (
        <button className="rounded bg-amber-500 px-4 py-2 font-medium text-slate-900" onClick={onPause}>
          一時停止
        </button>
      ) : (
        <button className="rounded bg-emerald-500 px-4 py-2 font-medium text-slate-900" onClick={onStart}>
          開始
        </button>
      )}
      <button className="rounded bg-slate-600 px-4 py-2 font-medium text-slate-100" onClick={onReset}>
        リセット
      </button>
      <button className="rounded bg-cyan-600 px-4 py-2 font-medium text-slate-100" onClick={onToggleMode}>
        モード切替
      </button>
    </div>
  );
}
