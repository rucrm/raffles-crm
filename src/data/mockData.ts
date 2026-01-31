import type { 
  Lead, KPI, SLAItem, Conversation, Message, TimelineEvent, 
  AuditEntry, ConfigItem, ChartDataPoint, User 
} from '../types';

// Users
export const users: User[] = [
  { id: 'u1', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'admin', department: 'Sales', isActive: true },
  { id: 'u2', name: 'Mike Chen', email: 'mike@company.com', role: 'manager', department: 'Sales', isActive: true },
  { id: 'u3', name: 'Emily Davis', email: 'emily@company.com', role: 'counsellor', department: 'Admissions', isActive: true },
  { id: 'u4', name: 'John Smith', email: 'john@company.com', role: 'counsellor', department: 'Admissions', isActive: true },
  { id: 'u5', name: 'Lisa Wang', email: 'lisa@company.com', role: 'viewer', department: 'Marketing', isActive: false },
];

// Leads
export const leads: Lead[] = [
  {
    id: 'L001',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@techcorp.in',
    phone: '+91 98765 43210',
    company: 'TechCorp Solutions',
    designation: 'CTO',
    source: 'linkedin',
    stage: 'qualified',
    assignedTo: 'Emily Davis',
    slaStatus: 'safe',
    priority: 'high',
    value: 250000,
    createdAt: '2026-01-15T10:30:00',
    lastContact: '2026-01-30T14:00:00',
    nextFollowUp: '2026-02-02T10:00:00',
    notes: 'Interested in enterprise plan. Decision maker.',
    tags: ['Enterprise', 'Hot Lead', 'Q1 Target']
  },
  {
    id: 'L002',
    name: 'Priya Sharma',
    email: 'priya.s@innovate.com',
    phone: '+91 87654 32109',
    company: 'Innovate Labs',
    designation: 'Product Manager',
    source: 'website',
    stage: 'proposal',
    assignedTo: 'John Smith',
    slaStatus: 'at_risk',
    priority: 'critical',
    value: 180000,
    createdAt: '2026-01-10T09:15:00',
    lastContact: '2026-01-28T11:30:00',
    nextFollowUp: '2026-01-31T15:00:00',
    notes: 'Proposal sent. Waiting for budget approval.',
    tags: ['Mid-Market', 'Proposal Sent']
  },
  {
    id: 'L003',
    name: 'Amit Patel',
    email: 'amit.patel@globalfin.com',
    phone: '+91 76543 21098',
    company: 'Global Finance Inc',
    designation: 'VP Operations',
    source: 'referral',
    stage: 'negotiation',
    assignedTo: 'Emily Davis',
    slaStatus: 'breached',
    priority: 'critical',
    value: 450000,
    createdAt: '2026-01-05T14:20:00',
    lastContact: '2026-01-25T09:00:00',
    nextFollowUp: '2026-01-30T10:00:00',
    notes: 'Price negotiation in progress. Need manager approval.',
    tags: ['Enterprise', 'Negotiation', 'SLA Breached']
  },
  {
    id: 'L004',
    name: 'Sneha Reddy',
    email: 'sneha.r@startupx.io',
    phone: '+91 65432 10987',
    company: 'StartupX',
    designation: 'Founder',
    source: 'event',
    stage: 'contacted',
    assignedTo: 'John Smith',
    slaStatus: 'safe',
    priority: 'medium',
    value: 75000,
    createdAt: '2026-01-25T16:45:00',
    lastContact: '2026-01-29T12:00:00',
    nextFollowUp: '2026-02-03T11:00:00',
    notes: 'Met at TechSummit 2026. Interested in starter plan.',
    tags: ['Startup', 'Event Lead']
  },
  {
    id: 'L005',
    name: 'Vikram Singh',
    email: 'vikram@megacorp.in',
    phone: '+91 54321 09876',
    company: 'MegaCorp Industries',
    designation: 'Director IT',
    source: 'cold_call',
    stage: 'new',
    assignedTo: 'Sarah Johnson',
    slaStatus: 'at_risk',
    priority: 'high',
    value: 320000,
    createdAt: '2026-01-28T08:00:00',
    lastContact: '2026-01-28T08:00:00',
    nextFollowUp: '2026-01-31T09:00:00',
    notes: 'Cold call successful. Needs follow-up.',
    tags: ['Enterprise', 'New']
  },
  {
    id: 'L006',
    name: 'Ananya Iyer',
    email: 'ananya@edutech.com',
    phone: '+91 43210 98765',
    company: 'EduTech Solutions',
    designation: 'CEO',
    source: 'partner',
    stage: 'qualified',
    assignedTo: 'Mike Chen',
    slaStatus: 'safe',
    priority: 'high',
    value: 200000,
    createdAt: '2026-01-20T11:30:00',
    lastContact: '2026-01-29T16:00:00',
    nextFollowUp: '2026-02-01T14:00:00',
    notes: 'Referred by partner. Very interested.',
    tags: ['Partner Referral', 'Education']
  },
  {
    id: 'L007',
    name: 'Karthik Nair',
    email: 'karthik@retailpro.in',
    phone: '+91 32109 87654',
    company: 'RetailPro',
    designation: 'Head of Digital',
    source: 'website',
    stage: 'closed_won',
    assignedTo: 'Emily Davis',
    slaStatus: 'safe',
    priority: 'medium',
    value: 150000,
    createdAt: '2026-01-01T09:00:00',
    lastContact: '2026-01-20T10:00:00',
    nextFollowUp: '2026-02-15T10:00:00',
    notes: 'Deal closed! Onboarding scheduled.',
    tags: ['Won', 'Retail']
  },
  {
    id: 'L008',
    name: 'Meera Joshi',
    email: 'meera@healthplus.com',
    phone: '+91 21098 76543',
    company: 'HealthPlus',
    designation: 'Operations Head',
    source: 'linkedin',
    stage: 'closed_lost',
    assignedTo: 'John Smith',
    slaStatus: 'safe',
    priority: 'low',
    value: 100000,
    createdAt: '2026-01-08T13:00:00',
    lastContact: '2026-01-22T15:00:00',
    nextFollowUp: '2026-04-01T10:00:00',
    notes: 'Lost to competitor. Follow up in Q2.',
    tags: ['Lost', 'Healthcare']
  }
];

