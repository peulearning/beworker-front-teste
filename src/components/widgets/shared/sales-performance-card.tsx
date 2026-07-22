'use client';

import { ChevronDown, ChevronUp } from '@gravity-ui/icons';
import {
  Bar,
  CartesianGrid,
  BarChart as RechartsBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Card, ListBox, Select } from '@heroui/react';

import { SALES_CHART_DATA, SALES_MINI_KPIS } from '@/data/sales';
import { formatValue } from '@/utils';

function TrendChip({
  trend,
  children,
}: {
  trend: 'up' | 'down' | 'neutral';
  children: React.ReactNode;
}) {
  const colorClass =
    trend === 'up'
      ? 'text-success bg-success-50 dark:bg-success-950/20'
      : trend === 'down'
        ? 'text-danger bg-danger-50 dark:bg-danger-950/20'
        : 'text-default-500 bg-default-100 dark:bg-default-800';

  const Icon = trend === 'up' ? ChevronUp : trend === 'down' ? ChevronDown : null;

  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-xs font-semibold ${colorClass}`}
    >
      {Icon && <Icon className="size-3" />}
      {children}
    </span>
  );
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number | string;
  }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  const entry = payload?.[0];

  if (!active || !entry) return null;

  return (
    <div className="bg-background/95 border-divider flex flex-col gap-1 rounded-lg border p-2 shadow-md backdrop-blur-sm">
      <span className="text-default-500 text-[10px] font-semibold tracking-wider uppercase">
        Sales
      </span>
      <span className="text-foreground text-sm font-semibold tabular-nums">{entry.value}</span>
    </div>
  );
}

export function SalesPerformanceCard() {
  return (
    <Card className="border-divider rounded-2xl border">
      <Card.Header className="flex-row items-center justify-between">
        <Card.Title className="text-base">Sales Performance</Card.Title>
        <Select className="w-[140px]" defaultValue="last-2-weeks" variant="secondary">
          <Select.Trigger className="h-auto min-h-0 px-3 py-1.5 text-xs font-medium">
            <Select.Value />
            <Select.Indicator className="size-3.5" />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="last-week" textValue="Last week">
                Last week
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="last-2-weeks" textValue="Last 2 weeks">
                Last 2 weeks
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="last-month" textValue="Last month">
                Last month
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="last-3-months" textValue="Last 3 months">
                Last 3 months
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </Card.Header>
      <Card.Content className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {SALES_MINI_KPIS.map((kpi) => (
            <div className="flex flex-col" key={kpi.label}>
              <div className="flex items-center gap-1.5">
                <span
                  className="text-foreground text-lg font-semibold tabular-nums"
                  data-currency={kpi.currency ?? 'none'}
                  data-style={kpi.currency ? 'currency' : 'decimal'}
                  data-testid="mock-number-value"
                >
                  {formatValue(kpi.value, kpi.currency)}
                </span>
                <TrendChip trend="up">3.3%</TrendChip>
              </div>
              <span className="text-muted text-xs">{kpi.label}</span>
            </div>
          ))}
        </div>
        <div className="h-[180px] w-full">
          <ResponsiveContainer height="100%" width="100%">
            <RechartsBarChart data={[...SALES_CHART_DATA]}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                axisLine={false}
                dataKey="month"
                stroke="var(--text-muted)"
                style={{ fontSize: 12 }}
                tickLine={false}
                tickMargin={8}
              />
              <YAxis
                axisLine={false}
                domain={[0, 60]}
                stroke="var(--text-muted)"
                style={{ fontSize: 12 }}
                tickLine={false}
                ticks={[0, 20, 40, 60]}
                width={30}
              />
              <Bar barSize={16} dataKey="sales" fill="var(--chart-3)" radius={[4, 4, 0, 0]} />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: 'var(--default-100)', opacity: 0.4 }}
              />
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>
      </Card.Content>
    </Card>
  );
}
