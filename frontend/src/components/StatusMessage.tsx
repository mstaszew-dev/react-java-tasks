interface StatusMessageProps {
  message: string;
  variant?: 'error' | 'info';
}

export function StatusMessage({
  message,
  variant = 'info',
}: StatusMessageProps) {
  return (
    <p className={`status-message status-message--${variant}`} role="status">
      {message}
    </p>
  );
}
