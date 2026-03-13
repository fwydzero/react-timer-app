import React, { useState, useEffect } from "react";
import "./App.css";

function Timer({ timer, onDelete, onUpdate }) {
  useEffect(() => {
    let interval = null;

    if (timer.status === "playing" && timer.time > 0) {
      interval = setInterval(() => {
        onUpdate(timer.id, timer.time - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer.status, timer.time, onUpdate, timer.id]);

  const handlePlay = () => {
    if (timer.time > 0) {
      onUpdate(timer.id, timer.time, "playing");
    }
  };

  const handlePause = () => {
    onUpdate(timer.id, timer.time, "paused");
  };

  const handleStop = () => {
    onUpdate(timer.id, timer.initialTime, "stopped");
  };

  const getStatusColor = () => {
    switch(timer.status) {
      case 'playing': return '#4caf50';
      case 'paused': return '#ff9800';
      case 'finished': return '#f44336';
      default: return '#666';
    }
  };

  const getStatusIcon = () => {
    switch(timer.status) {
      case 'playing': return '▶️';
      case 'paused': return '⏸️';
      case 'finished': return '✅';
      default: return '⏹️';
    }
  };

  const progressPercentage = (timer.time / timer.initialTime) * 100;

  return (
    <div className={`timer-card ${timer.status}`}>
      <div className="timer-header">
        <h3>Timer #{timer.id.toString().slice(-4)}</h3>
        <span className="status-badge" style={{ backgroundColor: getStatusColor() }}>
          {getStatusIcon()} {timer.status}
        </span>
      </div>
      
      <div className="timer-display">
        <div className="time-wrapper">
          <span className="time-value">{timer.time}</span>
          <span className="time-unit">seconds</span>
        </div>
        
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${progressPercentage}%`,
              backgroundColor: getStatusColor()
            }}
          />
        </div>
      </div>

      <div className="timer-controls">
        <button 
          onClick={handlePlay} 
          className="btn play-btn"
          disabled={timer.time === 0 || timer.status === 'playing'}
        >
          <span className="btn-icon">▶</span> Play
        </button>
        <button 
          onClick={handlePause} 
          className="btn pause-btn"
          disabled={timer.status !== 'playing'}
        >
          <span className="btn-icon">⏸</span> Pause
        </button>
        <button 
          onClick={handleStop} 
          className="btn stop-btn"
          disabled={timer.status === 'stopped' || timer.status === 'finished'}
        >
          <span className="btn-icon">⏹</span> Stop
        </button>
        <button 
          onClick={() => onDelete(timer.id)} 
          className="btn delete-btn"
        >
          <span className="btn-icon">🗑</span>
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [timers, setTimers] = useState([]);
  const [input, setInput] = useState("");

  const addTimer = () => {
    if (!input || Number(input) <= 0) return;

    const newTimer = {
      id: Date.now(),
      time: Number(input),
      initialTime: Number(input),
      status: "paused",
    };

    setTimers([...timers, newTimer]);
    setInput("");
  };

  const deleteTimer = (id) => {
    setTimers(timers.filter((t) => t.id !== id));
  };

  const updateTimer = (id, newTime, newStatus) => {
    setTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;

        let status = newStatus ?? t.status;
        let time = newTime;

        if (time <= 0) {
          time = 0;
          status = "finished";
        }

        return { ...t, time, status };
      })
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTimer();
    }
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>
          <span className="header-icon">⏰</span>
          React Timer Dashboard
        </h1>
        <p className="subtitle">Manage your timers with style</p>
      </div>

      <div className="add-timer-section">
        <div className="input-group">
          <input
            type="number"
            placeholder="Enter seconds"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            min="1"
          />
          <button onClick={addTimer} className="add-btn">
            <span className="btn-icon">➕</span> Add New Timer
          </button>
        </div>
      </div>

      {timers.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⏳</div>
          <h3>No Timers Yet</h3>
          <p>Add a timer above to get started!</p>
        </div>
      ) : (
        <div className="timers-grid">
          {timers.map((timer) => (
            <Timer
              key={timer.id}
              timer={timer}
              onDelete={deleteTimer}
              onUpdate={updateTimer}
            />
          ))}
        </div>
      )}
    </div>
  );
}