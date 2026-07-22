'use client';

import { Suspense } from 'react';

import { OrdersKpis, OrdersTable } from '@/widgets/orders';

export function OrdersPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-4 pb-10">
      <Suspense
        fallback={<div className="bg-default-100/50 h-[120px] w-full animate-pulse rounded-xl" />}
      >
        <OrdersKpis />
      </Suspense>

      <Suspense
        fallback={<div className="bg-default-100/50 h-[400px] w-full animate-pulse rounded-xl" />}
      >
        <OrdersTable />
      </Suspense>
    </div>
  );
}
