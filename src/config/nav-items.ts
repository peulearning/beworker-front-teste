import { ArrowRightFromSquare, House, Receipt } from '@gravity-ui/icons';

import type { ComponentType } from 'react';

export type NavItem = {
  readonly href: string;
  readonly label: string;
  readonly icon: ComponentType<{ className?: string }>;
  readonly badge?: string;
};

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', icon: House, label: 'Dashboard' },
  { href: '/orders', icon: Receipt, label: 'Orders' },
] as const;

export const FOOTER_ITEMS: readonly NavItem[] = [
  { href: '/logout', icon: ArrowRightFromSquare, label: 'Log out' },
] as const;
