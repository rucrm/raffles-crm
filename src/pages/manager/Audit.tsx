import { useState } from 'react';
import { Filter, Search, Download } from 'lucide-react';
import { auditEntries } from '../../data/mockData';

export function ManagerAudit() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredAudit = auditEntries.filter(entry => 
    entry.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
    entry.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.details.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
       <header className="flex justify-between items-center">
            <div>
               <h1 className="text-2xl font-bold text-text-primary">System Audit Log</h1>
               <p className="text-text-secondary">Track all user activities and system changes.</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-800 border border-border rounded-lg hover:bg-surface-700 text-text-primary">
                <Download className="w-4 h-4" />
                <span>Export Log</span>
            </button>
       </header>

       <div className="bg-surface-800 rounded-xl border border-border p-4 flex gap-4">
           <div className="relative flex-1">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
               <input 
                  type="text" 
                  placeholder="Search by user, action, or details..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-surface-900 border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-primary"
               />
           </div>
           <button className="flex items-center gap-2 px-4 py-2 bg-surface-900 border border-border rounded-lg text-text-secondary hover:text-text-primary">
               <Filter className="w-4 h-4" />
               <span>Filter</span>
           </button>
       </div>

       <div className="bg-surface-800 rounded-xl border border-border overflow-hidden">
            <table className="w-full">
                <thead className="bg-surface-900 border-b border-border">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">Timestamp</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">User</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">Action</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">Entity</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">Details</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">IP Address</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {filteredAudit.map(entry => (
                        <tr key={entry.id} className="hover:bg-surface-700/30 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary font-mono">
                                {new Date(entry.timestamp).toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-surface-700 flex items-center justify-center text-xs">
                                        {entry.user.charAt(0)}
                                    </div>
                                    {entry.user}
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                    entry.action === 'delete' ? 'bg-danger/10 text-danger' : 
                                    entry.action === 'create' ? 'bg-success/10 text-success' : 
                                    entry.action === 'update' ? 'bg-info/10 text-info' : 
                                    'bg-surface-700 text-text-secondary'
                                }`}>
                                    {entry.action}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                                {entry.entityType} <span className="text-text-muted">#{entry.entityId}</span>
                            </td>
                            <td className="px-6 py-4 text-sm text-text-secondary max-w-xs truncate" title={entry.details}>
                                {entry.details}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted font-mono">
                                {entry.ipAddress}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
       </div>
    </div>
  );
}
