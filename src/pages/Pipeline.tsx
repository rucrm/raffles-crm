import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { SLABadge, PriorityBadge } from '../components/common/Badge';
// import { Button } from '../components/common/Modal';
import { leads } from '../data/mockData';
import type { Lead, LeadStage } from '../types';
import { Plus, GripVertical, MoreHorizontal, User, DollarSign } from 'lucide-react';
import { clsx } from 'clsx';

interface PipelineColumn {
  id: LeadStage;
  title: string;
  color: string;
}

const columns: PipelineColumn[] = [
  { id: 'new', title: 'New', color: 'bg-accent' },
  { id: 'contacted', title: 'Contacted', color: 'bg-primary' },
  { id: 'qualified', title: 'Qualified', color: 'bg-primary-light' },
  { id: 'proposal', title: 'Proposal', color: 'bg-warning' },
  { id: 'negotiation', title: 'Negotiation', color: 'bg-warning-dark' },
  { id: 'closed_won', title: 'Closed Won', color: 'bg-success' },
];

interface LeadCardProps {
  lead: Lead;
  isDragging?: boolean;
}

function LeadCard({ lead, isDragging }: LeadCardProps) {
  return (
    <div
      className={clsx(
        'glass-light rounded-lg p-4 cursor-grab active:cursor-grabbing transition-all duration-200',
        'hover:bg-surface-700 group',
        isDragging && 'opacity-50 rotate-2 scale-105'
      )}
    >
      {/* Drag Handle */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
          <Link to={`/lead/${lead.id}`} className="font-medium text-text-primary hover:text-primary transition-colors">
            {lead.name}
          </Link>
        </div>
        <button className="p-1 rounded hover:bg-surface-600 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="w-4 h-4 text-text-muted" />
        </button>
      </div>

      {/* Company */}
      <p className="text-sm text-text-secondary mb-3">{lead.company}</p>

      {/* Tags */}
      <div className="flex items-center gap-2 mb-3">
        <SLABadge status={lead.slaStatus} />
        <PriorityBadge priority={lead.priority} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-1 text-text-muted">
          <DollarSign className="w-3 h-3" />
          <span className="text-xs">₹{(lead.value / 1000).toFixed(0)}K</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center" title={lead.assignedTo}>
            <User className="w-3 h-3 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Pipeline() {
  const [draggedLead, setDraggedLead] = useState<Lead | null>(null);

  const getLeadsByStage = (stage: LeadStage): Lead[] => {
    return leads.filter((lead) => lead.stage === stage);
  };

  const getColumnValue = (stage: LeadStage): number => {
    return getLeadsByStage(stage).reduce((sum, lead) => sum + lead.value, 0);
  };

  const handleDragStart = (lead: Lead) => {
    setDraggedLead(lead);
  };

  const handleDragEnd = () => {
    setDraggedLead(null);
  };

  return (
    <div className="min-h-screen">
      <Header title="Lead Pipeline" subtitle="Drag and drop to update stages" />
      
      <div className="p-6">
        {/* Pipeline Stats */}
        <div className="flex items-center gap-6 mb-6 overflow-x-auto pb-2">
          {columns.map((column) => {
            const count = getLeadsByStage(column.id).length;
            const value = getColumnValue(column.id);
            return (
              <div key={column.id} className="flex items-center gap-3 min-w-max">
                <div className={clsx('w-3 h-3 rounded-full', column.color)} />
                <div>
                  <p className="text-sm font-medium text-text-primary">{column.title}</p>
                  <p className="text-xs text-text-muted">{count} leads · ₹{(value / 100000).toFixed(1)}L</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => {
            const columnLeads = getLeadsByStage(column.id);
            
            return (
              <div
                key={column.id}
                className="flex-shrink-0 w-80"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDragEnd}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between mb-4 px-2">
                  <div className="flex items-center gap-2">
                    <div className={clsx('w-2 h-2 rounded-full', column.color)} />
                    <h3 className="font-semibold text-text-primary">{column.title}</h3>
                    <span className="px-2 py-0.5 text-xs bg-surface-700 rounded-full text-text-muted">
                      {columnLeads.length}
                    </span>
                  </div>
                  <button className="p-1 rounded hover:bg-surface-700 transition-colors">
                    <Plus className="w-4 h-4 text-text-muted" />
                  </button>
                </div>

                {/* Column Content */}
                <div className="space-y-3 min-h-[500px] p-2 rounded-xl bg-surface-800/30 border border-border/50">
                  {columnLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => handleDragStart(lead)}
                      onDragEnd={handleDragEnd}
                    >
                      <LeadCard lead={lead} isDragging={draggedLead?.id === lead.id} />
                    </div>
                  ))}

                  {columnLeads.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-32 text-text-muted">
                      <p className="text-sm">No leads</p>
                      <p className="text-xs">Drag leads here</p>
                    </div>
                  )}

                  {/* Add Lead Button */}
                  <button className="w-full p-3 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors group">
                    <div className="flex items-center justify-center gap-2 text-text-muted group-hover:text-primary">
                      <Plus className="w-4 h-4" />
                      <span className="text-sm">Add Lead</span>
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
