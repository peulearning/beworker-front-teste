import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token =
    request.cookies.get('auth_token')?.value ||
    request.cookies.get('token')?.value;

  const userRole = request.cookies.get('user_role')?.value; // 'USER' | 'ADMIN' | 'SUPER_ADMIN'

  const isPublicRoute =
    pathname === '/sign-in' ||
    pathname === '/auth/sign-in' ||
    pathname === '/sign-up' ||
    pathname === '/auth/sign-up' ||
    pathname === '/invite' ||
    pathname === '/logout';

  const isRootOnlyRoute = pathname.startsWith('/partners');

  // Verifica se o usuário é Administrador (ROOT)
  const isRoot = userRole === 'ADMIN' || userRole === 'SUPER_ADMIN';

  // 🔴 1. Acesso à Dashboard "/" ou rotas privadas sem autenticação
  if (!token && !isPublicRoute) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  // 🟢 2. Usuário logado tentando acessar telas de Login/Cadastro
  if (token && (pathname === '/sign-in' || pathname === '/sign-up')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 🚫 3. Usuário comum (PARTNER/USER) tentando acessar rotas de ROOT (/partners)
  if (token && isRootOnlyRoute && !isRoot) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};