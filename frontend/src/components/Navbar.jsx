import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Video, Search, MessageSquare, FileText, Zap, ShieldCheck, PlusCircle, User, LogOut, Sparkles } from 'lucide-react';
import UploadReelModal from './UploadReelModal';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [showUploadModal, setShowUploadModal] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#090b0e]/90 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Video className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-1 font-outfit">
                GIGO <span className="text-cyan-400 text-xs px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30">PRO</span>
              </span>
              <p className="text-[10px] text-slate-400 tracking-wide font-medium hidden sm:block">Visual Creative Marketplace</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 pl-4 border-l border-slate-800">
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isActive('/') ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Video className="w-4 h-4 text-indigo-400" />
              Reel Feed
            </Link>

            <Link
              to="/explore"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isActive('/explore') ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Search className="w-4 h-4 text-cyan-400" />
              Explore Talent
            </Link>

            <Link
              to="/messages"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isActive('/messages') ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-indigo-400" />
              Messages
            </Link>

            <Link
              to="/quotes"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isActive('/quotes') ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              Quotes
            </Link>

            <Link
              to="/pro"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isActive('/pro') ? 'bg-pink-600/20 text-pink-400 border border-pink-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Zap className="w-4 h-4 text-pink-400" />
              GIGO Pro
            </Link>

            <Link
              to="/recruiter"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isActive('/recruiter') ? 'bg-amber-600/20 text-amber-400 border border-amber-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              Recruiter Hub
            </Link>
          </nav>
        </div>

        {/* Right Section Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowUploadModal(true)}
            className="px-3.5 py-1.5 rounded-xl gradient-btn text-white text-sm font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Post Reel</span>
          </button>

          {user ? (
            <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
              <Link to={`/profile/${user.id}`} className="flex items-center gap-2 group">
                <div className="relative">
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-indigo-500/40 group-hover:border-indigo-400 transition-colors"
                  />
                  {user.is_verified === 1 && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center font-bold text-[10px]" title="Verified Creator">
                      ✓
                    </span>
                  )}
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-xs font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors flex items-center gap-1">
                    {user.name}
                  </div>
                  <div className="text-[10px] text-slate-400 capitalize">{user.role || 'Creator'}</div>
                </div>
              </Link>

              <button
                onClick={logout}
                className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 rounded-lg transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="px-3.5 py-1.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-md shadow-indigo-600/30"
              >
                Join Free
              </Link>
            </div>
          )}
        </div>
      </header>

      {showUploadModal && <UploadReelModal onClose={() => setShowUploadModal(false)} />}
    </>
  );
}
