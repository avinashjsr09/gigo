import React, { useState } from 'react';
import { X, UploadCloud, Video, Sparkles } from 'lucide-react';
import { api } from '../api/client';

export default function UploadReelModal({ onClose, onReelCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('video_editing');
  const [videoUrl, setVideoUrl] = useState('');
  const [toolsStr, setToolsStr] = useState('Adobe Premiere Pro, After Effects');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sampleVideos = [
    { label: '3D Motion Render', url: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-in-dark-room-41562-large.mp4' },
    { label: 'Short-Form Edit', url: 'https://assets.mixkit.co/videos/preview/mixkit-woman-working-on-her-laptop-in-a-coffee-shop-42750-large.mp4' },
    { label: 'UI/UX Interactive', url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-laptop-keyboard-41703-large.mp4' },
    { label: 'UGC Product Ad', url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-modelling-in-a-studio-setting-42732-large.mp4' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !videoUrl) {
      setError('Please provide a reel title and video URL.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const tools = toolsStr.split(',').map(t => t.trim()).filter(Boolean);

      const res = await api.createReel({
        title,
        description,
        category,
        video_url: videoUrl,
        software_tools: tools,
        duration: '0:30'
      });

      if (onReelCreated) onReelCreated(res.reel);
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to publish reel');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-card rounded-2xl p-6 border border-slate-700/80 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white font-outfit flex items-center gap-2">
              Publish Creative Reel <Sparkles className="w-4 h-4 text-cyan-400" />
            </h3>
            <p className="text-xs text-slate-400">Showcase your proof-of-work to clients worldwide with zero commissions</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Reel Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. 3D Motion Reel - Cinema4D + Octane Render"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Creative Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="video_editing">Short-Form Video Editing</option>
                <option value="motion_3d">Motion Graphics & 3D</option>
                <option value="ui_ux">UI/UX & Web Design</option>
                <option value="ugc">UGC Ad Content</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Software / Tools Used</label>
              <input
                type="text"
                placeholder="e.g. Premiere Pro, After Effects, Figma"
                value={toolsStr}
                onChange={(e) => setToolsStr(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Video Stream URL *</label>
            <input
              type="url"
              required
              placeholder="https://.../video.mp4"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="text-[11px] text-slate-400 self-center">Or pick sample:</span>
              {sampleVideos.map((s, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setVideoUrl(s.url)}
                  className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-800 hover:bg-indigo-600/30 hover:text-indigo-300 border border-slate-700 text-slate-300 transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Description & Process Breakdown</label>
            <textarea
              rows="3"
              placeholder="Detail your workflow, time-lapse steps, before/after results, or performance metrics achieved..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 gradient-btn text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/30"
            >
              {loading ? 'Publishing...' : 'Publish Reel Now'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
