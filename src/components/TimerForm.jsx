import { useState } from "react";

export default function TimerForm({ addTimer }) {
  const [seconds, setSeconds] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!seconds) return;

    addTimer({
      id: Date.now(),
      seconds: Number(seconds),
      remaining: Number(seconds),
      description,
      status: "Paused",
    });

    setSeconds("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create Timer</h3>

      <input
        type="number"
        placeholder="Seconds"
        value={seconds}
        onChange={(e) => setSeconds(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Save</button>
      <button type="button" onClick={() => {
        setSeconds("");
        setDescription("");
      }}>
        Clear
      </button>
    </form>
  );
}