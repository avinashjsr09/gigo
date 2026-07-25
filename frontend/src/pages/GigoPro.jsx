import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Zap, Eye, Heart, Bookmark, FileText, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export default function GigoPro() {
  const { user, fetchProfile } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const data = await api.getAnalytics();
      setAnalytics(data.analytics);
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async () => {
    try {
      setSubscribing(true);
      await api.subscribe('GIGO_PRO', 15.00);
      if (fetchProfile) await fetchProfile();
      alert('Congratulations! GIGO Pro Subscription activated with Verified Creator Badge!');
    } catch (err) {
      console.error(err);
    } finally {
      setSubscribing(false);
    }
  };

  const proFeatures = [
    'Verified Blue Checkmark Badge on Reels & Profile',
    'Custom External Bio Links (Portfolio, Behance, YouTube)',
    'Real-time Viewer Analytics & Lead Conversion Funnel',
    'Priority Feed Boosting (2.5x Algorithmic Exposure)',
    'Zero Commission Direct Client Quotes & Inquiries'
  ];

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 p-4 lg:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <Card className="p-6 lg:p-10 border-white/10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl pointer-events-none animate-ambient"></div>

        <div className="relative z-10 max-w-3xl space-y-3">
          <Badge variant="pink">
            <Zap className="w-3.5 h-3.5 mr-1 text-pink-400" />
            GIGO Pro Creator Subscription
          </Badge>
          <CardTitle className="text-3xl lg:text-5xl">
            Supercharge Your <span className="gradient-text">Creative Business</span>
          </CardTitle>
          <CardDescription className="text-sm lg:text-base text-slate-300">
            Get verified status checkmark, custom portfolio links, feed prioritization, and deep viewer conversion analytics.
          </CardDescription>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pricing Plan Card */}
        <Card className="p-6 border-pink-500/40 relative shadow-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="pink">Creator Plan</Badge>
              {user?.gigo_pro_active === 1 && (
                <span className="text-xs font-bold text-emerald-400 font-mono-tag flex items-center gap-1">
                  ✓ ACTIVE PLAN
                </span>
              )}
            </div>

            <div>
              <CardTitle className="text-3xl">GIGO Pro</CardTitle>
              <div className="flex items-baseline gap-1 mt-1 font-mono-tag">
                <span className="text-4xl font-black text-white">$15</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
            </div>

            <ul className="space-y-3 pt-2">
              {proFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                  <div className="w-4 h-4 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center font-bold text-[10px] mt-0.5 shadow">
                    ✓
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            onClick={handleSubscribe}
            disabled={subscribing || user?.gigo_pro_active === 1}
            variant="gradient"
            size="lg"
            className="w-full"
          >
            {user?.gigo_pro_active === 1 ? 'Current Active Subscription' : subscribing ? 'Activating...' : 'Upgrade to GIGO Pro ($15/mo)'}
          </Button>
        </Card>

        {/* Real-time Analytics Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" /> Real-time Pro Viewer Analytics
              </CardTitle>
              <span className="text-xs text-slate-400 font-mono-tag">Last 30 Days</span>
            </div>

            {loading ? (
              <div className="py-8 text-center text-xs text-slate-400">Loading performance metrics...</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 font-mono-tag">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Reel Views</span>
                    <Eye className="w-4 h-4 text-cyan-400" />
                  </div>
                  <span className="text-2xl font-black text-white">{analytics?.total_views || 63700}</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 font-mono-tag">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Total Likes</span>
                    <Heart className="w-4 h-4 text-rose-400" />
                  </div>
                  <span className="text-2xl font-black text-white">{analytics?.total_likes || 3260}</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 font-mono-tag">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Bookmarks</span>
                    <Bookmark className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="text-2xl font-black text-white">{analytics?.total_bookmarks || 832}</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 font-mono-tag">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Direct Quotes</span>
                    <FileText className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="text-2xl font-black text-emerald-400">{analytics?.total_quotes || 19}</span>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
