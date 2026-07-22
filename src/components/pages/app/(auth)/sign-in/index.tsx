'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input, Button, Card } from '@heroui/react';

import { AuthTemplate } from '@/components/templates/auth';
import { useSignInMutation } from '@/store/services/auth/auth.api';

export function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [signIn, { isLoading }] = useSignInMutation();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Preencha todos os campos.');
      return;
    }

    try {
      const response = await signIn({ email, password }).unwrap();

      // Identifica o perfil (ROOT ou PARTNER)
      const userRole = response?.user?.role || response?.role;

      if (userRole === 'ROOT') {
        router.push('/partners');
      } else {
        router.push('/orders');
      }
    } catch (error: any) {
      const apiMessage =
        error?.data?.message || 'E-mail ou senha incorretos.';
      setErrorMsg(apiMessage);
    }
  };

  return (
    <AuthTemplate>
      <Card className="relative z-10 w-full max-w-md p-6 shadow-lg">
        <div className="flex flex-col gap-1 text-center mb-6">
          <h1 className="text-xl font-bold">Acessar a Plataforma</h1>
          <p className="text-sm text-default-500">
            Entre com suas credenciais para continuar.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-md bg-danger-50 p-3 text-sm text-danger dark:bg-danger-900/20">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSignIn} className="flex flex-col gap-4">
          <Input
            type="email"
            label="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            isDisabled={isLoading}
            autoFocus
          />

          <Input
            type="password"
            label="Senha"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            isDisabled={isLoading}
          />

          <Button
            color="primary"
            type="submit"
            isLoading={isLoading}
            isDisabled={isLoading}
            fullWidth
            className="mt-2"
          >
            Entrar
          </Button>
        </form>
      </Card>
    </AuthTemplate>
  );
}