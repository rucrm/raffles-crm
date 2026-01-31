import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { leads } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export function CounselorTasks() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [filter, setFilter] = useState('all'); // all, overdue, today, upcoming

  // Get tasks derived from leads next follow up and SLAs
  // In a real app, 'tasks' might be a separate entity, but here we derive them
  const myLeads = leads.filter(l => l.assignedTo === user?.name || l.assignedTo === 'Emily Davis');
  
  const tasks = myLeads.map(lead => {
     const isSlaBreached = lead.slaStatus === 'breached';
     const isOverdue = new Date(lead.nextFollowUp) < new Date();
     
     return {
        id: `task-${lead.id}`,
        leadId: lead.id,
        title: `Follow up with ${lead.name}`,
        subtext: lead.notes,
        dueDate: lead.nextFollowUp,
        priority: lead.priority,
        isOverdue,
        isSlaBreached,
        status: 'pending' // pending, completed
     };
  }).sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  const filteredTasks = tasks.filter(task => {
    if (filter === 'overdue') return task.isOverdue;
    // Simple date check for 'today' (ignoring exact time for simplicity in this demo logic)
    if (filter === 'today') {
        const today = new Date().toDateString();
        return new Date(task.dueDate).toDateString() === today;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-text-primary">Follow-ups & Tasks</h1>
           <p className="text-text-secondary">Don't drop the ball. Stay organized.</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-primary text-white' : 'bg-surface-800 text-text-secondary hover:text-text-primary'}`}
            >
                All
            </button>
            <button 
                onClick={() => setFilter('overdue')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'overdue' ? 'bg-danger text-white' : 'bg-surface-800 text-text-secondary hover:text-text-primary'}`}
            >
                Overdue
            </button>
            <button 
                onClick={() => setFilter('today')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'today' ? 'bg-surface-600 text-white' : 'bg-surface-800 text-text-secondary hover:text-text-primary'}`}
            >
                Due Today
            </button>
        </div>
      </header>

      <div className="grid gap-4">
        {filteredTasks.map(task => (
            <div key={task.id} className={`bg-surface-800 p-4 rounded-xl border border-border flex items-center justify-between group hover:border-primary/50 transition-all ${task.isOverdue ? 'border-l-4 border-l-danger' : 'border-l-4 border-l-primary'}`}>
                <div className="flex items-center gap-4">
                    <button className="w-6 h-6 rounded-full border-2 border-text-muted hover:border-success hover:bg-success/10 transition-colors flex items-center justify-center group-hover:border-primary">
                         <div className="w-3 h-3 rounded-full bg-transparent group-hover:bg-primary/50" />
                    </button>
                    <div>
                        <h3 className="font-bold text-text-primary flex items-center gap-2">
                            {task.title}
                            {task.isSlaBreached && (
                                <span className="px-2 py-0.5 rounded text-[10px] bg-danger/10 text-danger border border-danger/20">SLA BREACHED</span>
                            )}
                        </h3>
                        <p className="text-sm text-text-secondary truncate max-w-md">{task.subtext}</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="text-right">
                        <div className={`flex items-center justify-end gap-1 text-sm font-medium ${task.isOverdue ? 'text-danger' : 'text-text-secondary'}`}>
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(task.dueDate).toLocaleDateString()}
                        </div>
                        <div className={`flex items-center justify-end gap-1 text-xs ${task.isOverdue ? 'text-danger/70' : 'text-text-muted'}`}>
                             <Clock className="w-3 h-3" />
                             {new Date(task.dueDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                    </div>
                    <button 
                        onClick={() => navigate(`/counsellor/lead/${task.leadId}`)} // Assume we route to the counselor lead detail
                        className="p-2 hover:bg-surface-700 rounded-full text-text-secondary group-hover:text-primary transition-colors"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        ))}

        {filteredTasks.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-text-secondary">
                <div className="w-16 h-16 bg-surface-800 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">All caught up!</h3>
                <p>No tasks found for the selected filter.</p>
            </div>
        )}
      </div>
    </div>
  );
}