// KPIs
export const kpis: KPI[] = [
  { id: 'kpi1', label: 'Total Leads', value: 156, change: 12.5, trend: 'up' },
  { id: 'kpi2', label: 'Conversion Rate', value: '24.8%', change: 3.2, trend: 'up' },
  { id: 'kpi3', label: 'Pipeline Value', value: 2450000, change: -5.1, trend: 'down', prefix: '₹' },
  { id: 'kpi4', label: 'Avg Response Time', value: '2.4h', change: -15.3, trend: 'up' },
  { id: 'kpi5', label: 'SLA Compliance', value: '87%', change: -2.1, trend: 'down' },
  { id: 'kpi6', label: 'Deals Closed', value: 23, change: 8.7, trend: 'up' },
];

// SLA Items
export const slaItems: SLAItem[] = [
  { id: 'sla1', leadId: 'L003', leadName: 'Amit Patel', type: 'follow_up', deadline: '2026-01-30T10:00:00', status: 'breached', assignedTo: 'Emily Davis', timeRemaining: '-2h', priority: 'critical' },
  { id: 'sla2', leadId: 'L002', leadName: 'Priya Sharma', type: 'resolution', deadline: '2026-01-31T15:00:00', status: 'at_risk', assignedTo: 'John Smith', timeRemaining: '4h', priority: 'high' },
  { id: 'sla3', leadId: 'L005', leadName: 'Vikram Singh', type: 'first_response', deadline: '2026-01-31T09:00:00', status: 'at_risk', assignedTo: 'Sarah Johnson', timeRemaining: '2h', priority: 'high' },
  { id: 'sla4', leadId: 'L001', leadName: 'Rajesh Kumar', type: 'callback', deadline: '2026-02-02T10:00:00', status: 'safe', assignedTo: 'Emily Davis', timeRemaining: '48h', priority: 'medium' },
  { id: 'sla5', leadId: 'L004', leadName: 'Sneha Reddy', type: 'follow_up', deadline: '2026-02-03T11:00:00', status: 'safe', assignedTo: 'John Smith', timeRemaining: '72h', priority: 'low' },
  { id: 'sla6', leadId: 'L006', leadName: 'Ananya Iyer', type: 'first_response', deadline: '2026-02-01T14:00:00', status: 'safe', assignedTo: 'Mike Chen', timeRemaining: '24h', priority: 'medium' },
];

