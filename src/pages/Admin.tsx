import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Button, Modal } from '../components/common/Modal';
import { ControlledTabs } from '../components/common/Tabs';
import { configItems, users } from '../data/mockData';
import type { ConfigItem, TabItem } from '../types';
import { Save, RefreshCw, Shield, Bell, Globe, UserCog, Edit2 } from 'lucide-react';
import { clsx } from 'clsx';

const tabs: TabItem[] = [
  { id: 'general', label: 'General', icon: <Globe className="w-4 h-4" /> },
  { id: 'sla', label: 'SLA Rules', icon: <Shield className="w-4 h-4" /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  { id: 'users', label: 'User Management', icon: <UserCog className="w-4 h-4" /> },
];

export function Admin() {
  const [activeTab, setActiveTab] = useState('general');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<ConfigItem | null>(null);

  const filteredConfig = configItems.filter(item => 
    activeTab === 'general' ? ['general', 'integrations'].includes(item.category) : item.category === activeTab
  );

  const handleEdit = (item: ConfigItem) => {
    setSelectedConfig(item);
    setIsEditModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Header title="System Administration" subtitle="Configure system settings and permissions" />
      
      <div className="p-6 space-y-6">
        <ControlledTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="animate-[fade-in_0.2s_ease-out]">
          {activeTab === 'users' ? (
            // User Management Panel
            <div className="glass rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border flex justify-between items-center">
                <h3 className="font-semibold text-text-primary">System Users</h3>
                <Button variant="primary" size="sm">Add User</Button>
              </div>
              <table className="w-full">
                <thead className="bg-surface-800">
                  <tr>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-text-muted uppercase">Name</th>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-text-muted uppercase">Role</th>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-text-muted uppercase">Department</th>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-text-muted uppercase">Status</th>
                    <th className="text-right py-3 px-6 text-xs font-semibold text-text-muted uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-surface-800/50">
                      <td className="py-3 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-surface-700 flex items-center justify-center text-xs font-medium">
                            {user.name.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text-primary">{user.name}</p>
                            <p className="text-xs text-text-muted">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-6 text-sm text-text-secondary capitalize">{user.role}</td>
                      <td className="py-3 px-6 text-sm text-text-secondary">{user.department}</td>
                      <td className="py-3 px-6">
                        <span className={clsx(
                          'px-2 py-0.5 text-xs rounded-full font-medium',
                          user.isActive ? 'bg-success/10 text-success' : 'bg-surface-700 text-text-muted'
                        )}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-right">
                        <button className="text-primary hover:text-primary-light text-sm font-medium">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            // Configuration Settings Panel
            <div className="glass rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border flex justify-between items-center bg-surface-800/50">
                <h3 className="font-semibold text-text-primary">Configuration Parameters</h3>
                <Button variant="secondary" size="sm">
                  <RefreshCw className="w-4 h-4" />
                  Reset Defaults
                </Button>
              </div>
              
              <div className="divide-y divide-border">
                {filteredConfig.map((item) => (
                  <div key={item.id} className="p-6 flex items-start justify-between hover:bg-surface-800/30 transition-colors">
                    <div className="flex-1 pr-6">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-text-primary">{item.name}</h4>
                        <span className="text-xs text-text-muted bg-surface-700 px-1.5 py-0.5 rounded capitalize">
                          {item.type}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">{item.description}</p>
                      <div className="flex items-center gap-4 text-xs text-text-muted">
                        <span>Last modified: {new Date(item.lastModified).toLocaleDateString()}</span>
                        <span>By: {item.modifiedBy}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-mono font-medium text-text-primary bg-surface-900 px-3 py-1.5 rounded border border-border">
                          {String(item.value)}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(item)}>
                        <Edit2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={selectedConfig ? `Edit ${selectedConfig.name}` : 'Edit Setting'}
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setIsEditModalOpen(false)}>
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </>
        }
      >
        {selectedConfig && (
          <div className="space-y-4">
            <p className="text-sm text-text-secondary">{selectedConfig.description}</p>
            <div>
              <label className="block text-xs font-semibold text-text-muted uppercase mb-1">Value</label>
              {selectedConfig.type === 'boolean' ? (
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="value" defaultChecked={Boolean(selectedConfig.value)} className="text-primary focus:ring-primary bg-surface-700 border-border" />
                    <span className="text-sm text-text-primary">True</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="value" defaultChecked={!selectedConfig.value} className="text-primary focus:ring-primary bg-surface-700 border-border" />
                    <span className="text-sm text-text-primary">False</span>
                  </label>
                </div>
              ) : selectedConfig.type === 'select' ? (
                <select className="w-full bg-surface-700 border border-border rounded-lg px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                  {selectedConfig.options?.map(opt => (
                    <option key={opt} value={opt} selected={opt === selectedConfig.value}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input 
                  type={selectedConfig.type === 'number' ? 'number' : 'text'} 
                  defaultValue={String(selectedConfig.value)}
                  className="w-full bg-surface-700 border border-border rounded-lg px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
