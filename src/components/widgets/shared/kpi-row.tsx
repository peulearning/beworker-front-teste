import { STATS_CARDS } from '@/data/sales';
import { formatValue } from '@/utils';

import { KpiCard } from './kpi-card';

export function KpiRow() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {STATS_CARDS.map((stat) => (
        <KpiCard
          key={stat.label}
          title={stat.label}
          trend={stat.trend}
          trendValue={stat.trendValue}
          value={formatValue(stat.value, stat.currency)}
        />
      ))}
    </div>
  );
}
