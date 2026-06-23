export interface DemoUser {
  id: string;
  email: string;
  name: string;
  password: string;
}

/** Demo-only credentials. Do not use plain passwords in production. */
export const DEMO_USER: DemoUser = {
  id: '1',
  email: 'demo@example.com',
  name: 'Demo User',
  password: 'password123',
};

export function verifyUser(
  email: string,
  password: string,
): { id: string; email: string; name: string } | null {
  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    return {
      id: DEMO_USER.id,
      email: DEMO_USER.email,
      name: DEMO_USER.name,
    };
  }
  return null;
}
