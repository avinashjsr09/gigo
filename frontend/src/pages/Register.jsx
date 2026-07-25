import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Video, User, Mail, Lock, Wrench, Sparkles, ArrowRight } from 'lucide-react';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CREATOR');
  const [category, setCategory] = useState('video_editing');
  const [tagline, setTagline] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');

      await register({
        name,
        email,
        password,
        role,
        category,
        tagline
      });

      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col justify-between p-4 lg:p-8 font-sans">
      <div className="flex-1 flex items-center justify-center py-6">
        <div className="w-full max-w-[380px] space-y-3">
          {/* Main Instagram Style Sign Up Card */}
          <div className="bg-[#0c0f17] border border-slate-800/90 rounded-xl p-8 space-y-5 text-center shadow-2xl">
            <div className="space-y-2">
              <h1 className="text-4xl font-black tracking-tight font-outfit text-transparent bg-clip-text bg-gradient-to-tr from-amber-400 via-rose-500 via-purple-600 to-indigo-500">
                GIGO
              </h1>
              <p className="text-xs font-semibold text-slate-400 leading-tight">
                Sign up to discover & showcase proof-of-work reels with 0% transaction commission.
              </p>
            </div>

            {error && (
              <div className="p-2.5 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[11px]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-md bg-[#05070a] border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-slate-600"
                />
              </div>

              <div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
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

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">I want to join as:</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-md bg-[#05070a] border border-slate-800 text-white text-xs focus:outline-none focus:border-slate-600"
                >
                  <option value="CREATOR">Creative Freelancer (Post Reels)</option>
                  <option value="CLIENT">Hiring Client / Brand</option>
                  <option value="AGENCY">Agency Recruiter</option>
                </select>
              </div>

              {role === 'CREATOR' && (
                <>
                  <div>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-md bg-[#05070a] border border-slate-800 text-white text-xs focus:outline-none focus:border-slate-600"
                    >
                      <option value="video_editing">Short-Form Video Editing</option>
                      <option value="motion_3d">Motion & 3D Design</option>
                      <option value="ui_ux">UI/UX & Web</option>
                      <option value="ugc">UGC Content</option>
                    </select>
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Tagline (e.g. 50M+ Organic Views Video Editor)"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-md bg-[#05070a] border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-slate-600"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-bold transition-all shadow-md active:scale-98 disabled:opacity-50 mt-2"
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </form>

            <p className="text-[10px] text-slate-500 leading-tight">
              By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
            </p>
          </div>

          {/* Bottom Card: Login Link */}
          <div className="bg-[#0c0f17] border border-slate-800/90 rounded-xl p-4 text-center shadow-lg text-xs text-slate-300">
            Have an account?{' '}
            <Link to="/login" className="text-[#0095F6] font-bold hover:underline">
              Log in
            </Link>
          </div>
        </div>
      </div>

      <footer className="pt-6 pb-2 text-center text-[11px] text-slate-500 space-y-2">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Reels</a>
          <a href="#" className="hover:underline">Talent Directory</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
        </div>
        <div>
          © 2026 GIGO FROM VISUAL CREATIVES
        </div>
      </footer>
    </div>
  );
}
