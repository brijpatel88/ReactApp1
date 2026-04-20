// src/components/TimerDisplay.tsx


import { formatDuration } from '../models/focus';

interface TimerDisplayProps {
  seconds: number;
  isRunning: boolean;
}

/** TimerDisplay component for showing the elapsed time in a focus session */
export function TimerDisplay({ seconds, isRunning }: TimerDisplayProps) {
  return (
    <section className="timeCard" aria-live='polite'>
      <div className="timerTop">
        <h2 className="timeTitle">Live Timer</h2>
        <span className={`statusDot ${isRunning ? 'on' : 'off'}`}></span>
        <span>{isRunning ? 'Running' : 'Stopped'}</span>
      </div>
      <div className="timeValue">
        {seconds}s <span className="timerPretty">({formatDuration(seconds)})</span>
      </div>
    </section>
  );
}

export default TimerDisplay;