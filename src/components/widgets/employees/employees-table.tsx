'use client';

import {
  BarsDescendingAlignCenter,
  ChevronDown,
  Copy,
  LayoutColumns3,
  Sliders,
} from '@gravity-ui/icons';

import { useCallback, useMemo, useState } from 'react';

import type { SortDescriptor } from '@heroui/react';
import { Avatar, Button, Chip, SearchField, Table, cn } from '@heroui/react';

import type { Employee } from '@/data/employees';
import { EMPLOYEES } from '@/data/employees';

import { RowActions } from './employees-table-row-actions';

function SortableColumnHeader({
  children,
  sortDirection,
}: {
  children: React.ReactNode;
  sortDirection?: 'ascending' | 'descending' | 'none' | undefined;
}) {
  return (
    <span className="flex items-center gap-1">
      {children}
      {!!sortDirection && (
        <ChevronDown
          className={cn(
            'size-3.5 transform transition-transform duration-100 ease-out',
            sortDirection === 'ascending' ? 'rotate-180' : '',
          )}
        />
      )}
    </span>
  );
}

export function EmployeesTable() {
  const [search, setSearch] = useState('');
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });

  // Derived during render — no useState + useEffect mirror.
  const filteredEmployees = useMemo<Employee[]>(() => {
    if (!search) return [...EMPLOYEES];
    const q = search.toLowerCase();

    return EMPLOYEES.filter(
      (employee) =>
        employee.name.toLowerCase().includes(q) ||
        employee.email.toLowerCase().includes(q) ||
        employee.workerId.toLowerCase().includes(q),
    );
  }, [search]);

  const sortedEmployees = useMemo<Employee[]>(() => {
    if (!sortDescriptor.column) return filteredEmployees;
    const column = sortDescriptor.column as keyof Employee;

    return [...filteredEmployees].sort((a, b) => {
      const first = String(a[column] ?? '');
      const second = String(b[column] ?? '');
      const direction = sortDescriptor.direction === 'descending' ? -1 : 1;

      return first.localeCompare(second) * direction;
    });
  }, [filteredEmployees, sortDescriptor]);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-foreground text-base font-semibold">All Employees</span>
          <Chip size="sm" variant="soft">
            32
          </Chip>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="tertiary">
              <Sliders className="size-4" />
              Filter
            </Button>
            <Button size="sm" variant="tertiary">
              <BarsDescendingAlignCenter className="size-4" />
              Sort
            </Button>
            <Button size="sm" variant="tertiary">
              <LayoutColumns3 className="size-4" />
              Columns
            </Button>
          </div>
          <SearchField
            className="w-full sm:w-[220px]"
            name="employee-search"
            onChange={handleSearchChange}
          >
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
        </div>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content
            aria-label="All employees"
            className="min-w-[700px]"
            onSortChange={setSortDescriptor}
            sortDescriptor={sortDescriptor}
          >
            <Table.Header>
              <Table.Column allowsSorting className="min-w-[140px]" id="workerId" isRowHeader>
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>
                    Worker ID
                  </SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column allowsSorting className="min-w-[220px]" id="name">
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>Member</SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column allowsSorting className="min-w-[200px]" id="role">
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>Role</SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column allowsSorting className="min-w-[120px]" id="workerType">
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>
                    Worker Type
                  </SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column className="min-w-[140px] text-end">Actions</Table.Column>
            </Table.Header>
            <Table.Body>
              {sortedEmployees.map((item) => (
                <Table.Row id={item.id} key={item.id}>
                  <Table.Cell>
                    <div className="flex items-center gap-2">
                      <span className="font-medium tabular-nums">{item.workerId}</span>
                      <Button aria-label="Copy ID" isIconOnly size="sm" variant="ghost">
                        <Copy className="text-muted size-3.5" />
                      </Button>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <Avatar.Image alt={item.name} src={item.avatar} />
                        <Avatar.Fallback>
                          {item.name
                            .split(' ')
                            .map((part) => part[0])
                            .join('')}
                        </Avatar.Fallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-col">
                        <span className="text-xs font-medium">{item.name}</span>
                        <span className="text-muted text-xs">{item.email}</span>
                      </div>
                    </div>
                  </Table.Cell>
                  <Table.Cell>{item.role}</Table.Cell>
                  <Table.Cell>{item.workerType}</Table.Cell>
                  <Table.Cell>
                    <div className="flex justify-end">
                      <RowActions employeeId={item.id} />
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
}
