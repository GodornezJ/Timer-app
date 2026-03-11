import { useEffect } from "react";

export default function TimerCard({ timer, updateTimer, deleteTimer }) {

  useEffect(() => {
    let interval;

    if (timer.status === "Playing") {
      interval = setInterval(() => {
        if (timer.remaining > 0) {
          updateTimer(timer.id, timer.remaining - 1);
        } else {
          updateTimer(timer.id, 0, "Finished");
        }
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="timer-card">

      <h2>{formatTime(timer.remaining)}</h2>

      <button onClick={() => updateTimer(timer.id, timer.remaining, "Playing")}>
        ▶
      </button>

      <button onClick={() => updateTimer(timer.id, timer.remaining, "Paused")}>
        ⏸
      </button>

      <button onClick={() => updateTimer(timer.id, timer.seconds, "Paused")}>
        ⏹
      </button>

      <button onClick={() => deleteTimer(timer.id)}>
        🗑
      </button>

      <p>{timer.description}</p>
      <small>Status: {timer.status}</small>

    </div>
  );
}