import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { SLABadge, PriorityBadge } from '../components/common/Badge';
// import { Button } from '../components/common/Modal';
import { slaItems } from '../data/mockData';
import type { SLAStatus } from '../types';
import { Clock, AlertTriangle, CheckCircle, XCircle, LayoutGrid, List } from 'lucide-react';
import { clsx } from 'clsx';

type ViewMode = 'table' | 'cards';

export function SLAMonitoring() {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [statusFilter, setStatusFilter] = useState<SLAStatus | 'all'>('all');

  const filteredItems = slaItems.filter((item) => 
    statusFilter === 'all' || item.status === statusFilter
  );

  const stats = {
    safe: slaItems.filter(s => s.status === 'safe').length,
    atRisk: slaItems.filter(s => s.status === 'at_risk').length,
    breached: slaItems.filter(s => s.status === 'breached').length,
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen">
      <Header title="SLA Monitoring" subtitle="Track and manage service level agreements" />
      
      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            onClick={() => setStatusFilter('safe')}
            className={clsx(
              'glass rounded-xl p-6 cursor-pointer transition-all',
              statusFilter === 'safe' ? 'ring-2 ring-success' : 'hover:bg-surface-800'
            )}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-success/20">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-3xl font-bold text-text-primary">{stats.safe}</p>
                <p className="text-sm text-text-muted">Safe</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => setStatusFilter('at_risk')}
            className={clsx(
              'glass rounded-xl p-6 cursor-pointer transition-all',
              statusFilter === 'at_risk' ? 'ring-2 ring-warning' : 'hover:bg-surface-800'
            )}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-warning/20">
                <AlertTriangle className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-3xl font-bold text-text-primary">{stats.atRisk}</p>
                <p className="text-sm text-text-muted">At Risk</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => setStatusFilter('breached')}
            className={clsx(
              'glass rounded-xl p-6 cursor-pointer transition-all',
              statusFilter === 'breached' ? 'ring-2 ring-danger' : 'hover:bg-surface-800'
            )}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-danger/20">
                <XCircle className="w-6 h-6 text-danger" />
              </div>
              <div>
                <p className="text-3xl font-bold text-text-primary">{stats.breached}</p>
                <p className="text-sm text-text-muted">Breached</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setStatusFilter('all')}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                statusFilter === 'all' 
                  ? 'bg-primary text-white' 
                  : 'bg-surface-700 text-text-secondary hover:text-text-primary'
              )}
            >
              All ({slaItems.length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('table')}
              className={clsx(
                'p-2 rounded-lg transition-colors',
                viewMode === 'table' ? 'bg-primary text-white' : 'bg-surface-700 text-text-muted hover:text-text-primary'
              )}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={clsx(
                'p-2 rounded-lg transition-colors',
                viewMode === 'cards' ? 'bg-primary text-white' : 'bg-surface-700 text-text-muted hover:text-text-primary'
              )}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-surface-800">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-text-muted uppercase tracking-wider">Lead</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-text-muted uppercase tracking-wider">SLA Type</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-text-muted uppercase tracking-wider">Deadline</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-text-muted uppercase tracking-wider">Time Remaining</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-text-muted uppercase tracking-wider">Priority</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-text-muted uppercase tracking-wider">Assigned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredItems.map((item) => (
                  <tr 
                    key={item.id} 
                    className={clsx(
                      'transition-colors',
                      item.status === 'breached' && 'bg-danger/5',
                      item.status === 'at_risk' && 'bg-warning/5',
                      'hover:bg-surface-800/50'
                    )}
                  >
                    <td className="py-4 px-6">
                      <Link to={`/lead/${item.leadId}`} className="font-medium text-text-primary hover:text-primary transition-colors">
                        {item.leadName}
                      </Link>
                    </td>
                    <td className="py-4 px-6 text-text-secondary capitalize">
                      {item.type.replace('_', ' ')}
                    </td>
                    <td className="py-4 px-6 text-text-secondary text-sm">
                      {formatDate(item.deadline)}
                    </td>
                    <td className="py-4 px-6">
                      <span className={clsx(
                        'font-mono font-medium',
                        item.status === 'safe' && 'text-success',
                        item.status === 'at_risk' && 'text-warning',
                        item.status === 'breached' && 'text-danger',
                      )}>
                        {item.timeRemaining}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <PriorityBadge priority={item.priority} />
                    </td>
                    <td className="py-4 px-6">
                      <SLABadge status={item.status} />
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs text-white">
                          {item.assignedTo.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm text-text-secondary">{item.assignedTo}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Cards View */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className={clsx(
                  'glass rounded-xl p-6 border-l-4 transition-all hover:shadow-lg',
                  item.status === 'safe' && 'border-success',
                  item.status === 'at_risk' && 'border-warning',
                  item.status === 'breached' && 'border-danger',
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Link to={`/lead/${item.leadId}`} className="font-medium text-text-primary hover:text-primary transition-colors">
                      {item.leadName}
                    </Link>
                    <p className="text-sm text-text-muted capitalize mt-1">{item.type.replace('_', ' ')}</p>
                  </div>
                  <SLABadge status={item.status} />
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Clock className={clsx(
                    'w-5 h-5',
                    item.status === 'safe' && 'text-success',
                    item.status === 'at_risk' && 'text-warning',
                    item.status === 'breached' && 'text-danger',
                  )} />
                  <span className={clsx(
                    'text-lg font-bold',
                    item.status === 'safe' && 'text-success',
                    item.status === 'at_risk' && 'text-warning',
                    item.status === 'breached' && 'text-danger',
                  )}>
                    {item.timeRemaining}
                  </span>
                  <span className="text-text-muted text-sm">remaining</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <PriorityBadge priority={item.priority} />
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs text-white">
                      {item.assignedTo.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-xs text-text-muted">{item.assignedTo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
