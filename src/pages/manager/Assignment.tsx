import { useState } from 'react';
import { UserPlus, Search, ArrowRight, UserCheck } from 'lucide-react';
import { leads, users } from '../../data/mockData';

export function LeadAssignment() {
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);
  
  // Filter for unassigned or new leads (mock logic: treating 'new' leads as theoretically assignable)
  // In a real app, assignedTo would be null/empty
  const unassignedLeads = leads.filter(l => 
    (l.stage === 'new') && 
    (l.name.toLowerCase().includes(searchTerm.toLowerCase()) || l.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const toggleSelect = (id: string) => {
    setSelectedLeads(prev => 
      prev.includes(id) ? prev.filter(lid => lid !== id) : [...prev, id]
    );
  };

  const handleAssign = (counselorId: string) => {
    console.log(`Assigning ${selectedLeads.length} leads to ${counselorId}`);
    // Dispatch assignment action
    setSelectedLeads([]);
    setShowAssignModal(false);
  };

  return (
    <div className="space-y-6">
        <header className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold text-text-primary">Lead Assignment</h1>
                <p className="text-text-secondary">Distribute leads effectively to your team.</p>
            </div>
            {selectedLeads.length > 0 && (
                <button 
                    onClick={() => setShowAssignModal(true)}
                    className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover shadow-lg shadow-primary/20 animate-in fade-in slide-in-from-bottom-2"
                >
                    <UserPlus className="w-4 h-4" />
                    <span>Assign {selectedLeads.length} Leads</span>
                </button>
            )}
        </header>

        {/* Lead Pool */}
        <div className="bg-surface-800 rounded-xl border border-border overflow-hidden flex flex-col h-[600px]">
            <div className="p-4 border-b border-border bg-surface-900/50 flex gap-4">
               <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input 
                      type="text" 
                      placeholder="Search new leads..." 
                      className="w-full pl-9 pr-4 py-2 bg-surface-800 border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                  />
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {unassignedLeads.map(lead => (
                    <div 
                        key={lead.id} 
                        onClick={() => toggleSelect(lead.id)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                            selectedLeads.includes(lead.id) 
                                ? 'bg-primary/10 border-primary shadow-sm' 
                                : 'bg-surface-800 border-border hover:border-text-muted hover:bg-surface-700'
                        }`}
                    >
                        <div className="flex items-center gap-4">
                            <div className={`w-5 h-5 rounded border flex items-center justify-center ${selectedLeads.includes(lead.id) ? 'bg-primary border-primary' : 'border-text-muted'}`}>
                                {selectedLeads.includes(lead.id) && <UserCheck className="w-3 h-3 text-white" />}
                            </div>
                            <div>
                                <h3 className="font-bold text-text-primary text-sm">{lead.name}</h3>
                                <p className="text-xs text-text-secondary">{lead.company} • {lead.source}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs px-2 py-1 rounded bg-surface-900 text-text-muted">{lead.stage}</span>
                            <span className="text-sm font-bold text-text-primary">₹{(lead.value / 1000).toFixed(0)}k</span>
                        </div>
                    </div>
                ))}
                 {unassignedLeads.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-text-secondary">
                        <p>No new leads found to assign.</p>
                    </div>
                )}
            </div>
        </div>

        {/* Assignment Modal */}
        {showAssignModal && (
            <div className="fixed inset-0 bg-surface-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-surface-800 border border-border rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
                    <header className="p-4 border-b border-border flex justify-between items-center">
                        <h3 className="font-bold text-lg text-text-primary">Select Counselor</h3>
                        <button onClick={() => setShowAssignModal(false)} className="text-text-secondary hover:text-text-primary">Close</button>
                    </header>
                    <div className="p-2 overflow-y-auto max-h-[400px]">
                        {users.filter(u => u.role === 'counsellor').map(counselor => (
                            <button 
                                key={counselor.id}
                                onClick={() => handleAssign(counselor.id)}
                                className="w-full text-left p-3 hover:bg-surface-700 rounded-lg flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-surface-600 flex items-center justify-center text-text-primary font-bold">
                                        {counselor.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-text-primary">{counselor.name}</p>
                                        <p className="text-xs text-text-secondary">{counselor.department}</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-primary transition-colors" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        )}
    </div>
  );
}
