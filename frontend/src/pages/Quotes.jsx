import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { FileText, CheckCircle2, XCircle, Clock, MessageSquare, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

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
        return <Badge variant="emerald"><CheckCircle2 className="w-3 h-3 mr-1" /> Accepted</Badge>;
      case 'DECLINED':
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" /> Declined</Badge>;
      case 'NEGOTIATING':
        return <Badge variant="amber"><Clock className="w-3 h-3 mr-1" /> Negotiating</Badge>;
      default:
        return <Badge variant="cyan"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 p-4 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <Card className="p-6 lg:p-8 border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <Badge variant="emerald"><Sparkles className="w-3 h-3 text-cyan-400 mr-1" /> Zero Platform Commission</Badge>
          </div>
          <CardTitle className="text-2xl lg:text-4xl">Project Quotes & Direct Proposals</CardTitle>
          <CardDescription className="text-xs lg:text-sm mt-1">
            Track and manage direct project quote submissions without platform fee deductions
          </CardDescription>
        </div>
      </Card>

      {loading ? (
        <div className="py-16 text-center">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin mx-auto"></div>
        </div>
      ) : quotes.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <FileText className="w-12 h-12 text-slate-600 mx-auto" />
          <CardTitle className="text-lg">No Project Quotes Yet</CardTitle>
          <CardDescription>Browse the Reel Feed or Creator directory to send project quote proposals!</CardDescription>
          <div className="pt-2">
            <Link to="/">
              <Button variant="gradient">Browse Reels Feed</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <Card key={q.id} className="p-6 space-y-4 hover:border-indigo-500/40 transition-all">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={q.creator_avatar || q.client_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                    alt="User"
                    className="w-12 h-12 rounded-2xl object-cover border border-indigo-500/40 shadow-md"
                  />
                  <div>
                    <h3 className="text-base font-extrabold text-white font-outfit">{q.project_title}</h3>
                    <p className="text-xs text-slate-400 font-normal">
                      With <span className="text-cyan-400 font-bold">{q.creator_name || q.client_name}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {getStatusBadge(q.status)}
                  <Link to="/messages">
                    <Button variant="secondary" size="sm">
                      <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                      Open Chat
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-950/80 text-xs border border-white/5 font-mono-tag">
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

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/40 p-3.5 rounded-2xl border border-white/5">
                {q.scope_description}
              </p>

              {q.status === 'PENDING' && (
                <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                  <Button variant="destructive" size="sm" onClick={() => handleStatusUpdate(q.id, 'DECLINED')}>
                    Decline
                  </Button>
                  <Button variant="gradient" size="sm" onClick={() => handleStatusUpdate(q.id, 'ACCEPTED')}>
                    Accept Quote & Start Project
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
