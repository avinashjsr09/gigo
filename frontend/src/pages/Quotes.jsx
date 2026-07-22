import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { FileText, CheckCircle2, XCircle, Clock, MessageSquare, DollarSign, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Quotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const data = await api.getQuotes();
      setQuotes(data.quotes || []);
    } catch (err) {
      console.error('Failed to fetch quotes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (quoteId, status) => {
    try {
      await api.updateQuoteStatus(quoteId, status);
      fetchQuotes();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Accepted</span>;
      case 'DECLINED':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1"><XCircle className="w-3.5 h-3.5" /> Declined</span>;
      case 'NEGOTIATING':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Negotiating</span>;
      default:
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Pending</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#090b0e] text-slate-100 p-4 lg:p-8 space-y-8">
      <div className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Zero Platform Commission Deals
          </div>
          <h1 className="text-2xl lg:text-4xl font-extrabold text-white font-outfit">Project Quotes & Proposals</h1>
          <p className="text-xs lg:text-sm text-slate-400">Track and manage direct project quote submissions without platform fee deductions</p>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin mx-auto"></div>
        </div>
      ) : quotes.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center border border-slate-800 space-y-3">
          <FileText className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Project Quotes Yet</h3>
          <p className="text-xs text-slate-400">Browse the Reel Feed or Creator directory to send project quote proposals!</p>
          <Link to="/" className="inline-block mt-4 px-4 py-2 gradient-btn text-white text-xs font-semibold rounded-xl">
            Browse Reels Feed
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <div key={q.id} className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={q.creator_avatar || q.client_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                    alt="User"
                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/40"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white font-outfit">{q.project_title}</h3>
                    <p className="text-xs text-slate-400">
                      With <span className="text-cyan-400 font-semibold">{q.creator_name || q.client_name}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {getStatusBadge(q.status)}
                  <Link
                    to="/messages"
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 border border-slate-700"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                    Open Chat
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-950/80 text-xs border border-slate-800/80">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Budget Range</span>
                  <span className="font-bold text-emerald-400">{q.budget_range}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Target Timeline</span>
                  <span className="font-semibold text-slate-200">{q.timeline}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Category</span>
                  <span className="font-semibold text-cyan-300 uppercase">{q.service_category || 'Creative'}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/40 p-3 rounded-xl border border-slate-800/50">
                {q.scope_description}
              </p>

              {q.status === 'PENDING' && (
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => handleStatusUpdate(q.id, 'DECLINED')}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20"
                  >
                    Decline
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(q.id, 'ACCEPTED')}
                    className="px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/30"
                  >
                    Accept Quote & Start Direct Project
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
