import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { KpiRow } from './kpi-row';

vi.mock('@/data/sales', () => ({
  STATS_CARDS: [
    {
      label: 'Receita Total',
      value: 45000,
      trend: 'up' as const,
      trendValue: '+15%',
      currency: 'BRL',
    },
    {
      label: 'Novos Clientes',
      value: 120,
      trend: 'down' as const,
      trendValue: '-2%',
      currency: undefined,
    },
  ],
}));

describe('KpiRow Operational Grid and Formatting Branches', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should map standard indicator collections and deploy exact text labels onto the DOM', () => {
    // Act
    render(<KpiRow />);

    // Assert
    expect(screen.getByText('Receita Total')).toBeInTheDocument();
    expect(screen.getByText('Novos Clientes')).toBeInTheDocument();
    expect(screen.getByText('+15%')).toBeInTheDocument();
    expect(screen.getByText('-2%')).toBeInTheDocument();
  });

  it('should process conditional attributes switching down dynamically to currency or decimal masks', () => {
    // Act
    render(<KpiRow />);

    // Assert
    expect(screen.getByText(/45,000/)).toBeInTheDocument();
    expect(screen.getByText('120')).toBeInTheDocument();
  });
});
