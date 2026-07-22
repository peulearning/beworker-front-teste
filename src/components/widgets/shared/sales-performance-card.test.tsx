import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ReactNode } from 'react';

import { SalesPerformanceCard } from './sales-performance-card';

vi.mock('recharts', () => {
  return {
    ResponsiveContainer: ({ children }: { children: ReactNode }) => <div>{children}</div>,
    BarChart: ({ children }: { children: ReactNode }) => (
      <div data-testid="mock-bar-chart">{children}</div>
    ),
    XAxis: () => <div />,
    YAxis: () => <div />,
    CartesianGrid: () => <div />,
    Bar: () => <div />,
    Tooltip: () => <div />,
  };
});

vi.mock('@/data/sales', () => ({
  SALES_CHART_DATA: [
    { month: 'Jan', sales: 30 },
    { month: 'Feb', sales: 45 },
  ],
  SALES_MINI_KPIS: [
    { label: 'Faturamento Total', value: 25000, currency: 'BRL' },
    { label: 'Volume de Vendas', value: 480, currency: undefined },
  ],
}));

describe('SalesPerformanceCard Layout and Render Branches', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render structural context headers and locate charts safely', () => {
    // Act
    render(<SalesPerformanceCard />);

    // Assert
    expect(screen.getByRole('heading', { name: 'Sales Performance' })).toBeInTheDocument();
    expect(screen.getByTestId('mock-bar-chart')).toBeInTheDocument();
    expect(screen.getByText('Faturamento Total')).toBeInTheDocument();
    expect(screen.getByText('Volume de Vendas')).toBeInTheDocument();
  });

  it('should format numeric nodes conditionally assigning props based on input fields properties', () => {
    // Act
    render(<SalesPerformanceCard />);

    const kpiValueNodes = screen.getAllByTestId('mock-number-value');

    // Assert
    expect(kpiValueNodes[0]).toHaveAttribute('data-style', 'currency');
    expect(kpiValueNodes[0]).toHaveAttribute('data-currency', 'BRL');
    expect(kpiValueNodes[0]?.textContent).toContain('25,000');

    // Assert
    expect(kpiValueNodes[1]).toHaveAttribute('data-style', 'decimal');
    expect(kpiValueNodes[1]).toHaveAttribute('data-currency', 'none');
    expect(kpiValueNodes[1]).toHaveTextContent('480');
  });
});
