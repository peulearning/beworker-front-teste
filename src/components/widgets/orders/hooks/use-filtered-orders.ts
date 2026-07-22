'use client';

import { useMemo, useState } from 'react';

import type { SortDescriptor } from '@heroui/react';

import type { Order } from '@/data/orders';
import { ORDERS } from '@/data/orders';
import { useOrdersFilters } from '@/hooks/query';

// Shift mock order dates dynamically so they are relative to today's date
const DYNAMIC_ORDERS: Order[] = ORDERS.map((order, index) => {
  const daysAgo = index === 0 ? 0 : index === 1 ? 1 : index === 2 ? 2 : index === 3 ? 3 : 10;
  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() - daysAgo);
  const yyyy = dateObj.getFullYear();
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getDate()).padStart(2, '0');
  return {
    ...order,
    date: `${yyyy}-${mm}-${dd}`,
  };
});

export function useFilteredOrders() {
  const { searchFilter, statusFilter, dateFilter } = useOrdersFilters();
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'orderId',
    direction: 'ascending',
  });

  const search = searchFilter.search;
  const status = statusFilter.tab;
  const start = dateFilter.start;
  const end = dateFilter.end;

  // Filter orders by date range and search query (base for KPIs)
  const kpiBaseOrders = useMemo(() => {
    return DYNAMIC_ORDERS.filter((order) => {
      // Date range filter using YYYY-MM-DD string comparisons
      if (start && order.date < start) return false;
      if (end && order.date > end) return false;

      // Search query filter
      if (search) {
        const q = search.toLowerCase();
        const matchesId = order.orderId.toLowerCase().includes(q);
        const matchesName = order.customer.name.toLowerCase().includes(q);
        const matchesEmail = order.customer.email.toLowerCase().includes(q);
        if (!matchesId && !matchesName && !matchesEmail) return false;
      }

      return true;
    });
  }, [search, start, end]);

  // Filter final orders (including status filter)
  const filteredOrders = useMemo(() => {
    return kpiBaseOrders.filter((order) => {
      if (status && status !== 'all') {
        if (status === 'RefundedOrFailed') {
          return order.status === 'Refunded' || order.status === 'Failed';
        }
        return order.status.toLowerCase() === status.toLowerCase();
      }
      return true;
    });
  }, [kpiBaseOrders, status]);

  // Calculate sorted orders
  const sortedOrders = useMemo<Order[]>(() => {
    if (!sortDescriptor.column) return filteredOrders;
    const column = sortDescriptor.column as keyof Order;

    return [...filteredOrders].sort((a, b) => {
      const aVal = a[column];
      const bVal = b[column];
      const direction = sortDescriptor.direction === 'descending' ? -1 : 1;

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * direction;
      }

      if (column === 'customer') {
        return a.customer.name.localeCompare(b.customer.name) * direction;
      }

      return String(aVal).localeCompare(String(bVal)) * direction;
    });
  }, [filteredOrders, sortDescriptor]);

  // Calculate KPI stats
  const stats = useMemo(() => {
    const totalCount = kpiBaseOrders.length;
    const totalAmount = kpiBaseOrders.reduce((sum, o) => sum + o.total, 0);

    const paidOrders = kpiBaseOrders.filter((o) => o.status === 'Paid');
    const paidCount = paidOrders.length;
    const paidAmount = paidOrders.reduce((sum, o) => sum + o.total, 0);

    const pendingOrders = kpiBaseOrders.filter((o) => o.status === 'Pending');
    const pendingCount = pendingOrders.length;
    const pendingAmount = pendingOrders.reduce((sum, o) => sum + o.total, 0);

    const refundedFailedOrders = kpiBaseOrders.filter(
      (o) => o.status === 'Refunded' || o.status === 'Failed',
    );
    const refundedFailedCount = refundedFailedOrders.length;
    const refundedFailedAmount = refundedFailedOrders.reduce((sum, o) => sum + o.total, 0);

    return {
      totalCount,
      totalAmount,
      paidCount,
      paidAmount,
      pendingCount,
      pendingAmount,
      refundedFailedCount,
      refundedFailedAmount,
    };
  }, [kpiBaseOrders]);

  return {
    sortedOrders,
    stats,
    searchFilter,
    statusFilter,
    dateFilter,
    sortDescriptor,
    setSortDescriptor,
  };
}
