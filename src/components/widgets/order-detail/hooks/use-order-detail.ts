'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { getOrderDetail } from '@/data/orders';

export function useOrderDetail(orderId: string) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const order = getOrderDetail(orderId);

  const handleCopyTx = () => {
    if (!order) return;
    navigator.clipboard.writeText(order.payment.transactionId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return {
    order,
    copied,
    handleCopyTx,
    router,
  };
}
