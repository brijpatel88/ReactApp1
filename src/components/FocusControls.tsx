// src/components/FocusControls.tsx

import React from 'react';

interface FocusControlsProps {
 taskInput: string;
 isRunning: boolean;
 onTaskChange: (value: string) => void;
 onStart: () => void;
 onStop: () => void;
 // onReset: () => void; 
}

/** FocusControls component for managing focus session controls 
 * input + Start/Stop buttons. It receives props for the current task input, whether a session is running, and handlers for task changes and starting/stopping sessions. The component renders an input field for the task name and buttons to start or stop the focus session based on the current state.
 * event handlers are passed down from the parent component to manage the state of the focus session.
 * onChange, OnClick.
*/
export function FocusControls({ 
 taskInput, isRunning, onTaskChange, onStart, onStop }: 
 FocusControlsProps) {
  const canStart = taskInput.trim() !== '' && !isRunning;
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (canStart) {
      onStart();
    }
   }
 return (
   <form className="controls" onSubmit={handleSubmit}>
     <label className="label" htmlFor='taskName'>
      Task Name:
      </label>

      <input
        id='taskName'
        className ="input"
        type="text"
        value={taskInput}
        onChange={(e) => onTaskChange(e.target.value)}
        placeholder="Study React Hooks"
        disabled={isRunning}
      />
      <div className="buttonsRow">
        <button className="btn primary" type="submit" disabled={!canStart}>
          Start
        </button>
        <button className="btn" type="button" onClick={onStop} disabled={!isRunning}>
          Stop
        </button>
      </div>
     

    </form>
  );
 }


export default FocusControls;