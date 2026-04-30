import { useCallback, useEffect, useMemo, useState } from "react";
import { playChime } from "../utils/playChime";
import { useLocalStorage } from "./useLocalStorage";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

type Mode = "focus" | "break";

export function useTimer() {
  const [mode, setMode] = useLocalStorage<Mode>("focussync.mode", "focus");
  const [remainingSeconds, setRemainingSeconds] = useLocalStorage<number>(
    "focussync.remainingSeconds",
    FOCUS_SECONDS,
  );
  const [isRunning, setIsRunning] = useState(false);

  const defaultSeconds = useMemo(
    () => (mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS),
    [mode],
  );

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          const nextMode = mode === "focus" ? "break" : "focus";
          setMode(nextMode);
          setIsRunning(false);

          playChime();

          if ("Notification" in window && Notification.permission === "granted") {
            new Notification("FocusSync", {
              body: nextMode === "focus" ? "集中タイム開始！" : "休憩タイムです。",
            });
          }

          return nextMode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
        }

        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isRunning, mode, setMode, setRemainingSeconds]);

  const start = useCallback(() => {
    setIsRunning(true);
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
  }, []);

  const pause = useCallback(() => setIsRunning(false), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setRemainingSeconds(defaultSeconds);
  }, [defaultSeconds, setRemainingSeconds]);

  const toggleMode = useCallback(() => {
    setIsRunning(false);
    setMode((prev) => {
      const next = prev === "focus" ? "break" : "focus";
      setRemainingSeconds(next === "focus" ? FOCUS_SECONDS : BREAK_SECONDS);
      return next;
    });
  }, [setMode, setRemainingSeconds]);

  return {
    mode,
    isRunning,
    remainingSeconds,
    start,
    pause,
    reset,
    toggleMode,
  };
}
