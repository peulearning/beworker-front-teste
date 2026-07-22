'use client';

import Link from 'next/link';

import { Avatar, Chip } from '@heroui/react';

import type { NavItem } from '@/config/nav-items';
import { FOOTER_ITEMS, NAV_ITEMS } from '@/config/nav-items';

interface DashboardSidebarProps {
  pathname: string;
  basePath: string;
  disableNavigation?: boolean;
}

export function DashboardSidebar({
  basePath,
  disableNavigation = false,
  pathname,
}: DashboardSidebarProps) {
  return (
    <aside className="border-divider bg-background hidden h-screen w-64 shrink-0 flex-col border-r md:flex">
      <SidebarContents
        basePath={basePath}
        disableNavigation={disableNavigation}
        pathname={pathname}
      />
    </aside>
  );
}

interface SidebarContentsProps {
  basePath: string;
  disableNavigation: boolean;
  pathname: string;
  idPrefix?: string;
}

function SidebarContents({
  basePath,
  disableNavigation,
  idPrefix = '',
  pathname,
}: SidebarContentsProps) {
  return (
    <div className="flex h-full flex-col gap-6 px-3 py-4">
      {/* Header */}
      <div className="flex items-center gap-3 px-2 py-1">
        <Avatar className="size-9">
          <Avatar.Image
            alt="Kate Moore"
            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue-light.jpg"
          />
          <Avatar.Fallback>KM</Avatar.Fallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span className="text-foreground font-sans text-sm leading-tight font-medium">
            Kate Moore
          </span>
          <span className="text-default-500 font-sans text-xs leading-tight font-medium">
            Admin
          </span>
        </div>
      </div>

      {/* Content */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <SidebarNavItem
            basePath={basePath}
            disableNavigation={disableNavigation}
            idPrefix={idPrefix}
            item={item}
            key={item.href}
            pathname={pathname}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="border-divider flex flex-col gap-1 border-t pt-4">
        {FOOTER_ITEMS.map((item) => (
          <SidebarNavItem
            basePath={basePath}
            disableNavigation={disableNavigation}
            idPrefix={idPrefix}
            item={item}
            key={item.href}
            pathname={pathname}
          />
        ))}
      </div>
    </div>
  );
}

interface SidebarNavItemProps {
  basePath: string;
  disableNavigation: boolean;
  idPrefix: string;
  item: NavItem;
  pathname: string;
}

function SidebarNavItem({
  basePath,
  disableNavigation,
  idPrefix,
  item,
  pathname,
}: SidebarNavItemProps) {
  const Icon = item.icon;
  const fullHref = basePath + item.href;
  const isCurrent =
    item.href === '/'
      ? pathname === fullHref || pathname === basePath || pathname === `${basePath}/`
      : pathname === fullHref || pathname.startsWith(`${fullHref}/`);

  const content = (
    <div
      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 font-sans text-sm font-medium transition-colors select-none ${
        isCurrent
          ? 'bg-primary text-primary-foreground font-semibold'
          : 'text-default-600 hover:bg-default-100 hover:text-foreground'
      }`}
      id={`${idPrefix}${item.href}`}
    >
      <Icon className="size-5 shrink-0" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.badge ? (
        <Chip color={isCurrent ? 'default' : 'success'} size="sm" variant="soft">
          {item.badge}
        </Chip>
      ) : null}
    </div>
  );

  if (disableNavigation) {
    return content;
  }

  return <Link href={fullHref}>{content}</Link>;
}
