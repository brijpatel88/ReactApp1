// src/components/SessionList.tsx

import type { FocusSession } from '../models/focus';
import { formatDuration } from '../models/focus';

interface SessionListProps {
  sessions: FocusSession[];
}

/** SessionList component for displaying a list of completed focus sessions */
export function SessionList({ sessions }: SessionListProps) {
  return (
    <section className="sessionCard">
      <h2 className="sessionTitle">Focus Session History</h2>

      {sessions.length === 0 ? (
        <p className="empty">No Completed sessions yet. Start one if you like!</p>
      ) : (
        <ul className="sessionList">
          {sessions.map((s) => (
            <li className="sessionItem" key={s.id}>
              <div className="sessionTask">{s.taskName}</div>
              <div className="sessionMeta">
              Duration: <strong>{s.durationSeconds}s</strong>{' '}
              <span className="muted">({formatDuration(s.durationSeconds)})</span>
            </div>
          </li>
        ))}
      </ul>
      )}
    </section>
  );
}

export default SessionList;