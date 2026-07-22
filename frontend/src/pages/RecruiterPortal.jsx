import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, MessageSquare, Search, Sparkles, Check, Users, Building2, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    <div className="min-h-screen bg-[#090b0e] text-slate-100 p-4 lg:p-8 space-y-8">
      <div className="glass-card rounded-3xl p-6 lg:p-10 border border-slate-800 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            B2B Agency & Recruiter Hub
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-white font-outfit">
            Source & Hire Top <span className="gradient-text">Creative Talent</span> Directly
          </h1>
          <p className="text-sm lg:text-base text-slate-300">
            Unlimited direct messaging, candidate shortlisting, and advanced software filters. Zero transaction commissions on project deals.
          </p>
        </div>
      </div>

      {/* Recruiter Subscription Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => {
          const isCurrent = user?.recruiter_plan === p.id;
          return (
            <div key={p.id} className={`glass-card rounded-3xl p-6 border ${isCurrent ? 'border-amber-500 bg-amber-950/20' : 'border-slate-800'} space-y-6 flex flex-col justify-between shadow-2xl`}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{p.name}</span>
                  {isCurrent && <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">CURRENT PLAN</span>}
                </div>

                <div>
                  <span className="text-3xl font-extrabold text-white">{p.price}</span>
                </div>

                <ul className="space-y-2.5 pt-2 text-xs text-slate-300">
                  {p.features && p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-amber-400 font-bold">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSubscribe(p.id, p.id === 'AGENCY' ? 79 : p.id === 'BUSINESS' ? 49 : 19)}
                disabled={isCurrent}
                className="w-full py-2.5 rounded-xl gradient-btn text-white font-bold text-xs shadow-lg shadow-indigo-600/30 disabled:opacity-50"
              >
                {isCurrent ? 'Active Plan' : `Subscribe (${p.price})`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
