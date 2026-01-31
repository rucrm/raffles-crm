import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { NavigateFunction } from 'react-router-dom';
import { 
  Search, Filter, Clock, 
  Phone, MoreVertical, Calendar 
} from 'lucide-react';
import { leads } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import type { Lead } from '../../types';

export function CounselorLeadList() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const filterType = searchParams.get('filter') || 'all';

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter leads for current counselor
  const myLeads = leads.filter(l => 
    (l.assignedTo === user?.name || l.assignedTo === 'Emily Davis') &&
    (l.name.toLowerCase().includes(searchTerm.toLowerCase()) || l.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Apply additional filters
  const filteredLeads = myLeads.filter(lead => {
    if (filterType === 'risk') return lead.slaStatus === 'at_risk' || lead.slaStatus === 'breached';
    if (filterType === 'call') return lead.stage === 'new' || lead.stage === 'contacted';
    if (filterType === 'won') return lead.stage === 'closed_won';
    
    if (statusFilter !== 'all') return lead.stage === statusFilter;
    
    return true;
  });

  const getSLAColor = (status: string) => {
    switch (status) {
      case 'breached': return 'text-danger bg-danger/10 border-danger/20';
      case 'at_risk': return 'text-warning bg-warning/10 border-warning/20';
      default: return 'text-success bg-success/10 border-success/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-danger';
      case 'high': return 'text-warning';
      default: return 'text-text-secondary';
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">My Leads</h1>
          <p className="text-text-secondary">Manage your active leads and SLAs.</p>
        </div>
        <div className="flex gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors">
                <Phone className="w-4 h-4" />
                <span>Start Power Dialer</span>
             </button>
        </div>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 bg-surface-800 p-4 rounded-xl border border-border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search leads by name or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface-900 border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex gap-3">
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-surface-900 border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="proposal">Proposal</option>
            <option value="negotiation">Negotiation</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-900 border border-border rounded-lg text-text-secondary hover:text-text-primary hover:border-primary/50 transition-colors">
            <Filter className="w-4 h-4" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Leads List */}
      <div className="grid gap-4">
        {filteredLeads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} navigate={navigate} getSLAColor={getSLAColor} getPriorityColor={getPriorityColor} />
        ))}
        {filteredLeads.length === 0 && (
            <div className="text-center py-12 text-text-secondary">
                <p>No leads found matching your filters.</p>
            </div>
        )}
      </div>
    </div>
  );
}

interface LeadCardProps {
    lead: Lead;
    navigate: NavigateFunction; 
    getSLAColor: (status: string) => string;
    getPriorityColor: (priority: string) => string;
}

function LeadCard({ lead, navigate, getSLAColor, getPriorityColor }: LeadCardProps) {
  return (
    <div className="bg-surface-800 p-4 rounded-xl border border-border hover:border-primary/50 transition-colors shadow-sm group">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
        
        {/* Main Info */}
        <div className="flex-1 min-w-0" onClick={() => navigate(`/counsellor/lead/${lead.id}`)} role="button">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="font-bold text-lg text-text-primary truncate">{lead.name}</h3>
            {lead.slaStatus !== 'safe' && (
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getSLAColor(lead.slaStatus)}`}>
                    {lead.slaStatus.replace('_', ' ')}
                </span>
            )}
            <span className={`text-xs font-medium uppercase tracking-wider ${getPriorityColor(lead.priority)}`}>
               {lead.priority} Priority
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <span className="truncate">{lead.designation} at {lead.company}</span>
            <span className="w-1 h-1 rounded-full bg-text-muted/50 hidden md:block" />
            <span className="hidden md:inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 
                Last Active: {new Date(lead.lastContact).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Action Section */}
        <div className="flex items-center gap-4 lg:border-l lg:border-border lg:pl-6">
            <div className="text-right hidden sm:block">
                <p className="text-xs text-text-muted uppercase">Next Follow-up</p>
                <div className="flex items-center justify-end gap-1 text-sm font-medium text-text-primary">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    {new Date(lead.nextFollowUp).toLocaleDateString()}
                </div>
            </div>
            
            <div className="flex items-center gap-2">
                <button 
                    onClick={() => navigate(`/counsellor/lead/${lead.id}`)}
                    className="p-2 bg-surface-700 text-text-primary rounded-lg hover:bg-surface-600 transition-colors"
                >
                    View
                </button>
                <button className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 hover:bg-surface-700 rounded-lg text-text-secondary">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}
