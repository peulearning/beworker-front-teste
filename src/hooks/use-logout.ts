'use client';

import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/store/hooks';
import { clearSession } from '@/store/slices';
import { removeAuthCookie } from '@/lib/auth/client-auth-cookie';
import { authApi } from '@/store/services/auth/auth.api';

export function useLogout() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const logout = () => {
    // 1. Limpa o estado global no Redux
    dispatch(clearSession());

    // 2. Reseta o cache de chamadas da API
    dispatch(authApi.util.resetApiState());

    // 3. Remove o cookie de autenticação do navegador
    removeAuthCookie();

    // 4. Redireciona para a tela de login
    router.push('/sign-in');
  };

  return { logout };
}