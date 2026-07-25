import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Video, Lock, Mail, Sparkles, ArrowRight, ShieldCheck, Instagram } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);

  const phoneScreenshots = [
    {
      title: 'Neon 3D Motion Reel',
      creator: 'Alex Rivera • 3D Artist',
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
      badge: 'Cinema4D + Octane'
    },
    {
      title: 'Viral YouTube & Reel Pacing',
      creator: 'Elena Rostova • Video Editor',
      img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
      badge: 'Premiere Pro'
    },
    {
      title: 'Framer 3D Micro-interactions',
      creator: 'Marcus Chen • UI/UX',
      img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
      badge: 'Spline 3D + Framer'
    }
  ];

  // Auto-cycle phone reel previews every 3.5 seconds like Instagram's landing page
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % phoneScreenshots.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
    try {
      setLoading(true);
      await login(demoEmail, 'password123');
      navigate('/');
    } catch (err) {
      setError('Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col justify-between p-4 lg:p-8 font-sans">
      {/* Main Container: Instagram Desktop Dual Column Layout */}
      <div className="flex-1 flex items-center justify-center py-6">
        <div className="flex items-center justify-center gap-8 max-w-4xl w-full">
          {/* Left Column: Authentic Instagram Phone Mockup Frame */}
          <div className="hidden lg:block relative w-[380px] h-[580px] bg-slate-950 rounded-[45px] p-3 border-4 border-slate-800 shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden">
            {/* Phone Notch & Speaker */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-full z-30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-950"></div>
            </div>

            {/* Cycling Reel Showcase Inside Phone */}
            <div className="relative w-full h-full rounded-[35px] overflow-hidden bg-black">
              {phoneScreenshots.map((slide, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-5 space-y-2">
                    <span className="self-start text-[10px] font-mono-tag font-bold px-2 py-0.5 rounded-full bg-slate-900/90 text-cyan-400 border border-cyan-500/30">
                      {slide.badge}
                    </span>
                    <h4 className="text-sm font-bold text-white font-outfit">{slide.title}</h4>
                    <p className="text-xs text-slate-300 font-medium">{slide.creator}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Instagram Dark Mode Login Card Stack */}
          <div className="w-full max-w-[350px] space-y-3">
            {/* Top Card: Brand & Form */}
            <div className="bg-[#0c0f17] border border-slate-800/90 rounded-xl p-8 space-y-6 text-center shadow-2xl">
              {/* Instagram-style Gradient Branding Logo */}
              <div className="space-y-1">
                <h1 className="text-4xl font-black tracking-tight font-outfit text-transparent bg-clip-text bg-gradient-to-tr from-amber-400 via-rose-500 via-purple-600 to-indigo-500">
                  GIGO
                </h1>
                <p className="text-[11px] text-slate-400 font-medium tracking-tight">Visual Freelancer Marketplace</p>
              </div>

              {error && (
                <div className="p-2.5 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[11px]">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Phone number, username, or email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md bg-[#05070a] border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-slate-600"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md bg-[#05070a] border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-slate-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-lg bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-bold transition-all shadow-md active:scale-98 disabled:opacity-50"
                >
                  {loading ? 'Logging in...' : 'Log in'}
                </button>
              </form>

              {/* Divider Line OR */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-[1px] bg-slate-800"></div>
                <span className="text-[10px] font-bold text-slate-500 uppercase">OR</span>
                <div className="flex-1 h-[1px] bg-slate-800"></div>
              </div>

              {/* Instagram Style Log in with Demo Persona */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-semibold text-slate-400 block">Instant One-Click Demo Personas:</span>
                <button
                  onClick={() => handleQuickDemo('alex@motionart.io')}
                  className="w-full py-2 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 text-xs font-bold border border-indigo-500/30 flex items-center justify-center gap-2 transition-colors"
                >
                  🎬 Log in as 3D Creator (Alex)
                </button>
                <button
                  onClick={() => handleQuickDemo('david@apexcreative.agency')}
                  className="w-full py-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 text-xs font-bold border border-cyan-500/30 flex items-center justify-center gap-2 transition-colors"
                >
                  🏢 Log in as B2B Client (David)
                </button>
              </div>

              <div className="pt-2">
                <a href="#/login" className="text-[11px] text-slate-400 hover:text-white font-medium">
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Bottom Card: Sign up box */}
            <div className="bg-[#0c0f17] border border-slate-800/90 rounded-xl p-4 text-center shadow-lg text-xs text-slate-300">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#0095F6] font-bold hover:underline">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Instagram Style Footer Links */}
      <footer className="pt-6 pb-2 text-center text-[11px] text-slate-500 space-y-2">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Reels</a>
          <a href="#" className="hover:underline">Talent Directory</a>
          <a href="#" className="hover:underline">GIGO Pro</a>
          <a href="#" className="hover:underline">Recruiter Hub</a>
          <a href="#" className="hover:underline">API</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Locations</a>
        </div>
        <div>
          © 2026 GIGO FROM VISUAL CREATIVES
        </div>
      </footer>
    </div>
  );
}
