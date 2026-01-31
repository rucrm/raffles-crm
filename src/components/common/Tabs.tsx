import { useState } from 'react';
import { clsx } from 'clsx';
import type { TabItem } from '../../types';

interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  children?: React.ReactNode;
}

interface TabPanelProps {
  id: string;
  activeTab: string;
  children: React.ReactNode;
}

export function Tabs({ tabs, defaultTab, onChange }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  return (
    <div className="border-b border-border">
      <nav className="flex gap-1 overflow-x-auto pb-px" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={clsx(
              'relative flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors',
              'hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              activeTab === tab.id
                ? 'text-primary'
                : 'text-text-muted'
            )}
          >
            {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
            {tab.label}
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className={clsx(
                'ml-1 px-2 py-0.5 text-xs rounded-full',
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-surface-700 text-text-secondary'
              )}>
                {tab.badge}
              </span>
            )}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}

export function TabPanel({ id, activeTab, children }: TabPanelProps) {
  if (id !== activeTab) return null;
  
  return (
    <div
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      className="animate-[fade-in_0.2s_ease-out]"
    >
      {children}
    </div>
  );
}

// Controlled tabs variant
interface ControlledTabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function ControlledTabs({ tabs, activeTab, onTabChange }: ControlledTabsProps) {
  return (
    <div className="border-b border-border">
      <nav className="flex gap-1 overflow-x-auto pb-px" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            className={clsx(
              'relative flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors',
              'hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              activeTab === tab.id
                ? 'text-primary'
                : 'text-text-muted'
            )}
          >
            {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
            {tab.label}
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className={clsx(
                'ml-1 px-2 py-0.5 text-xs rounded-full',
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-surface-700 text-text-secondary'
              )}>
                {tab.badge}
              </span>
            )}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
