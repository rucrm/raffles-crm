import { useNavigate } from 'react-router-dom';
import { Users, AlertTriangle, TrendingUp, PhoneCall, ArrowRight, BarChart } from 'lucide-react';
import { users, leads, slaItems } from '../../data/mockData';

export function ManagerDashboard() {
  const navigate = useNavigate();

  // Metrics
  const totalLeads = leads.length;
  const activeCounselors = users.filter(u => u.role === 'counsellor' && u.isActive).length;
  const slaBreaches = slaItems.filter(s => s.status === 'breached').length;
  const conversionRate = 24.8; // derived or mock

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-text-primary">Manager Overview</h1>
        <p className="text-text-secondary">Team performance and operational health monitoring.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <MetricCard 
            title="Active Counselors" 
            value={activeCounselors} 
            icon={<Users className="w-5 h-5 text-primary" />} 
            trend="+1 this week"
            trendColor="text-success"
         />
         <MetricCard 
            title="Total Pipeline" 
            value={totalLeads} 
            icon={<BarChart className="w-5 h-5 text-info" />} 
            trend="+12% vs last month"
            trendColor="text-success"
         />
         <MetricCard 
            title="SLA Breaches" 
            value={slaBreaches} 
            icon={<AlertTriangle className="w-5 h-5 text-danger" />} 
            trend="-5% improvement"
            trendColor="text-success"
            onClick={() => navigate('/manager/sla-risk')}
         />
         <MetricCard 
            title="Conversion Rate" 
            value={`${conversionRate}%`} 
            icon={<TrendingUp className="w-5 h-5 text-success" />} 
            trend="+3.2% vs target"
            trendColor="text-success"
         />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Snapshot */}
        <div className="bg-surface-800 rounded-xl border border-border p-6">
           <div className="flex justify-between items-center mb-6">
               <h2 className="text-lg font-bold text-text-primary">Team Performance Today</h2>
               <button onClick={() => navigate('/manager/performance')} className="text-sm text-primary hover:underline flex items-center gap-1">
                  Full Report <ArrowRight className="w-4 h-4" />
               </button>
           </div>
           
           <div className="space-y-4">
              {users.filter(u => u.role === 'counsellor').map(counselor => (
                 <div key={counselor.id} className="flex items-center justify-between p-3 bg-surface-900/50 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-surface-700 flex items-center justify-center text-text-primary font-bold">
                            {counselor.name.charAt(0)}
                        </div>
                        <div>
                            <p className="font-medium text-text-primary text-sm">{counselor.name}</p>
                            <div className="flex items-center gap-2 text-xs text-text-secondary">
                                <span className="flex items-center gap-1"><PhoneCall className="w-3 h-3" /> 45 calls</span>
                                <span className="w-1 h-1 rounded-full bg-border" />
                                <span className="text-success">2 Deals</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                         <div className="w-24 h-2 bg-surface-700 rounded-full overflow-hidden mb-1">
                             <div className="h-full bg-primary" style={{ width: '75%' }}></div>
                         </div>
                         <p className="text-xs text-text-muted">75% to Daily Target</p>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* SLA Risk Monitor */}
        <div className="bg-surface-800 rounded-xl border border-border p-6">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-lg font-bold text-text-primary">SLA Risk Monitor</h2>
               <button onClick={() => navigate('/manager/sla-risk')} className="text-sm text-primary hover:underline">
                  View All Risks
               </button>
           </div>

           <div className="space-y-3">
                {slaItems.filter(s => s.status !== 'safe').slice(0, 5).map(sla => (
                    <div key={sla.id} className="flex items-center justify-between p-3 border-l-4 border-l-danger bg-surface-900/30 rounded-r-lg">
                        <div>
                            <p className="text-sm font-medium text-text-primary">{sla.leadName}</p>
                            <p className="text-xs text-text-secondary">Assigned to: {sla.assignedTo}</p>
                        </div>
                        <div className="text-right">
                             <p className={`text-xs font-bold uppercase ${sla.status === 'breached' ? 'text-danger' : 'text-warning'}`}>
                                {sla.status}
                             </p>
                             <p className="text-xs text-text-muted">{sla.timeRemaining} remaining</p>
                        </div>
                    </div>
                ))}
                {slaItems.filter(s => s.status !== 'safe').length === 0 && (
                    <p className="text-center text-text-secondary py-4">Operating within SLAs. Status Green. 🟢</p>
                )}
           </div>
        </div>
      </div>
    </div>
  );
}

interface MetricCardProps {
    title: string;
    value: number | string;
    icon: React.ReactNode;
    trend: string;
    trendColor: string;
    onClick?: () => void;
}

function MetricCard({ title, value, icon, trend, trendColor, onClick }: MetricCardProps) {
    return (
        <div onClick={onClick} className={`bg-surface-800 p-5 rounded-xl border border-border shadow-sm flex flex-col justify-between h-32 ${onClick ? 'cursor-pointer hover:border-primary/50' : ''}`}>
            <div className="flex justify-between items-start">
                <span className="text-text-secondary text-sm font-medium">{title}</span>
                <div className="p-2 bg-surface-700/50 rounded-lg">{icon}</div>
            </div>
            <div>
                <h3 className="text-2xl font-bold text-text-primary">{value}</h3>
                <p className={`text-xs mt-1 ${trendColor}`}>{trend}</p>
            </div>
        </div>
    );
}
