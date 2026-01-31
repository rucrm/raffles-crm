import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { users, teamPerformanceData } from '../../data/mockData';

interface PerformanceStat {
    name: string;
    leads: number;
    conversions: number;
    revenue: number;
}

// Fallback data in case import fails or for development
const FALLBACK_USERS = [
  { id: 'u1', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'admin', department: 'Sales', isActive: true },
  { id: 'u2', name: 'Mike Chen', email: 'mike@company.com', role: 'manager', department: 'Sales', isActive: true },
  { id: 'u3', name: 'Emily Davis', email: 'emily@company.com', role: 'counsellor', department: 'Admissions', isActive: true },
  { id: 'u4', name: 'John Smith', email: 'john@company.com', role: 'counsellor', department: 'Admissions', isActive: true },
];

const FALLBACK_STATS = [
  { name: 'Emily Davis', leads: 42, conversions: 12, revenue: 680000, value: 680000 },
  { name: 'John Smith', leads: 38, conversions: 8, revenue: 520000, value: 520000 },
  { name: 'Sarah Johnson', leads: 45, conversions: 15, revenue: 890000, value: 890000 },
  { name: 'Mike Chen', leads: 31, conversions: 10, revenue: 560000, value: 560000 },
];

export function ManagerPerformance() {
  const [sortField, setSortField] = useState<keyof PerformanceStat>('leads');

  // Use fallback if imports are undefined
  const activeUsers = users || FALLBACK_USERS;
  const activeData = teamPerformanceData || FALLBACK_STATS;

  const getCounselorName = (name: string) => {
    if (!activeUsers) return { name, avatar: '' };
    return activeUsers.find(u => u.name === name) || { name, avatar: '' };
  };

  const sortedData = [...(activeData || [])].sort((a, b) => {
    // Explicit casting to handle potential index signature issues from chart data types
    const statA = a as unknown as PerformanceStat;
    const statB = b as unknown as PerformanceStat;
    
    const valA = (statA[sortField] as number) || 0;
    const valB = (statB[sortField] as number) || 0;
    
    return valB - valA;
  });

  if (!activeData || activeData.length === 0) {
      return (
        <div className="p-8 text-center bg-surface-800 rounded-xl border border-border">
            <p className="text-text-secondary">Loading performance data or no data available...</p>
        </div>
      );
  }

  return (
    <div className="space-y-6">
      <header>
         <h1 className="text-2xl font-bold text-text-primary">Counselor Performance</h1>
         <p className="text-text-secondary">Track team metrics and activity.</p>
      </header>
      
      <div className="bg-surface-800 rounded-xl border border-border overflow-hidden">
         <div className="overflow-x-auto">
             <table className="w-full">
                 <thead className="bg-surface-900 border-b border-border">
                     <tr>
                         <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">Counselor</th>
                         <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary" onClick={() => setSortField('leads')}>
                            Leads Assigned
                         </th>
                         <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary" onClick={() => setSortField('conversions')}>
                            Conversions
                         </th>
                         <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">
                            Conversion Rate
                         </th>
                         <th className="px-6 py-4 text-left text-xs font-bold text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary" onClick={() => setSortField('revenue')}>
                            Revenue Generated
                         </th>
                         <th className="px-6 py-4 text-right text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-border">
                     {sortedData.map((stat, index) => {
                        const counselor = getCounselorName(stat.name) as { department?: string };
                        
                        // Safe access and calculation
                        const leadsCount = (stat.leads as number) || 0;
                        const conversionsCount = (stat.conversions as number) || 0;
                        const revenueAmount = (stat.revenue as number) || 0;
                        
                        // Avoiding division by zero
                        const conversionRate = leadsCount > 0 
                            ? ((conversionsCount / leadsCount) * 100).toFixed(1) 
                            : '0.0';
                        
                        return (
                            <tr key={index} className="hover:bg-surface-700/30 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-surface-700 flex items-center justify-center font-bold text-text-primary">
                                            {stat.name ? stat.name.charAt(0) : '?'}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-text-primary">{stat.name || 'Unknown'}</div>
                                            <div className="text-xs text-text-secondary">{counselor.department || 'Sales'}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-text-primary font-mono">{leadsCount}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <div className="text-sm text-text-primary font-mono">{conversionsCount}</div>
                                        <TrendingUp className="w-4 h-4 text-success" />
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-2 bg-surface-900 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary" style={{ width: `${Math.min(parseFloat(conversionRate), 100)}%` }} />
                                        </div>
                                        <span className="text-sm text-text-secondary">{conversionRate}%</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-bold text-text-primary">₹{revenueAmount.toLocaleString()}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                     <span className="px-2 py-1 rounded text-xs font-medium bg-success/10 text-success border border-success/20">
                                        Active
                                     </span>
                                </td>
                            </tr>
                        );
                     })}
                 </tbody>
             </table>
         </div>
      </div>
    </div>
  );
}
