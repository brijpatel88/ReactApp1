// src/App.tsx
import { useState, useEffect, useMemo, useRef } from 'react'

import './App.css'
import { FocusControls } from './components/FocusControls'
import { TimerDisplay } from './components/TimerDisplay'
import { SessionList } from './components/SessionList'
import type { FocusSession } from './models/focus'
import { formatDuration } from './models/focus'

/** 
 * App
 * Main component for the Focus Tracker app.
 */

export default function App() {

  // Controlled input field for task name type by the user
  const [taskInput, setTaskInput] = useState<string>('')

  // Indicates whether a focus session is currently running
  const [isRunning, setIsRunning] = useState<boolean>(false)
  
  // Elapsed seconds for the current focus session
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0)

  // The task name that was started lock in when the session starts
  const [activeTaskName, setActiveTaskName] = useState<string>('')

  // complete session log
  const [sessions, setSessions] = useState<FocusSession[]>([])

  // ref holds the start time in ms without causing re-renders when it changes
  const startTimeRef = useRef<number | null>(null); 

  // derived state for total focus time, calculated from sessions but show good useMemo example
  const totalFocusTime = useMemo(() => {
    return sessions.reduce((sum, s) => sum + s.durationSeconds, 0);
  }, [sessions]);

  function startSession() {
    const trimmed = taskInput.trim();
    if (!trimmed) return; // guard against empty task names

    // start timer
    setIsRunning(true);
    setActiveTaskName(trimmed);
    // reset elapsed time and record start time
    setSecondsElapsed(0);
    startTimeRef.current = Date.now();
  }

  /**
   * Stops the current session, saves it to history,
   * and resets the timer and active task.
   */
  function stopSession() {
    if (!isRunning || startTimeRef.current === null) return; // guard against stopping when not running

    const endAt = Date.now();
    const durationSeconds = Math.floor((endAt - startTimeRef.current) / 1000);

    const newSession: FocusSession = {
      id: crypto.randomUUID(),
      taskName: activeTaskName,
      durationSeconds,
      startAt: startTimeRef.current,
      endAt,
    };

    setSessions((prev) => [newSession, ...prev]);
    setIsRunning(false);
    setSecondsElapsed(0);
    setTaskInput('');
    setActiveTaskName('');
    startTimeRef.current = null;
  }

  /**
   * Updates the live timer every second while running.
   */
  useEffect(() => {
    if (!isRunning || startTimeRef.current === null) return;

    const intervalId = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - startTimeRef.current!) / 1000);
      setSecondsElapsed(elapsed);
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isRunning]);
  
  return (
    <main className="app">
      <h1 className="appTitle">Focus Tracker</h1>
      <p className="appSubtitle">Track your focus sessions throughout the day.</p>

      <FocusControls
        taskInput={taskInput}
        isRunning={isRunning}
        onTaskChange={setTaskInput}
        onStart={startSession}
        onStop={stopSession}
      />

      <div className="startGrid">

      <section className="summaryCard">
        <h2>Total Focus Time</h2>
        <p className="summaryValue">{formatDuration(totalFocusTime)}</p>
        <span className="summaryHint">All completed sessions combined</span>
      </section>
      <TimerDisplay seconds={secondsElapsed} isRunning={isRunning} />
      </div>
      <SessionList sessions={sessions} />
    </main>
  );
}



