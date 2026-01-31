import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { ControlledTabs } from '../components/common/Tabs';
import { SLABadge, StageBadge, PriorityBadge, Badge } from '../components/common/Badge';
import { Button } from '../components/common/Modal';
import { leads, timelineEvents, slaItems, messages } from '../data/mockData';
import type { TabItem, TimelineEvent } from '../types';
import { 
  Mail, Phone, Building2, MapPin, Calendar, 
  User, FileText, Shield, History,
  Edit, MoreVertical, Send, Paperclip, PhoneCall,
  Video, CheckCircle, Plus
} from 'lucide-react';
import { clsx } from 'clsx';

const tabs: TabItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'timeline', label: 'Timeline', badge: 6 },
  { id: 'followups', label: 'Follow-ups' },
  { id: 'sla', label: 'SLA' },
  { id: 'communication', label: 'Communication', badge: 3 },
  { id: 'audit', label: 'Audit Log' },
];

const timelineIcons: Record<string, React.ReactNode> = {
  call: <PhoneCall className="w-4 h-4" />,
  email: <Mail className="w-4 h-4" />,
  meeting: <Video className="w-4 h-4" />,
  note: <FileText className="w-4 h-4" />,
  stage_change: <CheckCircle className="w-4 h-4" />,
  sla_update: <Shield className="w-4 h-4" />,
};