// Conversations
export const conversations: Conversation[] = [
  { id: 'conv1', leadId: 'L001', leadName: 'Rajesh Kumar', leadCompany: 'TechCorp Solutions', lastMessage: 'Looking forward to the demo tomorrow!', lastMessageTime: '2026-01-30T14:32:00', unreadCount: 2 },
  { id: 'conv2', leadId: 'L002', leadName: 'Priya Sharma', leadCompany: 'Innovate Labs', lastMessage: 'Can you send the revised proposal?', lastMessageTime: '2026-01-30T11:15:00', unreadCount: 1 },
  { id: 'conv3', leadId: 'L003', leadName: 'Amit Patel', leadCompany: 'Global Finance Inc', lastMessage: 'We need to discuss the pricing.', lastMessageTime: '2026-01-29T16:45:00', unreadCount: 0 },
  { id: 'conv4', leadId: 'L004', leadName: 'Sneha Reddy', leadCompany: 'StartupX', lastMessage: 'Thanks for the information!', lastMessageTime: '2026-01-29T12:20:00', unreadCount: 0 },
  { id: 'conv5', leadId: 'L006', leadName: 'Ananya Iyer', leadCompany: 'EduTech Solutions', lastMessage: 'Let me check with my team.', lastMessageTime: '2026-01-29T17:00:00', unreadCount: 3 },
];

// Messages for conversation 1
export const messages: Message[] = [
  { id: 'm1', conversationId: 'conv1', from: 'Rajesh Kumar', to: 'Emily Davis', content: 'Hi Emily, I reviewed the proposal you sent.', timestamp: '2026-01-30T10:00:00', read: true, type: 'email' },
  { id: 'm2', conversationId: 'conv1', from: 'Emily Davis', to: 'Rajesh Kumar', content: 'Great! Do you have any questions about the pricing or features?', timestamp: '2026-01-30T10:15:00', read: true, type: 'email' },
  { id: 'm3', conversationId: 'conv1', from: 'Rajesh Kumar', to: 'Emily Davis', content: 'Yes, I wanted to understand the enterprise support options better.', timestamp: '2026-01-30T11:30:00', read: true, type: 'email' },
  { id: 'm4', conversationId: 'conv1', from: 'Emily Davis', to: 'Rajesh Kumar', content: 'Of course! With enterprise plan, you get 24/7 priority support, dedicated account manager, and SLA guarantees. Would you like to schedule a call to discuss in detail?', timestamp: '2026-01-30T12:00:00', read: true, type: 'email' },
  { id: 'm5', conversationId: 'conv1', from: 'Rajesh Kumar', to: 'Emily Davis', content: 'That sounds good. Can we do a demo tomorrow at 3 PM?', timestamp: '2026-01-30T14:00:00', read: true, type: 'email' },
  { id: 'm6', conversationId: 'conv1', from: 'Rajesh Kumar', to: 'Emily Davis', content: 'Looking forward to the demo tomorrow!', timestamp: '2026-01-30T14:32:00', read: false, type: 'email' },
];

// Timeline Events for Lead L001
export const timelineEvents: TimelineEvent[] = [
  { id: 'te1', leadId: 'L001', type: 'stage_change', title: 'Stage Updated', description: 'Moved from Contacted to Qualified', timestamp: '2026-01-28T14:00:00', user: 'Emily Davis' },
  { id: 'te2', leadId: 'L001', type: 'email', title: 'Email Sent', description: 'Sent product proposal document', timestamp: '2026-01-27T10:30:00', user: 'Emily Davis' },
  { id: 'te3', leadId: 'L001', type: 'call', title: 'Discovery Call', description: '45 min call - discussed requirements and budget', timestamp: '2026-01-25T15:00:00', user: 'Emily Davis' },
  { id: 'te4', leadId: 'L001', type: 'note', title: 'Note Added', description: 'Decision maker confirmed. Budget approved for Q1.', timestamp: '2026-01-22T11:00:00', user: 'Emily Davis' },
  { id: 'te5', leadId: 'L001', type: 'meeting', title: 'Initial Meeting', description: 'Virtual meeting with CTO and IT team', timestamp: '2026-01-18T10:00:00', user: 'Emily Davis' },
  { id: 'te6', leadId: 'L001', type: 'sla_update', title: 'SLA Status', description: 'Follow-up SLA marked as compliant', timestamp: '2026-01-16T09:00:00', user: 'System' },
];

