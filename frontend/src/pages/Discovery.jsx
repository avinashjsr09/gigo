import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { Search, Filter, Sparkles, CheckCircle2, Star, MapPin, DollarSign, Wrench, ShieldCheck, Zap, ArrowRight, Command } from 'lucide-react';

export default function Discovery() {
  const [creators, setCreators] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTool, setSelectedTool] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [maxRate, setMaxRate] = useState(150);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', label: 'All Creative Verticals' },
    { id: 'video_editing', label: 'Short-Form Video Editors' },
    { id: 'motion_3d', label: 'Motion & 3D Artists' },
    { id: 'ui_ux', label: 'UI/UX & Web Designers' },
    { id: 'ugc', label: 'UGC Content Creators' }
  ];

  const popularTools = [
    'After Effects', 'Premiere Pro', 'Cinema4D', 'Blender', 'Figma', 'Framer', 'Spline 3D', 'Unreal Engine 5', 'CapCut Pro', 'DaVinci Resolve'
  ];

  useEffect(() => {
    fetchCreators();
  }, [selectedCategory, selectedTool, verifiedOnly, maxRate]);

  const fetchCreators = async () => {
    try {
      setLoading(true);
      const data = await api.getCreators({
        category: selectedCategory,
        tool: selectedTool,
        search,
        maxRate,
        verifiedOnly: verifiedOnly ? 'true' : 'false'
      });
      setCreators(data.creators || []);
    } catch (err) {
      console.error('Failed to fetch creators:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCreators();
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 p-4 lg:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Hero Banner */}
      <div className="relative glass-card rounded-3xl p-6 lg:p-10 border border-white/10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-ambient"></div>
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-xs font-mono-tag font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            SMART DISCOVERY ENGINE
          </div>
          <h1 className="text-3xl lg:text-5xl font-black tracking-tight font-outfit text-white leading-tight">
            Discover & Hire Verified <span className="gradient-text">Visual Creative Talent</span>
          </h1>
          <p className="text-slate-300 text-xs lg:text-sm leading-relaxed max-w-2xl">
            Evaluate style and software proficiency directly from verified video reels. Direct outreach with 0% platform transaction fees.
          </p>

          {/* Search Input Bar */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5 pt-2">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
              <input
                type="text"
                placeholder="Search creator name, software (e.g. Cinema4D, Framer), or specialty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-12 py-3 rounded-2xl bg-slate-900/90 border border-white/10 text-white text-xs lg:text-sm focus:outline-none focus:border-indigo-500 shadow-inner"
              />
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-[10px] font-mono-tag text-slate-500 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
                <Command className="w-3 h-3" /> K
              </div>
            </div>
            <button
              type="submit"
              className="px-6 py-3 gradient-btn text-white text-xs lg:text-sm font-bold rounded-2xl flex items-center gap-2 shadow-lg shadow-indigo-600/30"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="space-y-4">
        {/* Vertical Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/80 text-slate-300 border-white/5 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Software Tool Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs text-slate-400 font-mono-tag font-semibold flex items-center gap-1 pl-1">
            <Wrench className="w-3.5 h-3.5 text-cyan-400" /> SOFTWARE:
          </span>
          <button
            onClick={() => setSelectedTool('')}
            className={`px-3 py-1 text-xs rounded-lg font-mono-tag transition-colors border ${
              selectedTool === '' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-slate-900/80 text-slate-400 border-white/5 hover:text-slate-200'
            }`}
          >
            All Software
          </button>
          {popularTools.map((t, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedTool(selectedTool === t ? '' : t)}
              className={`px-3 py-1 text-xs font-mono-tag rounded-lg transition-colors border ${
                selectedTool === t ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-slate-900/80 text-slate-400 border-white/5 hover:text-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Sub-Filters: Verified Checkbox & Hourly Rate Slider */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl glass-panel border border-white/10 text-xs">
          <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-200">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0"
            />
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            Show Only Verified GIGO Pro Creators
          </label>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-mono-tag">Max Hourly Rate: <span className="text-cyan-400 font-bold">${maxRate}/hr</span></span>
            <input
              type="range"
              min="30"
              max="200"
              step="5"
              value={maxRate}
              onChange={(e) => setMaxRate(Number(e.target.value))}
              className="w-36 accent-indigo-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Creators Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 rounded-3xl bg-slate-900/40 animate-pulse border border-white/5"></div>
          ))}
        </div>
      ) : creators.length === 0 ? (
        <div className="py-16 text-center space-y-3 glass-card rounded-3xl border border-white/10">
          <Search className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white font-outfit">No Creators Found</h3>
          <p className="text-xs text-slate-400">Try adjusting your software tool filters or rate threshold.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {creators.map((c) => (
            <div key={c.id} className="glass-card rounded-3xl p-6 border border-white/10 hover:border-indigo-500/40 transition-all space-y-5 flex flex-col justify-between group">
              <div>
                {/* Creator Header */}
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <img
                      src={c.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                      alt={c.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-indigo-500/40 group-hover:scale-105 transition-transform duration-300 shadow-lg"
                    />
                    {c.is_verified === 1 && (
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center font-bold text-xs shadow" title="Verified Creator">
                        ✓
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link to={`/profile/${c.id}`} className="text-base font-extrabold text-white hover:text-cyan-400 transition-colors truncate block font-outfit">
                      {c.name}
                    </Link>
                    <p className="text-xs text-slate-300 truncate font-medium">{c.tagline || 'Visual Creative Specialist'}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-indigo-400" /> {c.location || 'Remote'}</span>
                      <span className="text-emerald-400 font-semibold">⚡ {c.response_rate || '98%'} reply</span>
                    </div>
                  </div>
                </div>

                {/* Software Tool Chips */}
                {c.software_skills && c.software_skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {c.software_skills.map((skill, i) => (
                      <span key={i} className="px-2.5 py-0.5 text-[10px] font-mono-tag font-semibold rounded-md bg-slate-900/90 text-indigo-300 border border-indigo-500/20">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono-tag text-slate-400 uppercase tracking-wider block">Starting Rate</span>
                  <span className="text-sm font-black text-white font-mono-tag">${c.rate_hourly || 75}/hr</span>
                </div>

                <Link
                  to={`/profile/${c.id}`}
                  className="px-4 py-2 rounded-xl gradient-btn text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-600/30 group/btn"
                >
                  <span>View Portfolio</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
