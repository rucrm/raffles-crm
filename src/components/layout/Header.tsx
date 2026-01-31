import { clsx } from 'clsx';
import { Search, Bell, Settings, User, ChevronDown } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="h-16 bg-surface-800/80 backdrop-blur-md border-b border-border px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: Title */}
      <div>
        <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
        {subtitle && (
          <p className="text-sm text-text-muted">{subtitle}</p>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className={clsx(
              'w-64 pl-10 pr-4 py-2 bg-surface-700 border border-border rounded-lg',
              'text-sm text-text-primary placeholder:text-text-muted',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'transition-all duration-200'
            )}
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-surface-700 transition-colors">
          <Bell className="w-5 h-5 text-text-secondary" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
        </button>

        {/* Settings */}
        <button className="p-2 rounded-lg hover:bg-surface-700 transition-colors">
          <Settings className="w-5 h-5 text-text-secondary" />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-surface-700 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-medium text-text-primary">Sarah Johnson</p>
            <p className="text-xs text-text-muted">Admin</p>
          </div>
          <ChevronDown className="w-4 h-4 text-text-muted hidden lg:block" />
        </button>
      </div>
    </header>
  );
}
