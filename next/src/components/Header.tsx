import type { ReactNode } from 'react';

interface HeaderProps {
  total: number;
  completed: number;
  userName?: string | null;
  signOutSlot?: ReactNode;
}

export function Header({
  total,
  completed,
  userName,
  signOutSlot,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">React + Next.js + Auth.js</p>
        <h1>Task Board</h1>
        <p className="subtitle">
          Signed in as {userName ?? 'user'}. Session is stored in an HttpOnly
          cookie (CSRF-protected auth routes).
        </p>
      </div>
      <div className="header-actions">
        <div className="stats" aria-label="Task statistics">
          <div>
            <span className="stat-value">{total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div>
            <span className="stat-value">{completed}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>
        {signOutSlot}
      </div>
    </header>
  );
}
