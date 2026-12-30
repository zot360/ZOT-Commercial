export interface Session {
  user: { id: string; email: string; role: 'customer' | 'seller' };
  token: string;
}

export async function signIn(email: string, password: string, role: 'customer' | 'seller'): Promise<Session> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, role }),
  });
  if (!res.ok) throw new Error('Identifiants invalides');
  return res.json();
}

export async function signOut(): Promise<void> {
  await fetch('/api/auth/logout', { method: 'POST' });
}

export function useSession(): Session | null {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem('zot_session');
  return raw ? JSON.parse(raw) : null;
}
