import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, ShieldAlert } from 'lucide-react';
import { slaItems } from '../../data/mockData';

export function SLARiskAudit() {
  const navigate = useNavigate();
  
  // Filter for risks
  const riskItems = slaItems.filter(s => s.status === 'at_risk' || s.status === 'breached')
                            .sort((a) => a.status === 'breached' ? -1 : 1);

  const getUrgencyColor = (status: string) => {
      return status === 'breached' ? 'border-l-danger bg-danger/5' : 'border-l-warning bg-warning/5';
  };

  return (
    <div className="space-y-6">
        <header className="flex justify-between items-center">
             <div>
                <h1 className="text-2xl font-bold text-text-primary">SLA Risk Review</h1>
                <p className="text-text-secondary">Monitor and escalate service level breaches.</p>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 bg-surface-800 border border-border rounded-lg">
                <ShieldAlert className="w-5 h-5 text-danger" />
                <span className="font-bold text-text-primary">{riskItems.length} Active Risks</span>
             </div>
        </header>

        <div className="grid gap-4">
            {riskItems.map(item => (
                <div key={item.id} className={`bg-surface-800 p-4 rounded-xl border border-border border-l-4 shadow-sm flex flex-col md:flex-row justify-between md:items-center gap-4 ${getUrgencyColor(item.status)}`}>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                            {item.status === 'breached' ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-danger/20 text-danger border border-danger/20 animate-pulse">Breached</span>
                            ) : (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-warning/20 text-warning border border-warning/20">At Risk</span>
                            )}
                            <h3 className="font-bold text-text-primary">{item.leadName}</h3>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-text-secondary">
                             <span>Type: {item.type.replace('_', ' ')}</span>
                             <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                Assigned to: <b className="text-text-primary">{item.assignedTo}</b>
                             </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="text-right">
                             <p className="text-xs text-text-muted uppercase">Deadline</p>
                             <p className="font-mono font-bold text-text-primary">{new Date(item.deadline).toLocaleString()}</p>
                             <p className="text-xs text-danger font-semibold">{item.timeRemaining} left</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-2 bg-surface-700 text-text-primary text-sm rounded-lg hover:bg-surface-600 transition-colors">
                                Escalate
                            </button>
                            <button className="px-3 py-2 bg-primary/10 text-primary text-sm rounded-lg hover:bg-primary/20 transition-colors">
                                Reassign
                            </button>
                            <button 
                                onClick={() => navigate(`/lead/${item.leadId}`)}
                                className="p-2 hover:bg-surface-700 rounded-full text-text-secondary"
                            >
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {riskItems.length === 0 && (
                <div className="text-center py-12 text-text-secondary bg-surface-800 rounded-xl border border-border">
                    <p>No active SLA risks found. System is healthy. 🟢</p>
                </div>
            )}
        </div>
    </div>
  );
}
