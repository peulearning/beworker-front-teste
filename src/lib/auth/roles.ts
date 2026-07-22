import type { User } from '@/store/services/auth/auth.types';

export const isRoot = (user?: User | null): boolean => {
  if (!user) return false;
  return user.platformRole === 'ADMIN' || user.platformRole === 'SUPER_ADMIN';
};

export const isPartner = (user?: User | null): boolean => {
  if (!user) return false;
  return user.platformRole === 'USER';
};

export const getDefaultRedirectPath = (user?: User | null): string => {
  if (isRoot(user)) return '/partners';
  if (isPartner(user)) return '/orders';
  return '/auth/sign-in';
};