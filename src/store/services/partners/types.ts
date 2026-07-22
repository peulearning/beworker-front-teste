import type { PaginationParams } from '../types';

export type UserRole = 'ROOT' | 'PARTNER';
export type PartnerStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'BLOCKED';

export type Partner = {
  id: string;
  name: string;
  email: string;
  code?: string;
  status: PartnerStatus;
  role: UserRole;
  createdAt: string;
  lastAccessAt?: string;
  ordersCount?: number;
  totalSales?: number;
};

export type GetPartnersParams = PaginationParams & {
  search?: string;
  status?: PartnerStatus;
};

export type UpdatePartnerStatusDTO = {
  id: string;
  status: PartnerStatus;
};

export type CreateInviteResponse = {
  codeIntern?: string;
  message?: string;
  code: string;
};

export type ValidateInviteResponse = {
  valid: boolean;
  email?: string;
  code: string;
};