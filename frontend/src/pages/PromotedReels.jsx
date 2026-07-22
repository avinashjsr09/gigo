import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { Flame, Video, TrendingUp, Sparkles, PlusCircle } from 'lucide-react';

export default function PromotedReels() {
  const [campaigns, setCampaigns] = useState([]);
  const [reels, setReels] = useState([]);
  const [selectedReel, setSelectedReel] = useState('');
  const [category, setCategory] = useState('motion_3d');
  const [dailyBudget, setDailyBudget] = useState(10);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [reelsData, campData] = await Promise.all([
        api.getReels({ limit: 10 }),
        api.getMonetizationPlans()
      ]);
      setReels(reelsData.reels || []);
      if (reelsData.reels?.length > 0) {
        setSelectedReel(reelsData.reels[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLaunchCampaign = async (e) => {
    e.preventDefault();
    try {
      await api.launchPromotedCampaign(selectedReel, category, dailyBudget);
      alert('Promoted Reel Campaign launched! Your reel will now feature at the top of category feeds.');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#090b0e] text-slate-100 p-4 lg:p-8 space-y-8">
      <div className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-800 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold mb-2">
            <Flame className="w-3.5 h-3.5 text-amber-400" /> Self-Serve In-Feed Ads
          </div>
          <h1 className="text-2xl lg:text-4xl font-extrabold text-white font-outfit">Promoted Reels Engine</h1>
          <p className="text-xs lg:text-sm text-slate-400">Boost your short video clips to the top of target skill feeds</p>
        </div>
      </div>

      <div className="max-w-xl glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white font-outfit flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-indigo-400" /> Launch New Boost Campaign
        </h3>

        <form onSubmit={handleLaunchCampaign} className="space-y-4">
          <div>
            <label className="block text-xs text-slate-300 font-medium mb-1">Select Reel to Promote *</label>
            <select
              value={selectedReel}
              onChange={(e) => setSelectedReel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
            >
              {reels.map((r) => (
                <option key={r.id} value={r.id}>{r.title}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-300 font-medium mb-1">Target Feed Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="motion_3d">Motion Graphics & 3D</option>
                <option value="video_editing">Short-Form Video Editing</option>
                <option value="ui_ux">UI/UX & Web Design</option>
                <option value="ugc">UGC Ad Content</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-300 font-medium mb-1">Daily Ad Budget ($)</label>
              <input
                type="number"
                min="5"
                max="500"
                value={dailyBudget}
                onChange={(e) => setDailyBudget(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl gradient-btn text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
          >
            <Flame className="w-4 h-4 text-amber-400" /> Launch Promoted Reel Campaign
          </button>
        </form>
      </div>
    </div>
  );
}
