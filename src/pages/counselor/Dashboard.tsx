import { useNavigate } from 'react-router-dom';
import { Phone, Clock, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import { leads, slaItems } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export function CounselorDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Filter data for the current user (mock implementation)
  const myLeads = leads.filter(l => l.assignedTo === user?.name || l.assignedTo === 'Emily Davis'); // Fallback for demo
  const mySLAs = slaItems.filter(s => s.assignedTo === user?.name || s.assignedTo === 'Emily Davis');
  
  // Calculate specific metrics
  const leadsToCall = myLeads.filter(l => l.stage === 'new' || l.stage === 'contacted').length;
  const overdueFollowUps = myLeads.filter(l => new Date(l.nextFollowUp) < new Date()).length;
  const atRiskSLAs = mySLAs.filter(s => s.status === 'at_risk' || s.status === 'breached').length;
  const closedThisMonth = myLeads.filter(l => l.stage === 'closed_won').length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-text-primary">Hello, {user?.name.split(' ')[0]} 👋</h1>
        <p className="text-text-secondary">Here's what you need to focus on today.</p>
      </header>

      {/* Action Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Widget 
          title="Calls to Make" 
          count={leadsToCall} 
          icon={<Phone className="w-5 h-5 text-white" />} 
          color="bg-primary"
          onClick={() => navigate('/counsellor/leads?filter=call')}
        />
        <Widget 
          title="Overdue Tasks" 
          count={overdueFollowUps} 
          icon={<Clock className="w-5 h-5 text-white" />} 
          color="bg-danger" 
          onClick={() => navigate('/counsellor/tasks')}
        />
        <Widget 
          title="SLA Risks" 
          count={atRiskSLAs} 
          icon={<AlertTriangle className="w-5 h-5 text-white" />} 
          color="bg-warning" 
          onClick={() => navigate('/counsellor/leads?filter=risk')}
        />
        <Widget 
          title="Won This Month" 
          count={closedThisMonth} 
          icon={<CheckCircle className="w-5 h-5 text-white" />} 
          color="bg-success" 
          onClick={() => navigate('/counsellor/leads?filter=won')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Actions Card */}
        <div className="bg-surface-800 rounded-xl border border-border p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-danger animate-pulse"></span>
              Priority Actions
            </h2>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          
          <div className="space-y-3">
             {mySLAs.filter(s => s.status !== 'safe').slice(0, 5).map(sla => (
                <div key={sla.id} className="p-3 bg-surface-900/50 rounded-lg border border-border flex justify-between items-center hover:bg-surface-700 transition-colors cursor-pointer"
                     onClick={() => navigate(`/lead/${sla.leadId}`)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        sla.status === 'breached' ? 'bg-danger/20 text-danger' : 'bg-warning/20 text-warning'
                    }`}>
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-text-primary text-sm">{sla.leadName}</h4>
                      <p className="text-xs text-text-secondary">{sla.type.replace('_', ' ')} • {sla.timeRemaining} left</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-surface-600 rounded-full text-text-muted">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
             ))}
             {mySLAs.filter(s => s.status !== 'safe').length === 0 && (
                <p className="text-text-muted text-center py-4">No urgent SLA risks! Great job. 🎉</p>
             )}
          </div>
        </div>

        {/* Next Leads to Call */}
        <div className="bg-surface-800 rounded-xl border border-border p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-text-primary">Next Up to Call</h2>
            <button className="text-sm text-primary hover:underline">Start Auto-Dialer</button>
          </div>
           <div className="space-y-3">
             {myLeads.filter(l => l.stage === 'new' || l.stage === 'contacted').slice(0, 5).map(lead => (
                <div key={lead.id} className="p-3 bg-surface-900/50 rounded-lg border border-border flex justify-between items-center hover:bg-surface-700 transition-colors cursor-pointer"
                  onClick={() => navigate(`/lead/${lead.id}`)}
                >
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                        <span className="font-bold text-sm">{lead.name.charAt(0)}</span>
                     </div>
                     <div>
                        <h4 className="font-medium text-text-primary text-sm">{lead.name}</h4>
                        <p className="text-xs text-text-secondary">{lead.company} • {lead.source}</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-surface-800 text-text-muted">{lead.stage}</span>
                    <button className="p-2 hover:bg-surface-600 rounded-full text-primary">
                        <Phone className="w-4 h-4" />
                    </button>
                  </div>
                </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}

function Widget({ title, count, icon, color, onClick }: { title: string, count: number, icon: React.ReactNode, color: string, onClick?: () => void }) {
  return (
    <div 
        onClick={onClick}
        className="bg-surface-800 p-5 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-text-secondary text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-text-primary">{count}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color} shadow-lg group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
