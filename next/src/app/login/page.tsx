'use client';

import { useActionState } from 'react';
import { loginAction } from '@/actions/auth';
import { DEMO_USER } from '@/lib/users';

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <main className="login-shell">
      <section className="login-card">
        <p className="eyebrow">Auth.js</p>
        <h1>Sign in</h1>
        <p className="subtitle">
          Demo credentials: <code>{DEMO_USER.email}</code> /{' '}
          <code>{DEMO_USER.password}</code>
        </p>

        <form action={formAction} className="login-form">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            defaultValue={DEMO_USER.email}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            defaultValue={DEMO_USER.password}
            required
          />

          {state?.error && (
            <p className="status-message status-message--error" role="alert">
              {state.error}
            </p>
          )}

          <button type="submit" disabled={pending}>
            {pending ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </section>
    </main>
  );
}
