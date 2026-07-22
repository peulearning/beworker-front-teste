'use client';

import type { ReactNode } from 'react';
import { useMemo } from 'react';

import { usePathname } from 'next/navigation';

import { FOOTER_ITEMS, NAV_ITEMS } from '@/config/nav-items';

import { DashboardNavbar } from './navbar';
import { DashboardSidebar } from './sidebar';

const HOME_GREETING = 'Good morning, Kate';

// Combined lookup so every registered route maps to its label in O(1).
// Hoisted per `server-hoist-static-io` — computed once at module load.
const ROUTE_LABELS = new Map<string, string>(
  [...NAV_ITEMS, ...FOOTER_ITEMS].map((item) => [item.href, item.label]),
);

export interface AppShellProps {
  children: ReactNode;
  /**
   * Prefix used for navigation and active-state matching.
   * Empty in the standalone template; `/templates/dashboard` when embedded in the frontend preview.
   */
  basePath?: string;
}

export function AppShell({ basePath = '', children }: AppShellProps) {
  const pathname = usePathname();

  // Derive the navbar title from the current route during render —
  // no useState + useEffect mirror (`rerender-derived-state-no-effect`).
  const title = useMemo(() => {
    const relative = pathname.slice(basePath.length) || '/';

    if (relative === '/' || relative === '') return HOME_GREETING;

    return ROUTE_LABELS.get(relative) ?? HOME_GREETING;
  }, [pathname, basePath]);

  return (
    <div className="bg-background relative flex min-h-screen w-full">
      <DashboardSidebar basePath={basePath} pathname={pathname} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardNavbar title={title} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
