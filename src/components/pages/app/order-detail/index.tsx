'use client';

import {
  OrderDetailCustomer,
  OrderDetailHeader,
  OrderDetailItems,
  OrderDetailPayment,
  OrderDetailSummary,
  OrderNotFound,
  useOrderDetail,
} from '@/components/widgets/order-detail';

interface OrderDetailPageProps {
  orderId: string;
}

export function OrderDetailPage({ orderId }: OrderDetailPageProps) {
  const { order, copied, handleCopyTx, router } = useOrderDetail(orderId);

  if (!order) {
    return <OrderNotFound orderId={orderId} router={router} />;
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-4 pb-10">
      <OrderDetailHeader order={order} router={router} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <OrderDetailItems order={order} />
          <OrderDetailPayment copied={copied} onCopyTx={handleCopyTx} order={order} />
        </div>

        <div className="flex flex-col gap-6">
          <OrderDetailCustomer order={order} />
          <OrderDetailSummary order={order} />
        </div>
      </div>
    </div>
  );
}
