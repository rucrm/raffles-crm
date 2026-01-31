import { useState, useEffect } from 'react';
import { Phone, PhoneOff, Mic, MicOff, User } from 'lucide-react';

interface DialerProps {
  leadName: string;
  leadNumber: string;
  onCallEnd: (outcome: string, duration: number, notes: string) => void;
}

export function Dialer({ leadName, leadNumber, onCallEnd }: DialerProps) {
  const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'connected' | 'ended'>('idle');
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  
  // Timer logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (callStatus === 'connected') {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startCall = () => {
    setCallStatus('calling');
    // Simulate connection delay
    setTimeout(() => {
      setCallStatus('connected');
    }, 1500);
  };

  const endCall = () => {
    setCallStatus('ended');
    setShowLogModal(true);
  };

  const handleLog = (outcome: string, notes: string) => {
    onCallEnd(outcome, duration, notes);
    setShowLogModal(false);
    setCallStatus('idle');
    setDuration(0);
  };

  return (
    <div className="bg-surface-800 border border-border rounded-xl overflow-hidden shadow-lg flex flex-col h-full relative">
      <div className="bg-surface-900 px-6 py-4 border-b border-border flex justify-between items-center">
        <h3 className="font-bold text-lg text-text-primary">Phone Dialer</h3>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            callStatus === 'connected' ? 'bg-success/20 text-success animate-pulse' : 
            callStatus === 'calling' ? 'bg-warning/20 text-warning' : 
            'bg-surface-700 text-text-secondary'
        }`}>
            {callStatus === 'connected' && <span className="w-2 h-2 bg-success rounded-full animate-ping mr-1"></span>}
            {callStatus}
        </div>
      </div>

      <div className="flex-1 p-8 flex flex-col items-center justify-center space-y-6">
         {/* User Info */}
         <div className="text-center space-y-2">
            <div className="w-24 h-24 bg-surface-700 rounded-full mx-auto flex items-center justify-center mb-4 border-4 border-surface-800 shadow-xl">
                 <User className="w-10 h-10 text-text-secondary" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary">{leadName}</h2>
            <p className="text-xl text-text-muted font-mono">{leadNumber}</p>
         </div>

         {/* Timer */}
         <div className="text-4xl font-mono font-bold text-text-primary">
            {formatTime(duration)}
         </div>

         {/* Actions */}
         <div className="flex items-center gap-6">
           {callStatus === 'idle' ? (
             <button 
                onClick={startCall}
                className="w-16 h-16 rounded-full bg-success flex items-center justify-center shadow-lg hover:bg-success-hover transition-transform hover:scale-105"
             >
                <Phone className="w-8 h-8 text-white" />
             </button>
           ) : (
             <>
               <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-4 rounded-full border border-border ${isMuted ? 'bg-surface-600' : 'bg-surface-800 hover:bg-surface-700'}`}
                >
                  {isMuted ? <MicOff className="w-6 h-6 text-text-primary" /> : <Mic className="w-6 h-6 text-text-primary" />}
               </button>
               
               <button 
                  onClick={endCall}
                  className="w-16 h-16 rounded-full bg-danger flex items-center justify-center shadow-lg hover:bg-danger-hover transition-transform hover:scale-105"
               >
                  <PhoneOff className="w-8 h-8 text-white" />
               </button>
             </>
           )}
         </div>
      </div>

      {showLogModal && (
        <CallLogModal 
            duration={formatTime(duration)} 
            onSave={handleLog} 
            onCancel={() => setShowLogModal(false)}
        />
      )}
    </div>
  );
}

function CallLogModal({ duration, onSave, onCancel }: { duration: string, onSave: (o: string, n: string) => void, onCancel: () => void }) {
    const [outcome, setOutcome] = useState('connected');
    const [notes, setNotes] = useState('');

    return (
        <div className="absolute inset-0 bg-surface-900/90 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <div className="bg-surface-800 border border-border rounded-xl p-6 w-full max-w-sm shadow-2xl">
                <h3 className="text-lg font-bold text-text-primary mb-4">Log Call Result</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-text-muted bg-surface-700/50 p-2 rounded">
                        <span>Duration:</span>
                        <span className="font-mono text-text-primary">{duration}</span>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Outcome</label>
                        <div className="grid grid-cols-2 gap-2">
                           {['Connected', 'No Answer', 'Wrong Number', 'Busy'].map((o) => (
                               <button
                                  key={o}
                                  onClick={() => setOutcome(o.toLowerCase().replace(' ', '_'))}
                                  className={`px-3 py-2 rounded text-sm font-medium border ${
                                     outcome === o.toLowerCase().replace(' ', '_') 
                                        ? 'bg-primary/20 border-primary text-primary' 
                                        : 'bg-surface-700 border-transparent text-text-secondary hover:bg-surface-600'
                                  }`}
                               >
                                {o}
                               </button>
                           ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Notes</label>
                        <textarea 
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full h-24 p-3 bg-surface-900 border border-border rounded-lg text-text-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm"
                            placeholder="Key takeaways..."
                        />
                    </div>

                    <button 
                        onClick={() => onSave(outcome, notes)}
                        className="w-full py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover shadow-lg shadow-primary/20"
                    >
                        Save Call Log
                    </button>
                    <button 
                         onClick={onCancel}
                         className="w-full py-2 text-text-secondary text-sm hover:underline"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
