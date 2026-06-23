import { logoutAction } from '@/actions/auth';

export function SignOutButton() {
  return (
    <form action={logoutAction}>
      <button type="submit" className="sign-out-button">
        Sign out
      </button>
    </form>
  );
}
