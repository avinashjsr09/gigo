import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../api/client';
import { ShieldCheck, MapPin, DollarSign, MessageSquare, FileText, Play, Eye, Heart, ExternalLink, Sparkles, Star, Wrench } from 'lucide-react';
import RequestQuoteModal from '../components/RequestQuoteModal';

export default function CreatorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('reels');
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [activeReelModal, setActiveReelModal] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await api.getCreatorProfile(id);
      setCreator(data.creator);
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStartChat = async () => {
    try {
      await api.startConversation(creator.id, `Hi ${creator.name}, I reviewed your GIGO profile and would love to connect!`);
      navigate('/messages');
    } catch (err) {
      navigate('/messages');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090b0e] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
      </div>
    );
  }

  if (!creator) {
    return (
      <div className="min-h-screen bg-[#090b0e] p-8 text-center text-white">
        <h2>Creator profile not found.</h2>
        <Link to="/" className="text-indigo-400 underline mt-4 inline-block">Return to Feed</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090b0e] text-slate-100 p-4 lg:p-8 space-y-8">
      {/* Profile Banner & Hero Header */}
      <div className="glass-card rounded-3xl p-6 lg:p-10 border border-slate-800 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <img
                src={creator.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                alt={creator.name}
                className="w-24 h-24 lg:w-28 lg:h-28 rounded-3xl object-cover border-4 border-indigo-500/40 shadow-xl"
              />
              {creator.is_verified === 1 && (
                <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center font-bold text-sm shadow-lg" title="Verified GIGO Pro Creator">
                  ✓
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl lg:text-4xl font-extrabold text-white font-outfit">{creator.name}</h1>
                {creator.gigo_pro_active === 1 && (
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-pink-400" /> GIGO Pro Creator
                  </span>
                )}
              </div>

              <p className="text-indigo-300 font-semibold text-sm lg:text-base">{creator.tagline || 'Visual Creative Specialist'}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-400" /> {creator.location || 'Remote'}</span>
                <span className="text-emerald-400 font-semibold">⚡ {creator.response_rate || '99%'} Response Rate</span>
                <span>👀 {creator.total_views || 45000} Total Views</span>
              </div>
            </div>
          </div>

          {/* Action Callouts & Rates */}
          <div className="w-full md:w-auto glass-panel p-4 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-6 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Hourly Rate</span>
                <span className="text-lg font-extrabold text-white">${creator.rate_hourly || 85}/hr</span>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <span className="text-slate-400 block text-[10px] uppercase">Project Starting</span>
                <span className="text-lg font-extrabold text-cyan-400">${creator.rate_project || 1200}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleStartChat}
                className="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-slate-700"
              >
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                Contact
              </button>
              <button
                onClick={() => setShowQuoteModal(true)}
                className="flex-1 py-2.5 px-4 rounded-xl gradient-btn text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30"
              >
                <FileText className="w-4 h-4 text-cyan-300" />
                Request Quote
              </button>
            </div>
          </div>
        </div>

        {/* Bio & Software Skills Bar */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">About Creator</h4>
            <p className="text-xs lg:text-sm text-slate-300 leading-relaxed">{creator.bio}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Wrench className="w-3.5 h-3.5 text-cyan-400" /> Software & Skill Matrix
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {creator.software_skills && creator.software_skills.map((skill, i) => (
                <span key={i} className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-950/80 text-indigo-300 border border-indigo-500/30">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-4 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('reels')}
          className={`text-sm font-bold pb-2 border-b-2 transition-all ${
            activeTab === 'reels' ? 'text-indigo-400 border-indigo-500' : 'text-slate-400 border-transparent hover:text-slate-200'
          }`}
        >
          Proof-of-Work Video Reels ({creator.reels?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`text-sm font-bold pb-2 border-b-2 transition-all ${
            activeTab === 'reviews' ? 'text-indigo-400 border-indigo-500' : 'text-slate-400 border-transparent hover:text-slate-200'
          }`}
        >
          Client Reviews & Endorsements
        </button>
      </div>

      {/* Reels Grid Showcase */}
      {activeTab === 'reels' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {creator.reels && creator.reels.length > 0 ? (
            creator.reels.map((reel) => (
              <div key={reel.id} className="glass-card rounded-2xl overflow-hidden border border-slate-800 group hover:border-indigo-500/50 transition-all flex flex-col justify-between">
                <div className="relative aspect-[9/12] bg-black overflow-hidden">
                  <img
                    src={reel.thumbnail_url}
                    alt={reel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-between p-4">
                    <span className="self-start px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-slate-900/90 text-cyan-400 border border-cyan-500/30 uppercase">
                      {reel.category}
                    </span>

                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white leading-snug">{reel.title}</h4>
                      <div className="flex items-center gap-3 text-[11px] text-slate-300">
                        <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-cyan-400" /> {reel.views_count}</span>
                        <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-rose-400" /> {reel.likes_count}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-950/80 flex items-center justify-between border-t border-slate-800">
                  <div className="flex flex-wrap gap-1">
                    {reel.software_tools && reel.software_tools.slice(0, 2).map((tool, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-indigo-300 border border-slate-800">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setActiveReelModal(reel);
                      setShowQuoteModal(true);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white border border-indigo-500/30 transition-colors"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-slate-400 text-xs py-8">No public reels posted yet.</p>
          )}
        </div>
      )}

      {/* Reviews Tab */}
      {activeTab === 'reviews' && (
        <div className="space-y-4 max-w-2xl">
          <div className="glass-card rounded-2xl p-4 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">Apex Media Agency</span>
                <span className="text-amber-400 text-xs font-bold flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400" /> 5.0</span>
              </div>
              <span className="text-[10px] text-slate-500">2 weeks ago</span>
            </div>
            <p className="text-xs text-slate-300">
              "{creator.name} delivered incredible 3D motion hooks for our product launch. Fast communication, zero friction, and exceptional renders!"
            </p>
          </div>
        </div>
      )}

      {showQuoteModal && (
        <RequestQuoteModal
          creator={creator}
          reel={activeReelModal}
          onClose={() => {
            setShowQuoteModal(false);
            setActiveReelModal(null);
          }}
        />
      )}
    </div>
  );
}
