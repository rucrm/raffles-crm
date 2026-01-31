import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard,
  Users,
  Kanban,
  Clock,
  MessageSquare,
  BarChart3,
  Settings,
  FileText,
  ChevronLeft,
  ChevronRight,
  ListTodo,
  ShieldAlert,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  // Common
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/', roles: ['admin', 'manager', 'counsellor'] },
  
  // Counselor Specific
  { id: 'my-leads', label: 'My Leads', icon: <Users className="w-5 h-5" />, path: '/counsellor/leads', roles: ['counsellor'] },
  { id: 'follow-ups', label: 'Follow Ups', icon: <ListTodo className="w-5 h-5" />, path: '/counsellor/tasks', roles: ['counsellor'] },
  { id: 'my-activity', label: 'My Activity', icon: <Clock className="w-5 h-5" />, path: '/counsellor/activity', roles: ['counsellor'] },

  // Manager Specific
  { id: 'team-performance', label: 'Team Performance', icon: <BarChart3 className="w-5 h-5" />, path: '/manager/performance', roles: ['manager', 'admin'] },
  { id: 'lead-assignment', label: 'Lead Assignment', icon: <UserCheck className="w-5 h-5" />, path: '/manager/assignment', roles: ['manager', 'admin'] },
  { id: 'sla-risk', label: 'SLA Risk', icon: <ShieldAlert className="w-5 h-5" />, path: '/manager/sla-risk', roles: ['manager', 'admin'] },
  { id: 'audit', label: 'Audit Log', icon: <FileText className="w-5 h-5" />, path: '/manager/audit', roles: ['manager', 'admin'] },

  // Admin/Legacy (keeping some for admin)
  { id: 'pipeline', label: 'Pipeline', icon: <Kanban className="w-5 h-5" />, path: '/pipeline', roles: ['admin'] },
  { id: 'communication', label: 'Communication', icon: <MessageSquare className="w-5 h-5" />, path: '/communication', roles: ['admin', 'manager'] },
  { id: 'admin', label: 'Admin Settings', icon: <Settings className="w-5 h-5" />, path: '/admin', roles: ['admin'] },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, login } = useAuth();

  const filteredItems = navItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <aside
      className={clsx(
        'h-screen bg-surface-800 border-r border-border flex flex-col transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <span className="font-bold text-lg text-text-primary">Raffles CRM</span>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-sm">R</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                'group relative',
                isActive
                  ? 'bg-primary/15 text-primary'
                  : 'text-text-secondary hover:bg-surface-700 hover:text-text-primary'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
                )}
                <span className={clsx(collapsed && 'mx-auto')}>{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="font-medium text-sm">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-danger text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.badge && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User & Collapse Info */}
      <div className="p-3 border-t border-border space-y-2">
        {!collapsed && user && (
            <div className="px-3 py-2 rounded-lg bg-surface-700/50 mb-2">
                <p className="text-xs text-text-muted">Logged in as:</p>
                <p className="font-semibold text-sm text-text-primary truncate">{user.name}</p>
                <div className="flex gap-2 mt-2">
                    <button onClick={() => login('counsellor')} className="text-[10px] px-1.5 py-0.5 bg-primary/20 text-primary rounded hover:bg-primary/30">Coun</button>
                    <button onClick={() => login('manager')} className="text-[10px] px-1.5 py-0.5 bg-secondary/20 text-secondary rounded hover:bg-secondary/30">Mgr</button>
                    <button onClick={() => login('admin')} className="text-[10px] px-1.5 py-0.5 bg-accent/20 text-accent rounded hover:bg-accent/30">Adm</button>
                </div>
            </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-text-secondary hover:bg-surface-700 hover:text-text-primary transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
