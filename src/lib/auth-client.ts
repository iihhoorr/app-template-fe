import { createAuthClient } from 'better-auth/react';

const TOKEN_KEY = 'bearer_token';

// Fallback for browsers that block third-party cookies (Safari/iOS, in-app browsers).
const readToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

const writeToken = (token: string | null): void => {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    /* storage unavailable (private mode) — cookies still apply */
  }
};

export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
  fetchOptions: {
    credentials: 'include',
    auth: {
      type: 'Bearer',
      token: () => readToken() ?? '',
    },
    onSuccess: (ctx) => {
      const token = ctx.response.headers.get('set-auth-token');
      if (token) {
        writeToken(token);
      }
    },
  },
});

export const clearAuthToken = (): void => writeToken(null);

export const { signIn, signUp, useSession } = authClient;

export const signOut: typeof authClient.signOut = async (...args) => {
  const result = await authClient.signOut(...args);
  clearAuthToken();
  return result;
};
