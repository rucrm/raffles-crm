import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { DataTable } from '../components/common/DataTable';
import { SLABadge, StageBadge, PriorityBadge } from '../components/common/Badge';
import { Button } from '../components/common/Modal';
import { leads } from '../data/mockData';
import type { Lead, Column } from '../types';
import { Search, Filter, Download, Plus, Trash2, Mail } from 'lucide-react';
import { clsx } from 'clsx';

export function LeadList() {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [slaFilter, setSlaFilter] = useState<string>('all');

  const columns: Column<Lead>[] = [
    {
      key: 'name',
      header: 'Lead Name',
      sortable: true,
      render: (_, row) => (
        <Link to={`/lead/${row.id}`} className="hover:text-primary transition-colors">
          <div>
            <p className="font-medium text-text-primary">{row.name}</p>
            <p className="text-xs text-text-muted">{row.email}</p>
          </div>
        </Link>
      ),
    },
    {
      key: 'company',
      header: 'Company',
      sortable: true,
      render: (_, row) => (
        <div>
          <p className="text-text-primary">{row.company}</p>
          <p className="text-xs text-text-muted">{row.designation}</p>
        </div>
      ),
    },
    {
      key: 'source',
      header: 'Source',
      sortable: true,
      render: (value) => (
        <span className="capitalize text-text-secondary">
          {String(value).replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'stage',
      header: 'Stage',
      sortable: true,
      render: (_, row) => <StageBadge stage={row.stage} />,
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (_, row) => <PriorityBadge priority={row.priority} />,
    },
    {
      key: 'slaStatus',
      header: 'SLA Status',
      sortable: true,
      render: (_, row) => <SLABadge status={row.slaStatus} />,
    },
    {
      key: 'assignedTo',
      header: 'Assigned To',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs text-white font-medium">
            {String(value).split(' ').map(n => n[0]).join('')}
          </div>
          <span className="text-text-secondary text-sm">{String(value)}</span>
        </div>
      ),
    },
    {
      key: 'value',
      header: 'Value',
      sortable: true,
      render: (value) => (
        <span className="font-medium text-text-primary">
          ₹{Number(value).toLocaleString()}
        </span>
      ),
    },
  ];

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStage = stageFilter === 'all' || lead.stage === stageFilter;
    const matchesSla = slaFilter === 'all' || lead.slaStatus === slaFilter;

    return matchesSearch && matchesStage && matchesSla;
  });

  return (
    <div className="min-h-screen">
      <Header title="Lead Management" subtitle={`${leads.length} total leads`} />
      
      <div className="p-6 space-y-6">
        {/* Filters and Actions */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          {/* Search and Filters */}
          <div className="flex flex-wrap gap-3 items-center">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={clsx(
                  'w-64 pl-10 pr-4 py-2 bg-surface-800 border border-border rounded-lg',
                  'text-sm text-text-primary placeholder:text-text-muted',
                  'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
                )}
              />
            </div>

            {/* Stage Filter */}
            <div className="relative">
              <select
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value)}
                className={clsx(
                  'appearance-none pl-4 pr-10 py-2 bg-surface-800 border border-border rounded-lg',
                  'text-sm text-text-primary',
                  'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
                )}
              >
                <option value="all">All Stages</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="proposal">Proposal</option>
                <option value="negotiation">Negotiation</option>
                <option value="closed_won">Closed Won</option>
                <option value="closed_lost">Closed Lost</option>
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>

            {/* SLA Filter */}
            <div className="relative">
              <select
                value={slaFilter}
                onChange={(e) => setSlaFilter(e.target.value)}
                className={clsx(
                  'appearance-none pl-4 pr-10 py-2 bg-surface-800 border border-border rounded-lg',
                  'text-sm text-text-primary',
                  'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
                )}
              >
                <option value="all">All SLA Status</option>
                <option value="safe">Safe</option>
                <option value="at_risk">At Risk</option>
                <option value="breached">Breached</option>
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="secondary" size="md">
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button variant="primary" size="md">
              <Plus className="w-4 h-4" />
              Add Lead
            </Button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedRows.length > 0 && (
          <div className="flex items-center gap-4 p-4 bg-primary/10 border border-primary/30 rounded-lg animate-[fade-in_0.2s_ease-out]">
            <span className="text-sm text-text-primary">
              <strong>{selectedRows.length}</strong> leads selected
            </span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <Mail className="w-4 h-4" />
                Send Email
              </Button>
              <Button variant="ghost" size="sm">
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </div>
            <button
              onClick={() => setSelectedRows([])}
              className="ml-auto text-sm text-text-muted hover:text-text-primary transition-colors"
            >
              Clear selection
            </button>
          </div>
        )}

        {/* Data Table */}
        <DataTable
          data={filteredLeads}
          columns={columns}
          selectable
          selectedRows={selectedRows}
          onSelectionChange={setSelectedRows}
          getRowId={(row) => row.id}
          emptyMessage="No leads found matching your criteria"
        />

        {/* Pagination placeholder */}
        <div className="flex items-center justify-between pt-4">
          <p className="text-sm text-text-muted">
            Showing {filteredLeads.length} of {leads.length} leads
          </p>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled>Previous</Button>
            <Button variant="secondary" size="sm" disabled>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
