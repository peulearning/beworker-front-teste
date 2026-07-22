import { api } from '../api/base-api';
import type { CreateInviteResponse, ValidateInviteResponse } from '../partners/types';

export const invitationsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Gerar convite (Apenas ROOT)
    createInvite: builder.mutation<CreateInviteResponse, void>({
      query: () => ({
        url: '/users/invite',
        method: 'POST',
      }),
      invalidatesTags: ['Invitations', 'Partners'],
    }),

    // 2. Validar código de convite (Público)
    validateInvite: builder.query<ValidateInviteResponse, string>({
      query: (code) => ({
        url: `/users/invite/${code}`,
        method: 'GET',
        extraOptions: { skipAuth: true }, // Não exige token por ser rota pública
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useCreateInviteMutation, useValidateInviteQuery, useLazyValidateInviteQuery } =
  invitationsApi;