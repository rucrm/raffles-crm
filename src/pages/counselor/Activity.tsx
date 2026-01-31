import { 
  Phone, Mail, Clock, FileText, ArrowUpRight 
} from 'lucide-react';
import { timelineEvents, leads } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export function CounselorActivity() {
  const { user } = useAuth();
  
  // Filter events performed by this user
  // (In mock data, 'Emily Davis' is the counselor name we check against)
  const myEvents = timelineEvents.filter(e => e.user === user?.name || e.user === 'Emily Davis');
  
  // Sort by date desc
  const sortedEvents = [...myEvents].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const getIcon = (type: string) => {
    switch (type) {
      case 'call': return <Phone className="w-4 h-4" />;
      case 'email': return <Mail className="w-4 h-4" />;
      case 'note': return <FileText className="w-4 h-4" />;
      case 'stage_change': return <ArrowUpRight className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'call': return 'bg-primary text-white';
      case 'email': return 'bg-info text-white';
      case 'stage_change': return 'bg-success text-white';
      default: return 'bg-surface-700 text-text-secondary';
    }
  };

  return (
    <div className="space-y-6">
       <header>
           <h1 className="text-2xl font-bold text-text-primary">Activity Timeline</h1>
           <p className="text-text-secondary">Your recent actions and updates.</p>
       </header>

       <div className="relative border-l border-border ml-4 space-y-8">
          {sortedEvents.map((event) => {
             // Find associated lead name for context
             const lead = leads.find(l => l.id === event.leadId);
             
             return (
                 <div key={event.id} className="relative pl-8">
                    <div className={`absolute -left-4 top-1 w-8 h-8 rounded-full border-4 border-surface-900 flex items-center justify-center shadow-sm ${getColor(event.type)}`}>
                        {getIcon(event.type)}
                    </div>
                    
                    <div className="bg-surface-800 p-4 rounded-xl border border-border hover:border-border-hover transition-colors">
                        <div className="flex justify-between items-start mb-2">
                             <div>
                                 <h3 className="font-bold text-text-primary text-sm flex items-center gap-2">
                                     {event.title}
                                     <span className="font-normal text-text-secondary">with</span>
                                     <span className="text-primary">{lead?.name || 'Unknown Lead'}</span>
                                 </h3>
                             </div>
                             <span className="text-xs text-text-muted">{new Date(event.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="text-text-secondary text-sm bg-surface-900/50 p-2 rounded border border-border/50">
                            {event.description}
                        </p>
                    </div>
                 </div>
             );
          })}
          
          {sortedEvents.length === 0 && (
             <div className="text-center py-8 text-text-secondary">
                 No activity logged yet. Time to get to work! 🚀
             </div>
          )}
       </div>
    </div>
  );
}
