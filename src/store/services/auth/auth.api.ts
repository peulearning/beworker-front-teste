import { setSession } from '@/store/slices';
import { api } from '../api/base-api';
import type { Session, SignInDto, SignInResponse, SignUpDto } from './auth.types';

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSession: builder.query<Session, void>({
      query: () => ({
        url: '/auth/session',
        method: 'POST',
      }),
      providesTags: [{ type: 'Auth', id: 'SESSION' }],
    }),

    signIn: builder.mutation<SignInResponse, SignInDto>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.token) {
            dispatch(setSession({ user: data.user, token: data.token }));
          }
        } catch {}
      },
    }),

    signUp: builder.mutation<SignInResponse, SignUpDto>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth','Partners'],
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