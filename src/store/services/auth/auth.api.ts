// src/store/services/auth/auth.api.ts

import { setAuthCookie } from '@/lib/auth/client-auth-cookie';
import { setSession } from '@/store/slices';
import { api } from '../api/base-api';
import type { Session, SignInDto, SignInResponse, SignUpDto } from './auth.types';

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // 🟢 POST /auth/session - Requer o Bearer Token no cabeçalho
    getSession: builder.query<Session, void>({
      query: () => ({
        url: '/auth/sessions',
        method: 'POST',
      }),
      providesTags: [{ type: 'Auth', id: 'SESSION' }],
    }),

    // 🔑 POST /auth/login - NÃO envia o token antigo
    signIn: builder.mutation<SignInResponse, SignInDto>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      extraOptions: { skipAuth: true }, // Impede de mandar token antigo no header
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.token) {
            // 1. Grava no Cookie para o middleware.ts (TASK-004) conseguir ler
            setAuthCookie(data.token, data.user?.platformRole);

            // 2. Grava na Store do Redux
            dispatch(setSession({ user: data.user, token: data.token }));
          }
        } catch {}
      },
    }),

    // 📝 POST /users
    signUp: builder.mutation<SignInResponse, SignUpDto>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
      extraOptions: { skipAuth: true },
      invalidatesTags: ['Auth', 'Partners'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetSessionQuery,
  useLazyGetSessionQuery,
  useSignInMutation,
  useSignUpMutation,
} = authApi;