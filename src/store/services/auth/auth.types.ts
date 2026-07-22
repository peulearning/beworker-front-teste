export type User = {
  id: string;
  code: string;
  name: string;
  email: string;
  document: string | null;
  documentType: string | null;
  isActive: boolean;
  emailVerified: boolean;
  platformRole: 'USER' | 'ADMIN' | 'SUPER_ADMIN';
  logins: number;
  lastLoginAt: string | null;
  language: 'PT_BR' | 'EN_US';
  phone: string;
  avatar: string | null;
  address: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Session = {
  user: User;
  token: string;
} | null;

// TODO: Remove this type if not needed
// export type AuthTokens = {
//   accessToken: string;
//   refreshToken: string;
//   expiresAt: string;
// };,

export type SignInDto = {
  email: string;
  password: string;
};

export type SignInResponse = {
  user: User;
  token: string;
};

export type SignUpDto = {
  name: string;
  email: string;
  password: string;
  verifyPassword: string;
  inviteCode: string;
  phone?: string;
};