// Audit Entries
export const auditEntries: AuditEntry[] = [
  { id: 'a1', action: 'update', user: 'Emily Davis', entityType: 'lead', entityId: 'L001', entityName: 'Rajesh Kumar', timestamp: '2026-01-30T14:00:00', details: 'Updated lead stage from Contacted to Qualified', ipAddress: '192.168.1.100' },
  { id: 'a2', action: 'create', user: 'Sarah Johnson', entityType: 'lead', entityId: 'L005', entityName: 'Vikram Singh', timestamp: '2026-01-28T08:00:00', details: 'Created new lead from cold call', ipAddress: '192.168.1.101' },
  { id: 'a3', action: 'update', user: 'John Smith', entityType: 'sla', entityId: 'sla2', entityName: 'Priya Sharma - Resolution', timestamp: '2026-01-28T11:30:00', details: 'Extended SLA deadline by 24 hours', ipAddress: '192.168.1.102' },
  { id: 'a4', action: 'export', user: 'Mike Chen', entityType: 'lead', entityId: 'bulk', entityName: 'Lead Report', timestamp: '2026-01-27T16:00:00', details: 'Exported 156 leads to CSV', ipAddress: '192.168.1.103' },
  { id: 'a5', action: 'login', user: 'Emily Davis', entityType: 'user', entityId: 'u3', entityName: 'Emily Davis', timestamp: '2026-01-30T09:00:00', details: 'Successful login from Chrome browser', ipAddress: '192.168.1.100' },
  { id: 'a6', action: 'update', user: 'Admin', entityType: 'config', entityId: 'cfg1', entityName: 'SLA Settings', timestamp: '2026-01-26T10:00:00', details: 'Updated first response SLA from 4h to 2h', ipAddress: '192.168.1.1' },
  { id: 'a7', action: 'delete', user: 'Sarah Johnson', entityType: 'lead', entityId: 'L099', entityName: 'Test Lead', timestamp: '2026-01-25T14:00:00', details: 'Deleted duplicate lead entry', ipAddress: '192.168.1.101' },
];

// Configuration Items
export const configItems: ConfigItem[] = [
  { id: 'cfg1', name: 'First Response SLA', description: 'Maximum time to first response for new leads', value: 2, type: 'number', category: 'sla', lastModified: '2026-01-26T10:00:00', modifiedBy: 'Admin' },
  { id: 'cfg2', name: 'Follow-up SLA', description: 'Maximum time between follow-ups', value: 48, type: 'number', category: 'sla', lastModified: '2026-01-20T09:00:00', modifiedBy: 'Admin' },
  { id: 'cfg3', name: 'Auto-assign Leads', description: 'Automatically assign new leads to available counsellors', value: true, type: 'boolean', category: 'general', lastModified: '2026-01-15T11:00:00', modifiedBy: 'Admin' },
  { id: 'cfg4', name: 'Email Notifications', description: 'Send email notifications for SLA warnings', value: true, type: 'boolean', category: 'notifications', lastModified: '2026-01-10T14:00:00', modifiedBy: 'Mike Chen' },
  { id: 'cfg5', name: 'Default Lead Source', description: 'Default source for manually created leads', value: 'website', type: 'select', options: ['website', 'referral', 'linkedin', 'cold_call', 'event', 'partner'], category: 'general', lastModified: '2026-01-05T10:00:00', modifiedBy: 'Admin' },
  { id: 'cfg6', name: 'Session Timeout', description: 'Auto-logout after inactivity (minutes)', value: 30, type: 'number', category: 'security', lastModified: '2026-01-01T09:00:00', modifiedBy: 'Admin' },
  { id: 'cfg7', name: 'WhatsApp Integration', description: 'Enable WhatsApp Business API integration', value: false, type: 'boolean', category: 'integrations', lastModified: '2026-01-20T16:00:00', modifiedBy: 'Admin' },
];

// Chart Data
export const conversionFunnelData: ChartDataPoint[] = [
  { name: 'New', value: 156 },
  { name: 'Contacted', value: 98 },
  { name: 'Qualified', value: 67 },
  { name: 'Proposal', value: 45 },
  { name: 'Negotiation', value: 28 },
  { name: 'Closed', value: 23 },
];

export const leadSourceData: ChartDataPoint[] = [
  { name: 'Website', value: 45 },
  { name: 'LinkedIn', value: 28 },
  { name: 'Referral', value: 22 },
  { name: 'Events', value: 18 },
  { name: 'Cold Call', value: 12 },
  { name: 'Partner', value: 31 },
];

export const monthlyTrendData: ChartDataPoint[] = [
  { name: 'Aug', leads: 85, conversions: 18, value: 1200000 },
  { name: 'Sep', leads: 92, conversions: 21, value: 1450000 },
  { name: 'Oct', leads: 110, conversions: 25, value: 1800000 },
  { name: 'Nov', leads: 125, conversions: 28, value: 2100000 },
  { name: 'Dec', leads: 138, conversions: 22, value: 1950000 },
  { name: 'Jan', leads: 156, conversions: 23, value: 2450000 },
];

export const teamPerformanceData: ChartDataPoint[] = [
  { name: 'Emily Davis', leads: 42, conversions: 12, revenue: 680000, value: 680000 },
  { name: 'John Smith', leads: 38, conversions: 8, revenue: 520000, value: 520000 },
  { name: 'Sarah Johnson', leads: 45, conversions: 15, revenue: 890000, value: 890000 },
  { name: 'Mike Chen', leads: 31, conversions: 10, revenue: 560000, value: 560000 },
];
