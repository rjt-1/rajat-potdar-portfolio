'use client';

import React, { useState, useEffect } from 'react';
import { getContactMessages, markMessageReadAction, deleteMessageAction } from '@/actions/messages';
import { ContactMessageData } from '@/types';
import { Mail, Trash2, CheckCircle2, Reply, Clock, Inbox, Sparkles, User } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { useToast } from '@/components/ui/Toast';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessageData[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageData | null>(null);
  const { showToast } = useToast();

  const fetchMessages = async () => {
    const data = await getContactMessages(activeTab === 'unread' ? 'unread' : 'all');
    setMessages(data as any);
  };

  useEffect(() => {
    fetchMessages();
  }, [activeTab]);

  const handleToggleRead = async (msg: ContactMessageData) => {
    const newStatus = !msg.read;
    const res = await markMessageReadAction(msg.id, newStatus);
    if (res.success) {
      showToast(newStatus ? 'Marked as read' : 'Marked as unread', 'info');
      fetchMessages();
      if (selectedMessage?.id === msg.id) {
        setSelectedMessage({ ...selectedMessage, read: newStatus });
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    const res = await deleteMessageAction(id);
    if (res.success) {
      showToast('Message deleted', 'success');
      setSelectedMessage(null);
      fetchMessages();
    } else {
      showToast(res.error || 'Failed to delete', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-rose-400" />
            <span>Contact Messages &amp; Inquiries</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time contact submissions from recruiters, mentors, and collaborators.
          </p>
        </div>

        {/* Tab Filter */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              activeTab === 'all'
                ? 'bg-slate-800 text-white border border-slate-700'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Messages
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              activeTab === 'unread'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Unread Only
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List Column */}
        <div className="lg:col-span-5 space-y-3">
          {messages.length === 0 ? (
            <div className="glass-panel p-8 rounded-3xl border border-slate-800 text-center">
              <Inbox className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No messages in this view.</p>
            </div>
          ) : (
            messages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;
              return (
                <div
                  key={msg.id}
                  onClick={() => {
                    setSelectedMessage(msg);
                    if (!msg.read) handleToggleRead(msg);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-emerald-500/50 shadow-glow'
                      : !msg.read
                      ? 'bg-slate-900/90 border-rose-500/40 hover:border-rose-400/60'
                      : 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      {!msg.read && (
                        <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                      )}
                      <span className="font-bold text-xs text-white">{msg.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {formatDate(msg.createdAt)}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-emerald-400 truncate mb-1">
                    {msg.subject}
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2">{msg.message}</p>
                </div>
              );
            })
          )}
        </div>

        {/* Message Viewer Column */}
        <div className="lg:col-span-7">
          {selectedMessage ? (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-800 pb-5">
                <div>
                  <h2 className="font-heading text-lg font-bold text-white mb-1">
                    {selectedMessage.subject}
                  </h2>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-slate-200">{selectedMessage.name}</span>
                    <span>&lt;{selectedMessage.email}&gt;</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleRead(selectedMessage)}
                    className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-emerald-400"
                    title={selectedMessage.read ? 'Mark as Unread' : 'Mark as Read'}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-rose-400"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line min-h-[160px]">
                {selectedMessage.message}
              </div>

              {/* Reply Button */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">
                  Received on {formatDate(selectedMessage.createdAt)}
                </span>

                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(
                    selectedMessage.subject
                  )}`}
                  className="px-5 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2 transition-colors"
                >
                  <Reply className="w-4 h-4" />
                  <span>Reply via Email</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-12 rounded-3xl border border-slate-800 text-center flex flex-col items-center justify-center min-h-[300px]">
              <Mail className="w-10 h-10 text-slate-600 mb-3" />
              <p className="text-sm font-semibold text-slate-400">
                Select an inquiry from the inbox list to read details and reply.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
