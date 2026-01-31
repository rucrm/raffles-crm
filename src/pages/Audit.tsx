import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { DataTable } from '../components/common/DataTable';
import { auditEntries } from '../data/mockData';
import type { AuditEntry, Column } from '../types';
import { Search, Filter, Download, ShieldCheck } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../components/common/Modal';

export function Audit() {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const columns: Column<AuditEntry>[] = [
    {
      key: 'timestamp',
      header: 'Timestamp',
      sortable: true,
      width: '180px',
      render: (value) => (
        <span className="text-text-secondary font-mono text-xs">
          {new Date(String(value)).toLocaleString('en-IN')}
        </span>
      ),
    },
    {
      key: 'user',
      header: 'User',
      sortable: true,
      render: (value) => (
        <span className="font-medium text-text-primary">{String(value)}</span>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      sortable: true,
      render: (value) => (
        <span className={clsx(
          'px-2 py-0.5 rounded text-xs font-semibold uppercase',
          value === 'create' && 'bg-success/10 text-success',
          value === 'update' && 'bg-primary/10 text-primary',
          value === 'delete' && 'bg-danger/10 text-danger',
          value === 'login' && 'bg-accent/10 text-accent',
          (value === 'export' || value === 'view') && 'bg-surface-700 text-text-muted',
        )}>
          {String(value)}
        </span>
      ),
    },
    {
      key: 'entityType',
      header: 'Entity',
      sortable: true,
      render: (_, row) => (
        <div>
          <span className="text-xs uppercase text-text-muted font-semibold mr-2">{row.entityType}</span>
          <span className="text-text-secondary text-sm">{row.entityName}</span>
        </div>
      ),
    },
    {
      key: 'details',
      header: 'Details',
      render: (value) => (
        <span className="text-text-muted text-sm truncate max-w-xs block" title={String(value)}>
          {String(value)}
        </span>
      ),
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      render: (value) => (
        <span className="text-text-muted font-mono text-xs">{String(value)}</span>
      ),
    },
  ];

  const filteredData = auditEntries.filter(entry => {
    const matchesSearch = 
      entry.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.entityName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = actionFilter === 'all' || entry.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  return (
    <div className="min-h-screen">
      <Header title="Audit Log" subtitle="Security and compliance tracking" />
      
      <div className="p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass rounded-xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-surface-700">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-text-muted">Total Events (Today)</p>
              <p className="text-2xl font-bold text-text-primary">1,245</p>
            </div>
          </div>
          {/* Add more summary cards if needed */}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 bg-surface-800 border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="relative">
              <select
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 bg-surface-800 border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Actions</option>
                <option value="create">Create</option>
                <option value="update">Update</option>
                <option value="delete">Delete</option>
                <option value="login">Login</option>
                <option value="export">Export</option>
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>
          </div>

          <Button variant="secondary" size="md">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>

        {/* Table */}
        <DataTable
          data={filteredData}
          columns={columns}
          getRowId={(row) => row.id}
          emptyMessage="No audit logs found"
        />
      </div>
    </div>
  );
}
