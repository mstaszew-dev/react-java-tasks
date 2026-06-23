'use client';

import { useState, type FormEvent } from 'react';

interface TaskFormProps {
  onSubmit: (title: string) => Promise<void>;
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(trimmed);
      setTitle('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-title" className="sr-only">
        Task title
      </label>
      <input
        id="task-title"
        name="title"
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={200}
        disabled={submitting}
      />
      <button type="submit" disabled={submitting || title.trim().length === 0}>
        {submitting ? 'Adding...' : 'Add task'}
      </button>
    </form>
  );
}
