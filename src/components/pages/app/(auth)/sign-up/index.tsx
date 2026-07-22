'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input, Button, Card } from '@heroui/react';

import { AuthTemplate } from '@/components/templates/auth';
import { useSignUpMutation } from '@/store/services/auth/auth.api';

export function SignUpPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inviteCodeFromUrl = searchParams.get('code') || '';

  // Campos limpos para preenchimento com dados reais
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    verifyPassword: '',
    inviteCode: inviteCodeFromUrl,
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [signUp, { isLoading }] = useSignUpMutation();

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.email || !formData.password || !formData.verifyPassword) {
      setErrorMsg('Preencha todos os campos obrigatórios.');
      return;
    }

    if (formData.password !== formData.verifyPassword) {
      setErrorMsg('As senhas não coincidem.');
      return;
    }

    try {
      await signUp({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        verifyPassword: formData.verifyPassword, // 👈 Adicionado aqui!
        ...(formData.inviteCode ? { inviteCode: formData.inviteCode } : {}),
      }).unwrap();

      router.push('/sign-in?registered=true');
    } catch (error: any) {
      const apiMessage =
        error?.data?.message || 'Erro ao realizar o cadastro. Tente novamente.';
      setErrorMsg(apiMessage);
    }
  };

  return (
    <AuthTemplate>
      <Card className="relative z-10 w-full max-w-md p-6 shadow-lg">
        <div className="flex flex-col gap-1 text-center mb-6">
          <h1 className="text-xl font-bold">Criar Conta</h1>
          <p className="text-sm text-default-500">
            Preencha seus dados para se cadastrar.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-md bg-danger-50 p-3 text-sm text-danger dark:bg-danger-900/20">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Nome Completo"
            placeholder="Seu nome"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
            disabled={isLoading}
            autoFocus
          />

          <Input
            type="email"
            label="E-mail"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Telefone / Celular"
            placeholder="(11) 99999-9999"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            disabled={isLoading}
          />

          {formData.inviteCode && (
            <Input
              label="Código do Convite"
              value={formData.inviteCode}
              disabled
            />
          )}

          <Input
            type="password"
            label="Senha"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            type="password"
            label="Confirmar Senha"
            placeholder="••••••••"
            value={formData.verifyPassword}
            onChange={(e) => handleChange('verifyPassword', e.target.value)}
            required
            disabled={isLoading}
          />

          <Button
            color="primary"
            type="submit"
            isLoading={isLoading}
            disabled={isLoading}
            fullWidth
            className="mt-2"
          >
            Finalizar Cadastro
          </Button>
        </form>
      </Card>
    </AuthTemplate>
  );
}