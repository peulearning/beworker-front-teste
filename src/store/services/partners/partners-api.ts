import { api } from '../api/base-api';
import type { PaginatedResponse } from '../types';
import type {
  GetPartnersParams,
  Partner,
  UpdatePartnerStatusDTO,
} from './types';

export const partnersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Listar Partners (com busca e paginação)
    getPartners: builder.query<PaginatedResponse<Partner>, GetPartnersParams | void>({
      query: (params) => ({
        url: '/users', // Ajuste a rota de acordo com a listagem no seu Swagger
        method: 'GET',
        params: params || {},
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Partners' as const, id })),
              { type: 'Partners', id: 'LIST' },
            ]
          : [{ type: 'Partners', id: 'LIST' }],
    }),

    // 2. Detalhes de um Partner específico
    getPartnerById: builder.query<Partner, string>({
      query: (id) => `/users/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Partners', id }],
    }),

    // 3. Alterar status do Partner (ROOT)
    updatePartnerStatus: builder.mutation<Partner, UpdatePartnerStatusDTO>({
      query: ({ id, status }) => ({
        url: `/users/${id}/status`, // ou PATCH /users/:id conforme o Swagger
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Partners', id },
        { type: 'Partners', id: 'LIST' },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPartnersQuery,
  useGetPartnerByIdQuery,
  useUpdatePartnerStatusMutation,
} = partnersApi;