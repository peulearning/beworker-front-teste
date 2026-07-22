'use client';

import { EllipsisVertical } from '@gravity-ui/icons';
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Card } from '@heroui/react';

import { IconButton } from '@/components/base/icon-button';
import { TRAFFIC_DATA } from '@/data/traffic';

const Y_TICKS = [0, 5000, 10000, 20000];

function formatYTick(value: number): string {
  return value >= 1000 ? `${(value / 1000).toFixed(0)}k` : `${value}`;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number | string;
    stroke?: string;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null;

  return (
    <div className="bg-background/95 border-divider flex flex-col gap-1.5 rounded-lg border p-2.5 shadow-md backdrop-blur-sm">
      {label && (
        <span className="text-default-500 text-[10px] font-semibold tracking-wider uppercase">
          {label}
        </span>
      )}
      <div className="flex flex-col gap-1">
        {payload.map((item, idx) => (
          <div className="flex items-center gap-2" key={idx}>
            <span className="size-2 rounded-full" style={{ backgroundColor: item.stroke }} />
            <span className="text-foreground text-xs">{item.name}:</span>
            <span className="text-foreground ml-auto pl-4 text-xs font-semibold tabular-nums">
              {new Intl.NumberFormat('en-US').format(Number(item.value))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrafficSourceCard() {
  return (
    <Card className="border-divider rounded-2xl border">
      <Card.Header className="flex-row items-center justify-between">
        <Card.Title className="text-base">Traffic Source</Card.Title>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <LegendDot color="var(--chart-2)" label="Organic" />
            <LegendDot color="var(--chart-4)" label="Paid Ads" />
          </div>
          <IconButton label="More options" size="sm" variant="tertiary">
            <EllipsisVertical className="size-4" />
          </IconButton>
        </div>
      </Card.Header>
      <Card.Content className="flex flex-col gap-4">
        <div className="flex flex-col">
          <span className="text-foreground text-lg font-semibold tabular-nums">231,856</span>
          <span className="text-muted text-xs">Sessions</span>
        </div>
        <div className="h-[180px] w-full">
          <ResponsiveContainer height="100%" width="100%">
            <RechartsLineChart data={[...TRAFFIC_DATA]}>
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
                stroke="var(--text-muted)"
                style={{ fontSize: 12 }}
                tickFormatter={formatYTick}
                tickLine={false}
                ticks={Y_TICKS}
                width={30}
              />
              <Line
                dataKey="organic"
                dot={false}
                name="Organic"
                stroke="var(--chart-2)"
                strokeWidth={2}
                type="linear"
              />
              <Line
                dataKey="paidAds"
                dot={false}
                name="Paid Ads"
                stroke="var(--chart-4)"
                strokeWidth={2}
                type="linear"
              />
              <Tooltip content={<CustomTooltip />} />
            </RechartsLineChart>
          </ResponsiveContainer>
        </div>
      </Card.Content>
    </Card>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="size-3 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-muted text-xs">{label}</span>
    </div>
  );
}
