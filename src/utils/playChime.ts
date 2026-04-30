/** タイマー完了時の短い通知音（外部ファイル不要） */
export function playChime() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.35);
    void ctx.resume().then(() => {
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 450);
    });
  } catch {
    // オーディオ未対応・ユーザー未操作などは無視
  }
}
