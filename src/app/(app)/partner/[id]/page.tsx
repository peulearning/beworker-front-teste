'use client';

import { use } from 'react';

interface PartnerDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function PartnerDetailsPage({ params }: PartnerDetailsPageProps) {
  // Unwraps os parâmetros no App Router do Next.js
  const resolvedParams = use(params);
  const partnerId = resolvedParams.id;

  // Exemplo: const { data: partner } = useGetPartnerByIdQuery(partnerId);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Detalhes do Parceiro</h1>
      <p className="text-gray-600">ID do Parceiro: {partnerId}</p>

      {/* Métricas, Pedidos e Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded-md">
          <h3 className="font-semibold text-sm text-gray-500">Métricas</h3>
        </div>
        <div className="border p-4 rounded-md">
          <h3 className="font-semibold text-sm text-gray-500">Pedidos</h3>
        </div>
        <div className="border p-4 rounded-md">
          <h3 className="font-semibold text-sm text-gray-500">Status</h3>
        </div>
      </div>
    </div>
  );
}