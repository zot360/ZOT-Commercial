import * as SecureStore from 'expo-secure-store';

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  role: 'customer' | 'seller' | null;
}

export async function login(email: string, password: string, role: 'customer' | 'seller'): Promise<AuthState> {
  const res = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, role }),
  });
  if (!res.ok) throw new Error('Identifiants invalides');
  const data = await res.json();
  await SecureStore.setItemAsync('zot_token', data.token);
  return { isAuthenticated: true, token: data.token, role };
}

export async function register(
  email: string,
  password: string,
  storeName: string,
  subscriptionPlanId: string
): Promise<{ seller: unknown; status: string }> {
  const res = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/admin/sellers/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, storeName, subscriptionPlanId }),
  });
  if (!res.ok) throw new Error('Échec de l\'inscription vendeur');
  return res.json();
}

export async function logout(): Promise<void> {
  await SecureStore.deleteItemAsync('zot_token');
}
