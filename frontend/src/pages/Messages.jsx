import React, { useState, useEffect, useRef } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, Send, User, CheckCheck, Sparkles, FileText, Clock } from 'lucide-react';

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
      <div className="min-h-screen bg-[#090b0e] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-4rem)] bg-[#090b0e] text-slate-100 flex p-4 lg:p-6 gap-4">
      {/* Conversations Left Sidebar */}
      <div className="w-full md:w-80 lg:w-96 glass-card rounded-2xl border border-slate-800 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="font-bold text-base text-white font-outfit flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" /> Direct Messages
          </h2>
          <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            0% Commission Chat
          </span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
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
                  className={`w-full p-3.5 text-left flex items-start gap-3 transition-colors ${
                    isSelected ? 'bg-indigo-600/20 border-l-4 border-indigo-500' : 'hover:bg-slate-900/60'
                  }`}
                >
                  <img
                    src={otherAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                    alt={otherName}
                    className="w-10 h-10 rounded-full object-cover border border-slate-700"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate">{otherName}</span>
                      <span className="text-[10px] text-slate-500">Active</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">{c.last_message}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Active Conversation Chat Window */}
      <div className="hidden md:flex flex-1 glass-card rounded-2xl border border-slate-800 flex-col overflow-hidden">
        {activeConv ? (
          <>
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
              <div className="flex items-center gap-3">
                <img
                  src={activeConv.creator_avatar || activeConv.client_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                  alt="Avatar"
                  className="w-10 h-10 rounded-full object-cover border border-indigo-500/40"
                />
                <div>
                  <h3 className="text-sm font-bold text-white">{activeConv.creator_name || activeConv.client_name || 'Creative Freelancer'}</h3>
                  <span className="text-[10px] text-emerald-400 font-medium">● Online - Direct Outreach active</span>
                </div>
              </div>
            </div>

            {/* Messages Thread Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m) => {
                const isMe = m.sender_id === user?.id || m.sender_name === 'You';
                return (
                  <div
                    key={m.id}
                    className={`flex items-start gap-2.5 ${isMe ? 'flex-row-reverse' : ''}`}
                  >
                    <img
                      src={m.sender_avatar || (isMe ? user?.avatar : activeConv.creator_avatar) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                      alt="User"
                      className="w-7 h-7 rounded-full object-cover mt-1"
                    />
                    <div className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                      isMe
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-none shadow-md shadow-indigo-600/20'
                        : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-wrap">{m.content}</p>
                      <span className={`text-[9px] mt-1 block ${isMe ? 'text-indigo-200 text-right' : 'text-slate-500'}`}>
                        {new Date(m.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Type your direct terms, scope, or project inquiry..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="p-2.5 gradient-btn text-white rounded-xl shadow-lg shadow-indigo-600/30 hover:scale-105 transition-transform"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-2">
            <MessageSquare className="w-12 h-12 text-slate-700" />
            <p className="text-sm">Select a conversation to start direct messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}
