import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, MessageSquare, Search, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export default function RecruiterPortal() {
  const { user, fetchProfile } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const data = await api.getMonetizationPlans();
      setPlans(data.recruiterPlans || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (planId, price) => {
    try {
      await api.subscribe(`RECRUITER_${planId}`, price);
      if (fetchProfile) await fetchProfile();
      alert(`Subscribed to B2B Recruiter ${planId} Plan! Unlimited candidate outreach unlocked.`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 p-4 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <Card className="p-6 lg:p-10 border-white/10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none animate-ambient"></div>

        <div className="relative z-10 max-w-3xl space-y-3">
          <Badge variant="amber">
            <ShieldCheck className="w-3.5 h-3.5 mr-1 text-amber-400" />
            B2B Agency & Recruiter Hub
          </Badge>
          <CardTitle className="text-3xl lg:text-5xl">
            Source & Hire Top <span className="gradient-text">Creative Talent</span> Directly
          </CardTitle>
          <CardDescription className="text-sm lg:text-base text-slate-300">
            Unlimited direct messaging, candidate shortlisting, and advanced software filters. Zero transaction commissions on project deals.
          </CardDescription>
        </div>
      </Card>

      {/* Recruiter Subscription Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => {
          const isCurrent = user?.recruiter_plan === p.id;
          return (
            <Card key={p.id} className={`p-6 border ${isCurrent ? 'border-amber-500 bg-amber-950/20' : 'border-white/10'} space-y-6 flex flex-col justify-between shadow-2xl`}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="amber">{p.name}</Badge>
                  {isCurrent && <Badge variant="emerald">CURRENT PLAN</Badge>}
                </div>

                <div>
                  <span className="text-3xl font-black text-white font-mono-tag">{p.price}</span>
                </div>

                <ul className="space-y-2.5 pt-2 text-xs text-slate-300">
                  {p.features && p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-amber-400 font-bold">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                onClick={() => handleSubscribe(p.id, p.id === 'AGENCY' ? 79 : p.id === 'BUSINESS' ? 49 : 19)}
                disabled={isCurrent}
                variant={isCurrent ? "secondary" : "gradient"}
                className="w-full"
              >
                {isCurrent ? 'Active Plan' : `Subscribe (${p.price})`}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
