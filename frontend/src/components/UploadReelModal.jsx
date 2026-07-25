import React, { useState } from 'react';
import { X, UploadCloud, Video, Sparkles } from 'lucide-react';
import { api } from '../api/client';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { Badge } from './ui/Badge';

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
      <div className="relative w-full max-w-xl glass-card rounded-3xl p-6 border border-white/10 shadow-2xl space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-md">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white font-outfit flex items-center gap-2">
              Publish Creative Reel <Sparkles className="w-4 h-4 text-cyan-400" />
            </h3>
            <p className="text-xs text-slate-400">Showcase proof-of-work reels with 0% platform transaction fees</p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Reel Title *</label>
            <Input
              required
              placeholder="e.g. 3D Motion Reel - Cinema4D + Octane Render"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Creative Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs font-normal focus:outline-none focus:border-indigo-500"
              >
                <option value="video_editing">Short-Form Video Editing</option>
                <option value="motion_3d">Motion Graphics & 3D</option>
                <option value="ui_ux">UI/UX & Web Design</option>
                <option value="ugc">UGC Ad Content</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Software / Tools Used</label>
              <Input
                placeholder="e.g. Premiere Pro, After Effects, Figma"
                value={toolsStr}
                onChange={(e) => setToolsStr(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Video Stream URL *</label>
            <Input
              type="url"
              required
              placeholder="https://.../video.mp4"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5 items-center">
              <span className="text-[10px] font-mono-tag text-slate-400">Quick Samples:</span>
              {sampleVideos.map((s, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setVideoUrl(s.url)}
                  className="px-2.5 py-1 text-[10px] font-mono-tag rounded-lg bg-slate-900 hover:bg-indigo-600/30 hover:text-indigo-300 border border-white/10 text-slate-300 transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Process Breakdown</label>
            <Textarea
              rows={3}
              placeholder="Detail your workflow, time-lapse steps, before/after results, or performance metrics..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-white/10">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="gradient" disabled={loading}>
              {loading ? 'Publishing...' : 'Publish Reel Now'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
