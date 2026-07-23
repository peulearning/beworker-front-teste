import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { appConfig } from '@/config/app-config'; // 👈 Importe a configuração de cookies

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 🟢 Procura primeiro pela chave configurada no appConfig.token
  const token =
    request.cookies.get(appConfig.token)?.value ||
    request.cookies.get('auth_token')?.value ||
    request.cookies.get('token')?.value;

  const userRole = request.cookies.get('user_role')?.value;

  console.log(`[MIDDLEWARE] Rota: ${pathname} | Token existe: ${!!token} | Role: ${userRole}`);

  const isPublicRoute =
    pathname === '/sign-in' ||
    pathname === '/auth/sign-in' ||
    pathname === '/sign-up' ||
    pathname === '/auth/sign-up' ||
    pathname === '/invite' ||
    pathname === '/logout';

  const isRootOnlyRoute = pathname.startsWith('/partners');
  const isRoot = userRole === 'ADMIN' || userRole === 'SUPER_ADMIN';

  // 🔴 1. Rota privada sem token -> Redireciona para /sign-in
  if (!token && !isPublicRoute) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  // 🟢 2. Usuário logado tentando acessar telas de Login/Cadastro
  if (token && (pathname === '/sign-in' || pathname === '/sign-up')) {
    const destination = isRoot ? '/partners' : '/';
    return NextResponse.redirect(new URL(destination, request.url));
  }

  // 🚫 3. Usuário comum tentando acessar área de Admin (/partners)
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