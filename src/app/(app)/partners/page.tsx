'use client';

import { useState } from 'react';
import { Button, Input, Card, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from '@heroui/react';
import { useCreateInviteMutation } from '@/store/services/invitations/invitations-api';

export default function PartnersPage() {
  const [search, setSearch] = useState('');
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Modal do HeroUI
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  // Mutation do RTK Query
  const [createInvite, { isLoading: isCreatingInvite }] = useCreateInviteMutation();

  const handleGenerateInvite = async () => {
    try {
      const response = await createInvite().unwrap();
      // A API devolve o código no campo 'code' ou 'codeIntern'
      const code = response.code || response.codeIntern;

      setGeneratedCode(code);
      setCopied(false);
      onOpen(); // Abre a modal com o código
    } catch (error) {
      console.error('Erro ao gerar convite:', error);
    }
  };

  const handleCopyCode = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Gestão de Parceiros</h1>
          <p className="text-default-500 text-sm">
            Gerencie parceiros, emita convites e acompanhe o sistema.
          </p>
        </div>

        <Button
          color="primary"
          onClick={handleGenerateInvite}
          isLoading={isCreatingInvite}
          isDisabled={isCreatingInvite}
        >
          + Convidar Parceiro
        </Button>
      </div>

      {/* Seção de Filtros e Busca */}
      <div className="flex gap-4">
        <Input
          placeholder="Buscar parceiro..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
      </div>

      {/* Listagem de Parceiros */}
      <Card className="p-6">
        <p className="text-sm text-default-500">
          Listagem de parceiros em breve...
        </p>
      </Card>

      {/* 🎟️ MODAL PARA EXIBIR O CÓDIGO GERADO */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Convite Gerado com Sucesso! 🎉
              </ModalHeader>
              <ModalBody className="text-center py-6">
                <p className="text-sm text-default-500 mb-2">
                  Envie o código abaixo para o novo parceiro se cadastrar no sistema:
                </p>

                <div className="bg-default-100 p-4 rounded-lg border border-default-200">
                  <span className="text-2xl font-mono font-bold tracking-wider text-primary">
                    {generatedCode}
                  </span>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Fechar
                </Button>
                <Button color="primary" onPress={handleCopyCode}>
                  {copied ? 'Copiado! ✓' : 'Copiar Código'}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}