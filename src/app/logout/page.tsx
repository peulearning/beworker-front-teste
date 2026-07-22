'use client';

import { useEffect } from 'react';
import { useLogout } from '@/hooks/use-logout';

export default function LogoutPage() {
  const { logout } = useLogout();

  useEffect(() => {
    logout();
  }, [logout]);

  return null;
}