import React, { useState, useEffect, useRef } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, Send, User, CheckCheck, Sparkles, FileText, Clock, ShieldCheck } from 'lucide-react';

export default function Messages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (activeConv) {
      fetchMessages(activeConv.conversation_id);
    }
  }, [activeConv]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const data = await api.getConversations();
      const list = data.conversations || [];
      setConversations(list);
      if (list.length > 0) {
        setActiveConv(list[0]);
      }
    } catch (err) {
      console.error('Failed to load conversations:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (convId) => {
    try {
      const data = await api.getMessages(convId);
      setMessages(data.messages || []);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConv) return;

    try {
      const content = newMessage.trim();
      setNewMessage('');

      const data = await api.sendMessage(activeConv.conversation_id, content);
      setMessages(prev => [...prev, data.message]);

      setConversations(prev => prev.map(c => {
        if (c.conversation_id === activeConv.conversation_id) {
          return { ...c, last_message: content, updated_at: new Date().toISOString() };
        }
        return c;
      }));
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05070a] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-4.5rem)] bg-[#05070a] text-slate-100 flex p-4 lg:p-6 gap-4 max-w-7xl mx-auto">
      {/* Conversations Left Sidebar */}
      <div className="w-full md:w-80 lg:w-96 glass-card rounded-3xl border border-white/10 flex flex-col overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/40">
          <h2 className="font-bold text-sm text-white font-outfit flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" /> Direct Messages
          </h2>
          <span className="text-[10px] font-mono-tag font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
            0% COMMISSION
          </span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-white/5">
          {conversations.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No active conversations yet. Visit Explore or Reels to initiate contact with creative talent!
            </div>
          ) : (
            conversations.map((c) => {
              const isSelected = activeConv?.conversation_id === c.conversation_id;
              const otherName = c.creator_name || c.client_name || 'Creative Partner';
              const otherAvatar = c.creator_avatar || c.client_avatar;

              return (
                <button
                  key={c.conversation_id}
                  onClick={() => setActiveConv(c)}
                  className={`w-full p-4 text-left flex items-start gap-3 transition-colors ${
                    isSelected ? 'bg-indigo-600/15 border-l-4 border-indigo-500' : 'hover:bg-slate-900/60'
                  }`}
                >
                  <img
                    src={otherAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                    alt={otherName}
                    className="w-10 h-10 rounded-2xl object-cover border border-slate-700 shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate font-outfit">{otherName}</span>
                      <span className="text-[9px] font-mono-tag text-emerald-400">● Live</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5 font-normal">{c.last_message}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Active Conversation Chat Window */}
      <div className="hidden md:flex flex-1 glass-card rounded-3xl border border-white/10 flex-col overflow-hidden shadow-2xl">
        {activeConv ? (
          <>
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <img
                  src={activeConv.creator_avatar || activeConv.client_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                  alt="Avatar"
                  className="w-10 h-10 rounded-2xl object-cover border border-indigo-500/40 shadow-md"
                />
                <div>
                  <h3 className="text-sm font-bold text-white font-outfit">{activeConv.creator_name || activeConv.client_name || 'Creative Freelancer'}</h3>
                  <span className="text-[10px] text-emerald-400 font-mono-tag">● Encrypted Direct Channel Active</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono-tag text-slate-400 bg-slate-900 px-3 py-1 rounded-xl border border-white/5">
                  Direct Outreach
                </span>
              </div>
            </div>

            {/* Messages Thread Container */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((m) => {
                const isMe = m.sender_id === user?.id || m.sender_name === 'You';
                return (
                  <div
                    key={m.id}
                    className={`flex items-start gap-3 ${isMe ? 'flex-row-reverse' : ''}`}
                  >
                    <img
                      src={m.sender_avatar || (isMe ? user?.avatar : activeConv.creator_avatar) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                      alt="User"
                      className="w-8 h-8 rounded-xl object-cover shadow-sm mt-0.5"
                    />
                    <div className={`max-w-md p-4 rounded-2xl text-xs leading-relaxed shadow-lg ${
                      isMe
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-none border border-indigo-500/40 shadow-indigo-600/20'
                        : 'bg-slate-900 text-slate-200 border border-white/10 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-wrap font-normal">{m.content}</p>
                      <span className={`text-[9px] font-mono-tag mt-1.5 block ${isMe ? 'text-indigo-200 text-right' : 'text-slate-500'}`}>
                        {new Date(m.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-white/10 flex items-center gap-2">
              <input
                type="text"
                placeholder="Write your direct project inquiry, timeline, or scope terms..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500 font-normal"
              />
              <button
                type="submit"
                className="p-3 gradient-btn text-white rounded-2xl shadow-lg shadow-indigo-600/30 hover:scale-105 transition-transform"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-2">
            <MessageSquare className="w-12 h-12 text-slate-700" />
            <p className="text-sm font-outfit">Select a conversation thread to manage direct project terms</p>
          </div>
        )}
      </div>
    </div>
  );
}
