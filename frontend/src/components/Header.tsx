interface HeaderProps {
  total: number;
  completed: number;
}

export function Header({ total, completed }: HeaderProps) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">React + TypeScript + Java</p>
        <h1>Task Board</h1>
        <p className="subtitle">
          Component-based UI backed by a Spring Boot REST API.
        </p>
      </div>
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
    </header>
  );
}
