import React, { useState, useRef, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0); // time in seconds
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);
  const lapEndRef = useRef(null); // for auto-scroll

  // Helper to format time as HH:MM:SS
  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const hDisplay = String(hrs).padStart(2, "0");
    const mDisplay = String(mins).padStart(2, "0");
    const sDisplay = String(secs).padStart(2, "0");

    return `${hDisplay}:${mDisplay}:${sDisplay}`;
  };

  // Start the stopwatch
  const start = () => {
    if (!running) {
      setRunning(true);
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
  };

  // Stop the stopwatch
  const stop = () => {
    if (running) {
      clearInterval(intervalRef.current);
      setRunning(false);
    }
  };

  // Reset the stopwatch
  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setTime(0);
    setLaps([]);
  };

  // Add a lap
  const addLap = () => {
    setLaps([...laps, time]);
  };

  // Remove a lap
  const removeLap = (index) => {
    setLaps(laps.filter((_, i) => i !== index));
  };

  // Auto-scroll when laps change
  useEffect(() => {
    if (lapEndRef.current) {
      lapEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [laps]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Stopwatch</h1>
      <h2>{formatTime(time)}</h2>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={start} disabled={running}>Start</button>
        <button onClick={stop} disabled={!running}>Stop</button>
        <button onClick={reset}>Reset</button>
        <button onClick={addLap} disabled={!running}>Lap</button>
      </div>

      <div style={{ maxHeight: "200px", overflowY: "auto", border: "1px solid black", padding: "10px", margin: "0 auto", width: "250px" }}>
        <h3>Laps</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {laps.map((lap, index) => (
            <li key={index}>
              Lap {index + 1}: {formatTime(lap)}{" "}
              <button onClick={() => removeLap(index)}>❌</button>
            </li>
          ))}
        </ul>
        {/* Invisible marker for auto-scroll */}
        <div ref={lapEndRef} />
      </div>
    </div>
  );
}

export default Stopwatch;
