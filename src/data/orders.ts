export type OrderStatus = 'Paid' | 'Pending' | 'Refunded' | 'Failed';

export type Order = {
  id: string;
  orderId: string;
  customer: {
    name: string;
    email: string;
    avatar: string;
  };
  status: OrderStatus;
  total: number;
  currency: string;
  date: string;
};

export const STATUS_COLORS: Record<OrderStatus, 'success' | 'warning' | 'default' | 'danger'> = {
  Failed: 'danger',
  Paid: 'success',
  Pending: 'warning',
  Refunded: 'default',
};

export const ORDERS: readonly Order[] = [
  {
    currency: 'USD',
    customer: {
      avatar: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue-light.jpg',
      email: 'kate@acme.com',
      name: 'Kate Moore',
    },
    date: '2025-11-28',
    id: '1',
    orderId: '#ORD-48291',
    status: 'Paid',
    total: 1284.5,
  },
  {
    currency: 'USD',
    customer: {
      avatar: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/sky.jpg',
      email: 'john@acme.com',
      name: 'John Smith',
    },
    date: '2025-11-27',
    id: '2',
    orderId: '#ORD-48290',
    status: 'Pending',
    total: 429.0,
  },
  {
    currency: 'USD',
    customer: {
      avatar: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/emerald.jpg',
      email: 'sara@acme.com',
      name: 'Sara Johnson',
    },
    date: '2025-11-26',
    id: '3',
    orderId: '#ORD-48289',
    status: 'Refunded',
    total: 99.0,
  },
  {
    currency: 'USD',
    customer: {
      avatar: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/rose.jpg',
      email: 'emma@acme.com',
      name: 'Emma Davis',
    },
    date: '2025-11-25',
    id: '4',
    orderId: '#ORD-48288',
    status: 'Paid',
    total: 2495.0,
  },
  {
    currency: 'USD',
    customer: {
      avatar: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/indigo.jpg',
      email: 'alex@acme.com',
      name: 'Alex Turner',
    },
    date: '2025-11-24',
    id: '5',
    orderId: '#ORD-48287',
    status: 'Failed',
    total: 312.9,
  },
];

export interface OrderDetailProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderDetail extends Omit<Order, 'date'> {
  date: string;
  payment: {
    method: string;
    transactionId: string;
    gateway: string;
    billingEmail: string;
  };
  shipping: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  products: OrderDetailProduct[];
}

export function getOrderDetail(id: string): OrderDetail | null {
  const baseOrder = ORDERS.find((o) => o.id === id);
  if (!baseOrder) return null;

  const index = ORDERS.findIndex((o) => o.id === id);
  const daysAgo = index === 0 ? 0 : index === 1 ? 1 : index === 2 ? 2 : index === 3 ? 3 : 10;
  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() - daysAgo);
  const yyyy = dateObj.getFullYear();
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getDate()).padStart(2, '0');
  const dynamicDate = `${yyyy}-${mm}-${dd}`;

  return {
    ...baseOrder,
    date: dynamicDate,
    payment: {
      method: index % 2 === 0 ? 'Credit Card (Visa)' : 'PayPal',
      transactionId: `TXN-${83921820 + Number(id)}`,
      gateway: 'Stripe',
      billingEmail: baseOrder.customer.email,
    },
    shipping: {
      address: '123 Enterprise Way, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94107',
      country: 'United States',
      phone: '+1 (555) 019-2834',
    },
    products: [
      {
        id: `PROD-HERO-00${id}`,
        sku: `PROD-HERO-00${id}`,
        name: 'HeroUI Pro - Next.js Enterprise License',
        category: 'Software Licenses',
        price: baseOrder.total * 0.8,
        quantity: 1,
        image:
          'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=60',
      },
      {
        id: `PROD-SERV-00${id}`,
        sku: `PROD-SERV-00${id}`,
        name: 'Priority Developer Support Add-on',
        category: 'Professional Services',
        price: baseOrder.total * 0.2,
        quantity: 1,
        image:
          'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&auto=format&fit=crop&q=60',
      },
    ],
  };
}
