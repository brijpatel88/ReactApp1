// src/models/focus.ts

/** FocusSession represents one completed focus session
 * Demonstrates the structure of a focus session object, which includes an id, name, and description. This interface can be used to type-check focus session data throughout the application.
 */
export interface FocusSession {
  id: string;              // Unique identifier for the focus session
  taskName: string;        // Name of the task associated with the focus session
  durationSeconds: number; // Duration of the focus session in seconds
  startAt: number;         // Timestamp when the focus session started
  endAt: number;           // Timestamp when the focus session ended
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}
