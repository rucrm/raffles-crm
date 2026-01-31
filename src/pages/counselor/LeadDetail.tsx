import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Mail, Calendar, MapPin, Tag, 
  Clock, CheckCircle, MessageSquare, Plus, Phone
} from 'lucide-react';
import { leads, timelineEvents } from '../../data/mockData';
import { Dialer } from '../../components/counselor/DialerInterface';

export function CounselorLeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lead = leads.find(l => l.id === id);
  const events = timelineEvents.filter(e => e.leadId === id);

  const [activeTab, setActiveTab] = useState('overview');

  if (!lead) return <div className="p-8 text-text-primary">Lead not found</div>;

  const handleCallEnd = (outcome: string, duration: number, notes: string) => {
    console.log('Call Ended:', { outcome, duration, notes });
    // In a real app, this would dispatch an API call to save the activity
  };

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col space-y-4">
      {/* Header */}
      <header className="flex items-center gap-4 py-2">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-surface-800 rounded-full text-text-secondary">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
           <div className="flex items-center gap-3">
             <h1 className="text-xl font-bold text-text-primary">{lead.name}</h1>
             <span className="px-2 py-0.5 rounded text-xs font-bold bg-surface-700 text-text-secondary uppercase">{lead.stage}</span>
           </div>
           <p className="text-sm text-text-secondary">{lead.designation} at {lead.company}</p>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        {/* Left Column: Lead Info & Timeline */}
        <div className="lg:col-span-2 flex flex-col gap-6 overflow-y-auto pr-2">
            {/* Quick Actions / SLA Panel */}
            <div className="bg-surface-800 p-4 rounded-xl border border-border shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                     <div className={`p-3 rounded-lg ${lead.slaStatus === 'breached' ? 'bg-danger/20 text-danger' : 'bg-primary/10 text-primary'}`}>
                        <Clock className="w-6 h-6" />
                     </div>
                     <div>
                        <p className="text-xs text-text-secondary uppercase font-semibold">Next Follow-Up</p>
                        <p className="text-lg font-bold text-text-primary">{new Date(lead.nextFollowUp).toLocaleDateString()}</p>
                     </div>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-surface-700 text-text-primary rounded-lg hover:bg-surface-600">
                        <Calendar className="w-4 h-4" />
                        <span>Reschedule</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-success text-white rounded-lg hover:bg-success-hover shadow-lg shadow-success/20">
                        <CheckCircle className="w-4 h-4" />
                        <span>Mark Done</span>
                    </button>
                </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-800 p-4 rounded-xl border border-border">
                    <h3 className="text-sm font-semibold text-text-secondary mb-3">Contact Details</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm text-text-primary">
                            <Mail className="w-4 h-4 text-text-muted" />
                            {lead.email}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-text-primary">
                            <MapPin className="w-4 h-4 text-text-muted" />
                            Bengaluru, India
                        </div>
                    </div>
                </div>
                <div className="bg-surface-800 p-4 rounded-xl border border-border">
                    <h3 className="text-sm font-semibold text-text-secondary mb-3">Priority & Tags</h3>
                    <div className="flex flex-wrap gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium uppercase border ${
                            lead.priority === 'critical' ? 'text-danger border-danger/30 bg-danger/10' : 'text-text-secondary border-border'
                        }`}>
                            {lead.priority} Priority
                        </span>
                        {lead.tags.map(tag => (
                            <span key={tag} className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-surface-700 text-text-secondary border border-border">
                                <Tag className="w-3 h-3" />
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tabs & Activity */}
            <div className="bg-surface-800 rounded-xl border border-border flex-1 flex flex-col min-h-[400px]">
                <div className="flex border-b border-border">
                    <button 
                        onClick={() => setActiveTab('overview')}
                        className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'overview' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
                    >
                        Timeline
                    </button>
                    <button 
                         onClick={() => setActiveTab('notes')}
                         className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'notes' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
                    >
                        Notes
                    </button>
                </div>
                
                <div className="p-6 flex-1 overflow-y-auto">
                    {activeTab === 'overview' && (
                        <div className="space-y-6 relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-px before:bg-border">
                            {events.map((event) => (
                                <div key={event.id} className="relative pl-10">
                                    <div className={`absolute left-0 top-1 w-8 h-8 rounded-full border-4 border-surface-800 flex items-center justify-center ${
                                        event.type === 'call' ? 'bg-primary text-white' : 'bg-surface-700 text-text-secondary'
                                    }`}>
                                        {event.type === 'call' ? <Phone className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                                    </div>
                                    <div className="bg-surface-900/50 p-3 rounded-lg border border-border">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="text-sm font-semibold text-text-primary">{event.title}</h4>
                                            <span className="text-xs text-text-muted">{new Date(event.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                        </div>
                                        <p className="text-sm text-text-secondary">{event.description}</p>
                                    </div>
                                </div>
                            ))}
                            <div className="relative pl-10">
                                <button className="w-full py-2 bg-surface-700 border border-dashed border-text-muted rounded-lg text-text-muted hover:bg-surface-600 hover:text-text-primary transition-colors flex items-center justify-center gap-2">
                                    <Plus className="w-4 h-4" />
                                    Log Manual Activity
                                </button>
                            </div>
                        </div>
                    )}
                     {activeTab === 'notes' && (
                        <textarea 
                            className="w-full h-full min-h-[200px] bg-transparent resize-none focus:outline-none text-text-primary"
                            placeholder="Type your notes here..."
                            defaultValue={lead.notes}
                        />
                    )}
                </div>
            </div>
        </div>

        {/* Right Column: Dialer (Sticky) */}
        <div className="lg:col-span-1">
            <div className="sticky top-4 h-[calc(100vh-10rem)]">
                <Dialer 
                    leadName={lead.name} 
                    leadNumber={lead.phone} 
                    onCallEnd={handleCallEnd} 
                />
            </div>
        </div>
      </div>
    </div>
  );
}
