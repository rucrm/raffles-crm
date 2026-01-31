import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Modal';
import { conversations, messages, leads } from '../data/mockData';
import type { Conversation } from '../types';
import { Search, Send, Paperclip, Phone, Video, MoreVertical, Mail, MessageSquare } from 'lucide-react';
import { clsx } from 'clsx';

export function Communication() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);
  const [messageText, setMessageText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const currentLead = selectedConversation 
    ? leads.find(l => l.id === selectedConversation.leadId) 
    : null;

  const filteredConversations = conversations.filter(conv =>
    conv.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.leadCompany.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const formatFullDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen">
      <Header title="Communication Center" subtitle="Unified inbox for all conversations" />
      
      <div className="h-[calc(100vh-64px)] flex">
        {/* Left Panel - Conversation List */}
        <div className="w-80 border-r border-border flex flex-col bg-surface-800/50">
          {/* Search */}
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface-700 border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={clsx(
                  'w-full p-4 text-left border-b border-border/50 transition-colors',
                  selectedConversation?.id === conv.id
                    ? 'bg-primary/10 border-l-2 border-l-primary'
                    : 'hover:bg-surface-700'
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-medium text-white">
                      {conv.leadName.split(' ').map(n => n[0]).join('')}
                    </div>
                    {conv.unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger rounded-full flex items-center justify-center text-xs text-white font-medium">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-text-primary truncate">{conv.leadName}</p>
                      <span className="text-xs text-text-muted">{formatTime(conv.lastMessageTime)}</span>
                    </div>
                    <p className="text-xs text-text-muted truncate">{conv.leadCompany}</p>
                    <p className="text-sm text-text-secondary truncate mt-1">{conv.lastMessage}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center Panel - Message Thread */}
        <div className="flex-1 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Thread Header */}
              <div className="h-16 px-6 flex items-center justify-between border-b border-border bg-surface-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-medium text-white">
                    {selectedConversation.leadName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{selectedConversation.leadName}</p>
                    <p className="text-xs text-text-muted">{selectedConversation.leadCompany}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-surface-700 transition-colors">
                    <Phone className="w-4 h-4 text-text-secondary" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-surface-700 transition-colors">
                    <Video className="w-4 h-4 text-text-secondary" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-surface-700 transition-colors">
                    <MoreVertical className="w-4 h-4 text-text-secondary" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => {
                  const isOutgoing = msg.from !== selectedConversation.leadName;
                  return (
                    <div key={msg.id} className={clsx('flex', isOutgoing ? 'justify-end' : 'justify-start')}>
                      <div className={clsx(
                        'max-w-[70%] rounded-2xl px-4 py-3',
                        isOutgoing 
                          ? 'bg-primary text-white rounded-br-md' 
                          : 'bg-surface-700 text-text-primary rounded-bl-md'
                      )}>
                        <p className="text-sm">{msg.content}</p>
                        <div className={clsx(
                          'flex items-center gap-2 mt-2 text-xs',
                          isOutgoing ? 'text-white/70' : 'text-text-muted'
                        )}>
                          <Mail className="w-3 h-3" />
                          <span>{formatFullDate(msg.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border bg-surface-800/50">
                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <textarea
                      placeholder="Type your message..."
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      rows={2}
                      className="w-full px-4 py-3 bg-surface-700 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="md">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <Button variant="primary" size="md">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-text-muted">
              <div className="text-center">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Lead Summary */}
        <div className="w-80 border-l border-border bg-surface-800/50 p-6 overflow-y-auto hidden xl:block">
          {currentLead && (
            <>
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
                  {currentLead.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="font-semibold text-text-primary">{currentLead.name}</h3>
                <p className="text-sm text-text-muted">{currentLead.designation}</p>
                <p className="text-sm text-text-muted">{currentLead.company}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-2">Contact</p>
                  <div className="space-y-2">
                    <p className="text-sm text-text-secondary flex items-center gap-2">
                      <Mail className="w-4 h-4 text-text-muted" />
                      {currentLead.email}
                    </p>
                    <p className="text-sm text-text-secondary flex items-center gap-2">
                      <Phone className="w-4 h-4 text-text-muted" />
                      {currentLead.phone}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-2">Lead Info</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Stage</span>
                      <Badge variant="primary" size="sm">{currentLead.stage.replace('_', ' ')}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Value</span>
                      <span className="text-sm font-medium text-text-primary">₹{currentLead.value.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Source</span>
                      <span className="text-sm text-text-secondary capitalize">{currentLead.source}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {currentLead.tags.map(tag => (
                      <Badge key={tag} variant="neutral" size="sm">{tag}</Badge>
                    ))}
                  </div>
                </div>

                <Button variant="secondary" size="md" className="w-full mt-4">
                  View Full Profile
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
