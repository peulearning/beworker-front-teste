'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input, Button, Card } from '@heroui/react';

import { AuthTemplate } from '@/components/templates/auth';
import { useLazyValidateInviteQuery } from '@/store/services/invitations/invitations-api';

export function InvitePage() {
  const [code, setCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  const [triggerValidate, { isLoading }] = useLazyValidateInviteQuery();

  const handleValidate = async (e: React.FormEvent) => {
    e.preventDefault(); // Impede o recarregamento da página
    setErrorMsg('');

    const cleanCode = code.trim();

    if (!cleanCode) {
      setErrorMsg('Informe o código de convite.');
      return;
    }

    try {
      // 🚀 Chamada REAL para a API de Validação
      await triggerValidate(cleanCode).unwrap();

      // Se a API retornar sucesso, avança para o cadastro
      router.push(`/auth/sign-up?code=${encodeURIComponent(cleanCode)}`);
    } catch (error: any) {
      // Captura o erro retornado pela API
      const apiMessage =
        error?.data?.message || 'Código de convite inválido ou expirado.';
      setErrorMsg(apiMessage);
    }
  };

  return (
    <AuthTemplate>
      <Card className="relative z-10 w-full max-w-md p-6 shadow-lg">
        <div className="flex flex-col gap-1 text-center mb-6">
          <h1 className="text-xl font-bold">Validar Convite</h1>
          <p className="text-sm text-default-500">
            Digite o código recebido para criar sua conta de Partner.
          </p>
        </div>

        <form onSubmit={handleValidate} className="flex flex-col gap-4">
          <Input
            label="Código do Convite"
            placeholder="Ex: INV-123456"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            isInvalid={!!errorMsg}
            errorMessage={errorMsg}
            isDisabled={isLoading}
            autoFocus
          />

          <Button
            color="primary"
            type="submit"
            isLoading={isLoading}
            isDisabled={isLoading}
            fullWidth
          >
            Validar e Continuar
          </Button>
        </form>
      </Card>
    </AuthTemplate>
  );
}