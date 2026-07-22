import cookies from 'js-cookie';

import { appConfig } from '@/config/app-config';

const COOKIE_OPTIONS = {
  expires: 7,
  path: '/',
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
};

const ROLE_COOKIE_KEY = 'user_role';

export function getAuthCookie(): string | undefined {
  return cookies.get(appConfig.token);
}

export function setAuthCookie(token: string, role?: string): void {
  cookies.set(appConfig.token, token, COOKIE_OPTIONS);
  if (role) {
    cookies.set(ROLE_COOKIE_KEY, role, COOKIE_OPTIONS);
  }
}

export function removeAuthCookie(): void {
  cookies.remove(appConfig.token, { path: '/' });
  cookies.remove(ROLE_COOKIE_KEY, { path: '/' });
}