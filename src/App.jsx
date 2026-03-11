import { useState, useEffect } from "react";
import "./App.css";

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export default function App() {
  const [timers, setTimers] = useState([]);
  const [seconds, setSeconds] = useState(90);
  const [description, setDescription] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prev) =>
        prev.map((t) => {
          if (t.status === "playing" && t.remaining > 0) {
            return { ...t, remaining: t.remaining - 1 };
          }
          if (t.remaining === 0 && t.status === "playing") {
            return { ...t, status: "finished" };
          }
          return t;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function addTimer() {
    const newTimer = {
      id: Date.now(),
      total: Number(seconds),
      remaining: Number(seconds),
      description,
      status: "paused",
    };

    setTimers([...timers, newTimer]);
    setDescription("");
  }

  function toggleTimer(id) {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "playing" ? "paused" : "playing" }
          : t
      )
    );
  }

  function stopTimer(id) {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, remaining: t.total, status: "paused" } : t
      )
    );
  }

  function deleteTimer(id) {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="container">
      <h1>Timers</h1>

      <div className="card">
        <h3>Create Timer</h3>

        <label>Seconds</label>
        <input
          type="number"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="buttons">
          <button className="save" onClick={addTimer}>
            Save
          </button>
          <button onClick={() => setDescription("")}>Clear</button>
        </div>
      </div>

      <div className="timer-grid">
        {timers.map((t) => (
          <div key={t.id} className="timer-card">
            <h2>{formatTime(t.remaining)}</h2>

            <div className="controls">
              <button className="play" onClick={() => toggleTimer(t.id)}>
                ⏯
              </button>

              <button className="stop" onClick={() => stopTimer(t.id)}>
                ⏹
              </button>

              <button onClick={() => deleteTimer(t.id)}>🗑</button>
            </div>

            <p>{t.description}</p>
            <small>Status: {t.status}</small>
          </div>
        ))}
      </div>
    </div>
  );
}