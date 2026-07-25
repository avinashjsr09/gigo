import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, Search, Video, MessageSquare, FileText, Zap, ShieldCheck, PlusSquare, User, LogOut, Menu, Sparkles } from 'lucide-react';
import UploadReelModal from './UploadReelModal';

export default function InstagramSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [showUploadModal, setShowUploadModal] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <aside className="hidden md:flex flex-col justify-between w-16 lg:w-64 h-screen sticky top-0 bg-black border-r border-slate-800/80 p-3 lg:p-4 z-40">
        <div className="space-y-8">
          {/* Logo Branding */}
          <Link to="/" className="flex items-center gap-3 px-3 py-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 via-rose-500 via-purple-600 to-indigo-500 flex items-center justify-center shadow-md">
              <Video className="w-4 h-4 text-white" />
            </div>
            <span className="hidden lg:block text-2xl font-black tracking-tight font-outfit text-transparent bg-clip-text bg-gradient-to-tr from-amber-400 via-rose-500 via-purple-600 to-indigo-500">
              GIGO
            </span>
          </Link>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            <Link
              to="/"
              className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive('/') ? 'text-white font-extrabold bg-slate-900' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
              }`}
            >
              <Home className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive('/') ? 'text-white stroke-[2.5]' : 'text-slate-300'}`} />
              <span className="hidden lg:block font-outfit">Home Feed</span>
            </Link>

            <Link
              to="/explore"
              className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive('/explore') ? 'text-white font-extrabold bg-slate-900' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
              }`}
            >
              <Search className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive('/explore') ? 'text-cyan-400 stroke-[2.5]' : 'text-slate-300'}`} />
              <span className="hidden lg:block font-outfit">Explore Talent</span>
            </Link>

            <Link
              to="/"
              className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive('/') ? 'text-white font-extrabold' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
              }`}
            >
              <Video className="w-6 h-6 text-pink-400 transition-transform group-hover:scale-110" />
              <span className="hidden lg:block font-outfit">Reels</span>
            </Link>

            <Link
              to="/messages"
              className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive('/messages') ? 'text-white font-extrabold bg-slate-900' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
              }`}
            >
              <MessageSquare className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive('/messages') ? 'text-indigo-400 stroke-[2.5]' : 'text-slate-300'}`} />
              <span className="hidden lg:block font-outfit">Messages</span>
            </Link>

            <Link
              to="/quotes"
              className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive('/quotes') ? 'text-white font-extrabold bg-slate-900' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
              }`}
            >
              <FileText className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive('/quotes') ? 'text-emerald-400 stroke-[2.5]' : 'text-slate-300'}`} />
              <span className="hidden lg:block font-outfit">Quotes</span>
            </Link>

            <Link
              to="/pro"
              className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive('/pro') ? 'text-white font-extrabold bg-slate-900' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
              }`}
            >
              <Zap className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive('/pro') ? 'text-pink-400 stroke-[2.5]' : 'text-slate-300'}`} />
              <span className="hidden lg:block font-outfit">GIGO Pro</span>
            </Link>

            <Link
              to="/recruiter"
              className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive('/recruiter') ? 'text-white font-extrabold bg-slate-900' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
              }`}
            >
              <ShieldCheck className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive('/recruiter') ? 'text-amber-400 stroke-[2.5]' : 'text-slate-300'}`} />
              <span className="hidden lg:block font-outfit">Recruiter Hub</span>
            </Link>

            <button
              onClick={() => setShowUploadModal(true)}
              className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-900/60 hover:text-white transition-all group"
            >
              <PlusSquare className="w-6 h-6 text-cyan-400 transition-transform group-hover:scale-110" />
              <span className="hidden lg:block font-outfit">Create Reel</span>
            </button>

            {user && (
              <Link
                to={`/profile/${user.id}`}
                className={`flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold transition-all group ${
                  isActive(`/profile/${user.id}`) ? 'text-white font-extrabold bg-slate-900' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
                }`}
              >
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover border border-slate-700 group-hover:border-cyan-400"
                />
                <span className="hidden lg:block font-outfit">Profile</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Bottom User Actions */}
        {user ? (
          <div className="pt-4 border-t border-slate-800/80">
            <button
              onClick={logout}
              className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-all"
            >
              <LogOut className="w-6 h-6" />
              <span className="hidden lg:block font-outfit">Log out</span>
            </button>
          </div>
        ) : (
          <div className="pt-4 border-t border-slate-800/80">
            <Link
              to="/login"
              className="w-full flex items-center justify-center py-2 px-3 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-bold transition-all shadow"
            >
              <span className="hidden lg:block font-outfit">Log In</span>
              <User className="w-5 h-5 lg:hidden" />
            </Link>
          </div>
        )}
      </aside>

      {showUploadModal && <UploadReelModal onClose={() => setShowUploadModal(false)} />}
    </>
  );
}
