import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Bookmark, Share2, Eye, MessageSquare, FileText, Volume2, VolumeX, Play, Pause, Sparkles, CheckCircle2, Flame } from 'lucide-react';
import { api } from '../api/client';
import RequestQuoteModal from './RequestQuoteModal';

export default function ReelCard({ reel, isCurrent, onStartChat }) {
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(reel.likes_count || 0);
  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarksCount, setBookmarksCount] = useState(reel.bookmarks_count || 0);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [progress, setProgress] = useState(0);

  // Handle Video playback based on active snap scroll index
  useEffect(() => {
    if (videoRef.current) {
      if (isCurrent) {
        videoRef.current.currentTime = 0;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [isCurrent]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleLike = async (e) => {
    e.stopPropagation();
    try {
      const res = await api.toggleLike(reel.id);
      if (res.liked) {
        setLiked(true);
        setLikesCount(prev => prev + 1);
      } else {
        setLiked(false);
        setLikesCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBookmark = async (e) => {
    e.stopPropagation();
    try {
      const res = await api.toggleBookmark(reel.id);
      if (res.bookmarked) {
        setBookmarked(true);
        setBookmarksCount(prev => prev + 1);
      } else {
        setBookmarked(false);
        setBookmarksCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleShare = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.origin + `/reel/${reel.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setProgress((current / total) * 100);
    }
  };

  const creatorObj = {
    id: reel.creator_id,
    name: reel.creator_name,
    avatar: reel.creator_avatar,
    is_verified: reel.is_verified,
    tagline: reel.creator_tagline
  };

  return (
    <>
      <div className="relative w-full h-full max-w-md mx-auto bg-black overflow-hidden shadow-2xl flex items-center justify-center group">
        {/* HTML5 Video Stream */}
        <video
          ref={videoRef}
          src={reel.video_url}
          poster={reel.thumbnail_url}
          loop
          muted={isMuted}
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        />

        {/* Play/Pause Overlay indicator */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
              <Play className="w-8 h-8 ml-1" />
            </div>
          </div>
        )}

        {/* Top Header Overlay: Category & Audio Mute Button */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20 pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-bold rounded-full bg-slate-900/80 backdrop-blur-md text-cyan-400 border border-cyan-500/30 uppercase tracking-wider">
              {reel.category?.replace('_', ' ')}
            </span>
            {reel.is_promoted === 1 && (
              <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-400" /> Promoted
              </span>
            )}
          </div>

          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-slate-800 transition-colors"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-rose-400" /> : <Volume2 className="w-5 h-5 text-cyan-400 animate-pulse" />}
          </button>
        </div>

        {/* Floating Right Action Bar */}
        <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4 z-20">
          {/* Creator Profile Avatar */}
          <Link to={`/profile/${reel.creator_id}`} className="relative group/avatar">
            <img
              src={reel.creator_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
              alt={reel.creator_name}
              className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500 shadow-lg group-hover/avatar:scale-110 transition-transform"
            />
            {reel.is_verified === 1 && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                ✓
              </div>
            )}
          </Link>

          {/* Like Button */}
          <button
            onClick={handleLike}
            className="flex flex-col items-center text-white hover:scale-110 transition-transform"
          >
            <div className={`w-11 h-11 rounded-full flex items-center justify-center action-btn-circle ${liked ? 'bg-rose-600 text-white border-rose-500' : 'text-white'}`}>
              <Heart className={`w-5 h-5 ${liked ? 'fill-white text-rose-500' : ''}`} />
            </div>
            <span className="text-[11px] font-bold mt-1 text-slate-200">{likesCount}</span>
          </button>

          {/* Bookmark Button */}
          <button
            onClick={handleBookmark}
            className="flex flex-col items-center text-white hover:scale-110 transition-transform"
          >
            <div className={`w-11 h-11 rounded-full flex items-center justify-center action-btn-circle ${bookmarked ? 'bg-amber-600 text-white border-amber-500' : 'text-white'}`}>
              <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-white text-amber-400' : ''}`} />
            </div>
            <span className="text-[11px] font-bold mt-1 text-slate-200">{bookmarksCount}</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex flex-col items-center text-white hover:scale-110 transition-transform"
          >
            <div className="w-11 h-11 rounded-full flex items-center justify-center action-btn-circle text-white">
              <Share2 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold mt-1 text-slate-200">{copied ? 'Copied!' : 'Share'}</span>
          </button>

          {/* Views Counter */}
          <div className="flex flex-col items-center text-slate-300">
            <Eye className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] font-semibold">{reel.views_count || 1200}</span>
          </div>
        </div>

        {/* Floating Bottom Left Creator Info & Action-Oriented Buttons */}
        <div className="absolute left-4 right-16 bottom-5 z-20 space-y-3 pointer-events-auto">
          {/* Creator Tagline & Name */}
          <div>
            <Link to={`/profile/${reel.creator_id}`} className="inline-flex items-center gap-1.5 text-base font-bold text-white hover:text-cyan-400 transition-colors">
              <span>{reel.creator_name}</span>
              {reel.is_verified === 1 && <span className="text-cyan-400 text-xs font-normal">✓ Verified</span>}
            </Link>
            {reel.creator_tagline && (
              <p className="text-xs text-slate-300 line-clamp-1 font-medium">{reel.creator_tagline}</p>
            )}
          </div>

          {/* Reel Title & Description */}
          <div>
            <h4 className="text-sm font-semibold text-white leading-tight">{reel.title}</h4>
            {reel.description && (
              <p className={`text-xs text-slate-300 mt-1 ${descExpanded ? '' : 'line-clamp-2'}`}>
                {reel.description}
                {reel.description.length > 80 && (
                  <button
                    onClick={() => setDescExpanded(!descExpanded)}
                    className="text-cyan-400 text-[11px] ml-1 font-semibold hover:underline"
                  >
                    {descExpanded ? ' less' : ' more'}
                  </button>
                )}
              </p>
            )}
          </div>

          {/* Software Tool Tags */}
          {reel.software_tools && reel.software_tools.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {reel.software_tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-[10px] font-semibold rounded-md bg-slate-900/90 text-indigo-300 border border-indigo-500/30"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}

          {/* Action-Oriented Creator Buttons */}
          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => onStartChat && onStartChat(reel.creator_id, `Hi ${reel.creator_name}, I am interested in your work featured in: ${reel.title}`)}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white text-xs font-semibold border border-slate-700/80 flex items-center justify-center gap-1.5 transition-all shadow-lg"
            >
              <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
              Contact
            </button>

            <button
              onClick={() => setShowQuoteModal(true)}
              className="flex-1 py-2 px-3 rounded-xl gradient-btn text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/30 transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-300" />
              Request Quote
            </button>
          </div>
        </div>

        {/* Video Progress Bar at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800 z-30">
          <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {showQuoteModal && (
        <RequestQuoteModal
          creator={creatorObj}
          reel={reel}
          onClose={() => setShowQuoteModal(false)}
        />
      )}
    </>
  );
}
