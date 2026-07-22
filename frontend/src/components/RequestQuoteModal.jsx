import React, { useState } from 'react';
import { X, Send, DollarSign, Calendar, FileText, Sparkles, CheckCircle2 } from 'lucide-react';
import { api } from '../api/client';

export default function RequestQuoteModal({ creator, reel, onClose, onSuccess }) {
  const [projectTitle, setProjectTitle] = useState(reel ? `Quote for: ${reel.title}` : '');
  const [category, setCategory] = useState(reel?.category || 'video_editing');
  const [budgetRange, setBudgetRange] = useState('$1,000 - $2,500');
  const [timeline, setTimeline] = useState('2 Weeks');
  const [scopeDescription, setScopeDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const budgetOptions = [
    '< $500 (Small Fix)',
    '$500 - $1,000 (Standard Reel)',
    '$1,000 - $2,500 (Batch / Campaign)',
    '$2,500 - $5,000 (Complex 3D / Brand Web)',
    '$5,000+ (Full Project Scope)'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!projectTitle || !scopeDescription) {
      setError('Please provide a project title and scope description.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await api.submitQuote({
        creator_id: creator.id || creator.creator_id,
        reel_id: reel?.id || null,
        project_title: projectTitle,
        service_category: category,
        budget_range: budgetRange,
        timeline,
        scope_description: scopeDescription
      });

      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit quote request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-card rounded-2xl p-6 border border-slate-700/80 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white font-outfit">Quote Request Sent!</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Your proposal was delivered directly to <span className="text-cyan-400 font-semibold">{creator?.name || creator?.creator_name}</span> with 0% platform commission. They will reply in messages shortly!
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <img
                src={creator?.avatar || creator?.creator_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                alt={creator?.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/50"
              />
              <div>
                <h3 className="text-lg font-bold text-white font-outfit flex items-center gap-1.5">
                  Request Quote from {creator?.name || creator?.creator_name} <Sparkles className="w-4 h-4 text-cyan-400" />
                </h3>
                <p className="text-xs text-slate-400 flex items-center gap-2">
                  <span>Zero Commission Direct Negotiation</span>
                  <span className="text-emerald-400 font-medium">⚡ ~1hr Response Rate</span>
                </p>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 3D Product Teaser Animation (30s)"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Estimated Budget Range</label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    {budgetOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Target Timeline</label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Urgent (3 Days)">Urgent (3 Days)</option>
                    <option value="1 Week">1 Week</option>
                    <option value="2 Weeks">2 Weeks</option>
                    <option value="1 Month">1 Month</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Project Scope & Deliverables *</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Describe project details, reference videos, deliverables required, target platform..."
                  value={scopeDescription}
                  onChange={(e) => setScopeDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <span className="text-[11px] text-slate-400">Direct Message thread will open automatically</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 gradient-btn text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-lg shadow-indigo-600/30"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {loading ? 'Sending...' : 'Send Direct Quote'}
                  </button>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