export function LeadDetail() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('overview');

  const lead = leads.find((l) => l.id === id) || leads[0];
  const leadTimeline = timelineEvents.filter((e) => e.leadId === lead.id);
  const leadSla = slaItems.filter((s) => s.leadId === lead.id);
  const leadMessages = messages.filter((m) => m.conversationId === 'conv1');

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen">
      <Header title="Lead Details" subtitle={lead.company} />
      
      <div className="p-6 space-y-6">
        {/* Lead Header Card */}
        <div className="glass rounded-xl p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Avatar and Basic Info */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-white">
                {lead.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h2 className="text-xl font-bold text-text-primary">{lead.name}</h2>
                <p className="text-text-secondary">{lead.designation}</p>
                <div className="flex items-center gap-2 mt-2">
                  <StageBadge stage={lead.stage} />
                  <PriorityBadge priority={lead.priority} />
                  <SLABadge status={lead.slaStatus} />
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-text-secondary">
                <Mail className="w-4 h-4 text-text-muted" />
                <span className="text-sm">{lead.email}</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <Phone className="w-4 h-4 text-text-muted" />
                <span className="text-sm">{lead.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <Building2 className="w-4 h-4 text-text-muted" />
                <span className="text-sm">{lead.company}</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <MapPin className="w-4 h-4 text-text-muted" />
                <span className="text-sm">India</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button variant="primary" size="md">
                <Edit className="w-4 h-4" />
                Edit
              </Button>
              <Button variant="secondary" size="md">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Value Card */}
          <div className="mt-6 pt-6 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-text-muted uppercase tracking-wider">Deal Value</p>
              <p className="text-lg font-bold text-text-primary">₹{lead.value.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase tracking-wider">Source</p>
              <p className="text-lg font-medium text-text-primary capitalize">{lead.source.replace('_', ' ')}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase tracking-wider">Created</p>
              <p className="text-sm font-medium text-text-primary">{formatDate(lead.createdAt)}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase tracking-wider">Next Follow-up</p>
              <p className="text-sm font-medium text-text-primary">{formatDate(lead.nextFollowUp)}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <ControlledTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Tab Content */}
        <div className="animate-[fade-in_0.2s_ease-out]">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Details */}
              <div className="lg:col-span-2 glass rounded-xl p-6">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Lead Details</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Notes</p>
                    <p className="text-text-primary">{lead.notes}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-2">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {lead.tags.map((tag) => (
                        <Badge key={tag} variant="neutral" size="sm">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Assigned To</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm text-white font-medium">
                        {lead.assignedTo.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-text-primary">{lead.assignedTo}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="secondary" size="md" className="w-full justify-start">
                    <Phone className="w-4 h-4" />
                    Schedule Call
                  </Button>
                  <Button variant="secondary" size="md" className="w-full justify-start">
                    <Mail className="w-4 h-4" />
                    Send Email
                  </Button>
                  <Button variant="secondary" size="md" className="w-full justify-start">
                    <Calendar className="w-4 h-4" />
                    Book Meeting
                  </Button>
                  <Button variant="secondary" size="md" className="w-full justify-start">
                    <FileText className="w-4 h-4" />
                    Add Note
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && (
            <div className="glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-6">Activity Timeline</h3>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                <div className="space-y-6">
                  {leadTimeline.map((event: TimelineEvent) => (
                    <div key={event.id} className="relative pl-10">
                      <div className={clsx(
                        'absolute left-0 w-8 h-8 rounded-full flex items-center justify-center',
                        event.type === 'stage_change' ? 'bg-success/20 text-success' :
                        event.type === 'call' ? 'bg-primary/20 text-primary' :
                        event.type === 'email' ? 'bg-accent/20 text-accent' :
                        event.type === 'meeting' ? 'bg-warning/20 text-warning' :
                        'bg-surface-700 text-text-secondary'
                      )}>
                        {timelineIcons[event.type]}
                      </div>
                      <div className="glass-light rounded-lg p-4">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-medium text-text-primary">{event.title}</h4>
                          <span className="text-xs text-text-muted">{formatDate(event.timestamp)}</span>
                        </div>
                        <p className="text-sm text-text-secondary">{event.description}</p>
                        <p className="text-xs text-text-muted mt-2">by {event.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Follow-ups Tab */}
          {activeTab === 'followups' && (
            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Scheduled Follow-ups</h3>
                <Button variant="primary" size="sm">
                  <Plus className="w-4 h-4" />
                  Add Follow-up
                </Button>
              </div>
              <div className="space-y-4">
                <div className="glass-light rounded-lg p-4 border-l-4 border-primary">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-text-primary">Demo Presentation</h4>
                      <p className="text-sm text-text-secondary mt-1">Present enterprise features and pricing</p>
                    </div>
                    <Badge variant="primary" size="sm">Upcoming</Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-3 text-sm text-text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(lead.nextFollowUp)}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {lead.assignedTo}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SLA Tab */}
          {activeTab === 'sla' && (
            <div className="glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-6">SLA Status</h3>
              {leadSla.length > 0 ? (
                <div className="space-y-4">
                  {leadSla.map((sla) => (
                    <div key={sla.id} className={clsx(
                      'glass-light rounded-lg p-4 border-l-4',
                      sla.status === 'safe' && 'border-success',
                      sla.status === 'at_risk' && 'border-warning',
                      sla.status === 'breached' && 'border-danger',
                    )}>
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-text-primary capitalize">
                            {sla.type.replace('_', ' ')}
                          </h4>
                          <p className="text-sm text-text-secondary mt-1">
                            Deadline: {formatDate(sla.deadline)}
                          </p>
                        </div>
                        <SLABadge status={sla.status} />
                      </div>
                      <div className="flex items-center gap-4 mt-3">
                        <span className={clsx(
                          'text-sm font-medium',
                          sla.status === 'safe' && 'text-success',
                          sla.status === 'at_risk' && 'text-warning',
                          sla.status === 'breached' && 'text-danger',
                        )}>
                          {sla.timeRemaining} remaining
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-text-muted">
                  <CheckCircle className="w-12 h-12 mx-auto mb-3 text-success" />
                  <p>All SLAs are compliant</p>
                </div>
              )}
            </div>
          )}

          {/* Communication Tab */}
          {activeTab === 'communication' && (
            <div className="glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-6">Message Thread</h3>
              <div className="space-y-4 mb-6">
                {leadMessages.map((msg) => (
                  <div key={msg.id} className={clsx(
                    'flex',
                    msg.from === lead.name ? 'justify-start' : 'justify-end'
                  )}>
                    <div className={clsx(
                      'max-w-[70%] rounded-lg p-4',
                      msg.from === lead.name 
                        ? 'bg-surface-700 rounded-bl-none' 
                        : 'bg-primary/20 rounded-br-none'
                    )}>
                      <p className="text-sm text-text-primary">{msg.content}</p>
                      <p className="text-xs text-text-muted mt-2">
                        {formatDate(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Reply Input */}
              <div className="flex items-end gap-3 pt-4 border-t border-border">
                <div className="flex-1">
                  <textarea
                    placeholder="Type your message..."
                    rows={2}
                    className="w-full px-4 py-3 bg-surface-700 border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="md">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Button variant="primary" size="md">
                    <Send className="w-4 h-4" />
                    Send
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Audit Tab */}
          {activeTab === 'audit' && (
            <div className="glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-6">Audit Log</h3>
              <div className="space-y-3">
                {[
                  { action: 'Stage updated', details: 'Contacted → Qualified', user: 'Emily Davis', time: '2 hours ago' },
                  { action: 'Email sent', details: 'Product proposal document', user: 'Emily Davis', time: '3 days ago' },
                  { action: 'Note added', details: 'Decision maker confirmed', user: 'Emily Davis', time: '1 week ago' },
                  { action: 'Lead created', details: 'From LinkedIn', user: 'System', time: '2 weeks ago' },
                ].map((log, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-surface-800/50 transition-colors">
                    <History className="w-4 h-4 text-text-muted" />
                    <div className="flex-1">
                      <p className="text-sm text-text-primary">{log.action}</p>
                      <p className="text-xs text-text-muted">{log.details}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-text-secondary">{log.user}</p>
                      <p className="text-xs text-text-muted">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


