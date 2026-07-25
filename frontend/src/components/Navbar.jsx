import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Video, Search, MessageSquare, FileText, Zap, ShieldCheck, PlusCircle, LogOut, Sparkles, Command } from 'lucide-react';
import UploadReelModal from './UploadReelModal';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [showUploadModal, setShowUploadModal] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-50 px-4 lg:px-8 py-2.5 glass-nav transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-cyan-400 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 group-hover:shadow-indigo-500/40 transition-all duration-300">
                  <Video className="w-5 h-5 text-slate-950 font-bold" />
                </div>
                <div className="absolute -inset-1 rounded-2xl bg-indigo-500/20 blur-sm -z-10 group-hover:bg-indigo-500/40 transition-all"></div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 font-outfit">
                  <span className="text-2xl font-black tracking-tight text-white">GIGO</span>
                  <span className="text-[10px] font-mono-tag font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                    STUDIO
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium tracking-wide hidden sm:block">No-Commission Visual Marketplace</p>
              </div>
            </Link>

            {/* Navigation Pills */}
            <nav className="hidden md:flex items-center gap-1.5 pl-6 border-l border-white/10">
              <Link
                to="/"
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  isActive('/')
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Video className={`w-3.5 h-3.5 ${isActive('/') ? 'text-indigo-400' : 'text-slate-400'}`} />
                Reel Feed
              </Link>

              <Link
                to="/explore"
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  isActive('/explore')
                    ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Search className={`w-3.5 h-3.5 ${isActive('/explore') ? 'text-cyan-400' : 'text-slate-400'}`} />
                Discover Talent
              </Link>

              <Link
                to="/messages"
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  isActive('/messages')
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <MessageSquare className={`w-3.5 h-3.5 ${isActive('/messages') ? 'text-indigo-400' : 'text-slate-400'}`} />
                Inbox
              </Link>

              <Link
                to="/quotes"
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  isActive('/quotes')
                    ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <FileText className={`w-3.5 h-3.5 ${isActive('/quotes') ? 'text-emerald-400' : 'text-slate-400'}`} />
                Quotes
              </Link>

              <Link
                to="/pro"
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  isActive('/pro')
                    ? 'bg-pink-600/20 text-pink-300 border border-pink-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Zap className={`w-3.5 h-3.5 ${isActive('/pro') ? 'text-pink-400' : 'text-slate-400'}`} />
                GIGO Pro
              </Link>

              <Link
                to="/recruiter"
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  isActive('/recruiter')
                    ? 'bg-amber-600/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <ShieldCheck className={`w-3.5 h-3.5 ${isActive('/recruiter') ? 'text-amber-400' : 'text-slate-400'}`} />
                Recruiter Hub
              </Link>
            </nav>
          </div>

          {/* Right Action Section */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowUploadModal(true)}
              className="px-4 py-2 rounded-xl gradient-btn text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30 group"
            >
              <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              <span>Post Reel</span>
            </button>

            {user ? (
              <div className="flex items-center gap-3 pl-3 border-l border-white/10">
                <Link to={`/profile/${user.id}`} className="flex items-center gap-2.5 group">
                  <div className="relative">
                    <img
                      src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                      alt={user.name}
                      className="w-9 h-9 rounded-xl object-cover border border-indigo-500/40 group-hover:border-cyan-400 transition-colors shadow-md"
                    />
                    {user.is_verified === 1 && (
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center font-bold text-[10px] shadow" title="Verified Creator">
                        ✓
                      </span>
                    )}
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors flex items-center gap-1">
                      {user.name}
                    </div>
                    <div className="text-[10px] text-slate-400 capitalize font-mono-tag">{user.role || 'Creator'}</div>
                  </div>
                </Link>

                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 rounded-xl transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-xl transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-all shadow-lg shadow-cyan-400/20"
                >
                  Join Free
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {showUploadModal && <UploadReelModal onClose={() => setShowUploadModal(false)} />}
    </>
  );
}
