import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import ReelCard from './ReelCard';
import { Flame, Video, Sparkles, Filter, ChevronDown, ChevronUp } from 'lucide-react';

export default function ReelFeed() {
  const [reels, setReels] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const categories = [
    { id: 'all', label: '🔥 All Creative Feeds' },
    { id: 'video_editing', label: '🎬 Video Editors' },
    { id: 'motion_3d', label: '🎨 3D & Motion' },
    { id: 'ui_ux', label: '💻 UI/UX & Web' },
    { id: 'ugc', label: '📱 UGC Ads' }
  ];

  useEffect(() => {
    fetchReels(activeCategory);
  }, [activeCategory]);

  const fetchReels = async (category) => {
    try {
      setLoading(true);
      const data = await api.getReels({ category });
      setReels(data.reels || []);
      setCurrentIndex(0);
      if (containerRef.current) {
        containerRef.current.scrollTop = 0;
      }
    } catch (err) {
      console.error('Failed to load reels feed:', err);
    } finally {
      setLoading(false);
    }
  };

  // Track scroll position to calculate active snap reel index
  const handleScroll = () => {
    if (containerRef.current) {
      const height = containerRef.current.clientHeight;
      const scrollTop = containerRef.current.scrollTop;
      const index = Math.round(scrollTop / height);
      if (index !== currentIndex && index >= 0 && index < reels.length) {
        setCurrentIndex(index);
      }
    }
  };

  // Keyboard navigation up & down
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        if (currentIndex < reels.length - 1) {
          const nextIdx = currentIndex + 1;
          setCurrentIndex(nextIdx);
          containerRef.current?.scrollTo({ top: nextIdx * containerRef.current.clientHeight, behavior: 'smooth' });
        }
      } else if (e.key === 'ArrowUp') {
        if (currentIndex > 0) {
          const prevIdx = currentIndex - 1;
          setCurrentIndex(prevIdx);
          containerRef.current?.scrollTo({ top: prevIdx * containerRef.current.clientHeight, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, reels.length]);

  const handleStartChat = async (targetUserId, initialMsg) => {
    try {
      await api.startConversation(targetUserId, initialMsg);
      navigate('/messages');
    } catch (err) {
      console.error(err);
      navigate('/messages');
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] bg-black overflow-hidden flex flex-col items-center">
      {/* Category Pills Header */}
      <div className="absolute top-3 z-30 flex items-center gap-2 overflow-x-auto max-w-xl px-4 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-xl border border-slate-800 shadow-xl scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-500/25 scale-105'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Vertical Snap Reel Feed Container */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="w-full h-full reels-container flex flex-col items-center"
      >
        {loading ? (
          <div className="w-full h-full flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
            <p className="text-xs text-slate-400 font-medium">Loading high-res creative reels...</p>
          </div>
        ) : reels.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center space-y-3 p-6 text-center">
            <Video className="w-12 h-12 text-slate-600" />
            <h3 className="text-lg font-bold text-white">No Reels Found in this Category</h3>
            <p className="text-xs text-slate-400">Be the first creative freelancer to post a reel here!</p>
          </div>
        ) : (
          reels.map((reel, idx) => (
            <div key={reel.id} className="w-full reel-snap-item flex items-center justify-center p-0 sm:py-2">
              <ReelCard
                reel={reel}
                isCurrent={idx === currentIndex}
                onStartChat={handleStartChat}
              />
            </div>
          ))
        )}
      </div>

      {/* Desktop Up/Down Navigation Hints */}
      <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3 z-30">
        <button
          onClick={() => {
            if (currentIndex > 0) {
              const prevIdx = currentIndex - 1;
              setCurrentIndex(prevIdx);
              containerRef.current?.scrollTo({ top: prevIdx * containerRef.current.clientHeight, behavior: 'smooth' });
            }
          }}
          disabled={currentIndex === 0}
          className="w-10 h-10 rounded-full bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-30 transition-colors"
          title="Previous Reel (Up Arrow)"
        >
          <ChevronUp className="w-5 h-5" />
        </button>

        <span className="text-[11px] font-bold text-slate-400 font-outfit">
          {currentIndex + 1} / {reels.length}
        </span>

        <button
          onClick={() => {
            if (currentIndex < reels.length - 1) {
              const nextIdx = currentIndex + 1;
              setCurrentIndex(nextIdx);
              containerRef.current?.scrollTo({ top: nextIdx * containerRef.current.clientHeight, behavior: 'smooth' });
            }
          }}
          disabled={currentIndex === reels.length - 1}
          className="w-10 h-10 rounded-full bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-30 transition-colors"
          title="Next Reel (Down Arrow)"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
