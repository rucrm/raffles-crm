// Lead Management Types
export type LeadStage = 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
export type SLAStatus = 'safe' | 'at_risk' | 'breached';
export type LeadSource = 'website' | 'referral' | 'linkedin' | 'cold_call' | 'event' | 'partner';
export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  designation: string;
  source: LeadSource;
  stage: LeadStage;
  assignedTo: string;
  slaStatus: SLAStatus;
  priority: Priority;
  value: number;
  createdAt: string;
  lastContact: string;
  nextFollowUp: string;
  notes: string;
  tags: string[];
}

// KPI Types
export type TrendDirection = 'up' | 'down' | 'neutral';

export interface KPI {
  id: string;
  label: string;
  value: string | number;
  change: number;
  trend: TrendDirection;
  prefix?: string;
  suffix?: string;
}

// SLA Types
export type SLAType = 'first_response' | 'follow_up' | 'resolution' | 'callback';

export interface SLAItem {
  id: string;
  leadId: string;
  leadName: string;
  type: SLAType;
  deadline: string;
  status: SLAStatus;
  assignedTo: string;
  timeRemaining: string;
  priority: Priority;
}

// Communication Types
export type MessageType = 'email' | 'call' | 'sms' | 'whatsapp' | 'meeting';

export interface Message {
  id: string;
  conversationId: string;
  from: string;
  to: string;
  content: string;
  timestamp: string;
  read: boolean;
  type: MessageType;
  attachments?: string[];
}

export interface Conversation {
  id: string;
  leadId: string;
  leadName: string;
  leadCompany: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  avatar?: string;
}

// Timeline Types
export type TimelineEventType = 'call' | 'email' | 'meeting' | 'note' | 'stage_change' | 'sla_update';

export interface TimelineEvent {
  id: string;
  leadId: string;
  type: TimelineEventType;
  title: string;
  description: string;
  timestamp: string;
  user: string;
  metadata?: Record<string, unknown>;
}

// Audit Types
export type AuditAction = 'create' | 'update' | 'delete' | 'view' | 'export' | 'login' | 'logout';
export type EntityType = 'lead' | 'user' | 'config' | 'sla' | 'communication';

export interface AuditEntry {
  id: string;
  action: AuditAction;
  user: string;
  entityType: EntityType;
  entityId: string;
  entityName: string;
  timestamp: string;
  details: string;
  ipAddress: string;
  oldValue?: string;
  newValue?: string;
}

// Configuration Types
export type ConfigCategory = 'general' | 'sla' | 'notifications' | 'integrations' | 'security';

export interface ConfigItem {
  id: string;
  name: string;
  description: string;
  value: string | number | boolean;
  type: 'string' | 'number' | 'boolean' | 'select';
  options?: string[];
  category: ConfigCategory;
  lastModified: string;
  modifiedBy: string;
}

// Analytics Types
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface MetricData {
  label: string;
  current: number;
  previous: number;
  change: number;
}

// User Types
export type UserRole = 'admin' | 'manager' | 'counsellor' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department: string;
  isActive: boolean;
}

// Tab Types
export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: number;
}

// Table Types
export interface Column<T> {
  key: keyof T | string;
  header: string;
  width?: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => React.ReactNode;
}

// Filter Types
export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'date' | 'search' | 'multi-select';
  options?: FilterOption[];
}
