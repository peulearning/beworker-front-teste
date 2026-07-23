'use client';

import Link from 'next/link';

import { Bell, Magnifier, PersonPlus } from '@gravity-ui/icons';

import { Button } from '@heroui/react';

import { IconButton } from '@/components/base/icon-button';

export interface DashboardNavbarProps {
  /** Title rendered in the navbar. Falls back to the home-page greeting. */
  title?: string;
}

export function DashboardNavbar({ title = 'Good morning, Kate' }: DashboardNavbarProps) {
  return (
    <header className="border-divider bg-background flex h-16 w-full shrink-0 items-center justify-between border-b px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-foreground truncate text-xl font-semibold">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <IconButton label="Search" size="sm" variant="tertiary">
          <Magnifier className="size-4" />
        </IconButton>
        <IconButton label="Notifications" size="sm" variant="tertiary">
          <Bell className="size-4" />
        </IconButton>
        <Link href="/partners">
        <Button size="sm">
          <PersonPlus className="size-4" />
          Invite
        </Button>
        </Link>
      </div>
    </header>
  );
}
