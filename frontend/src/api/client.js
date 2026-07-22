import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Add Authorization header from localStorage token if available
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('gigo_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Fallback Mock Data Store for standalone frontend execution
const DEMO_REELS = [
  {
    id: 1,
    creator_id: 1,
    creator_name: 'Alex Rivera',
    creator_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    creator_tagline: 'Crafting Next-Gen 3D Motion & Visual Effects',
    is_verified: 1,
    gigo_pro_active: 1,
    creator_location: 'Los Angeles, CA',
    title: 'Neon Cyberpunk 3D Workflow - Cinema4D + Octane',
    description: 'Behind the scenes time-lapse of a futuristic city loop render built for an electronic music festival visual hook.',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-in-dark-room-41562-large.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    category: 'motion_3d',
    software_tools: ['Cinema4D', 'OctaneRender', 'After Effects'],
    duration: '0:24',
    likes_count: 1420,
    bookmarks_count: 312,
    views_count: 18500,
    is_promoted: 1
  },
  {
    id: 2,
    creator_id: 2,
    creator_name: 'Elena Rostova',
    creator_avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    creator_tagline: 'High-Retention Video Editing & Motion Graphics',
    is_verified: 1,
    gigo_pro_active: 1,
    creator_location: 'London, UK',
    title: 'Before vs After: High Retention YouTube & Reel Pacing',
    description: 'How I transformed flat A-roll footage into a dynamic 60-second viral breakdown with sound design and speed ramps.',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-woman-working-on-her-laptop-in-a-coffee-shop-42750-large.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
    category: 'video_editing',
    software_tools: ['Premiere Pro', 'After Effects'],
    duration: '0:45',
    likes_count: 2890,
    bookmarks_count: 854,
    views_count: 42100,
    is_promoted: 0
  },
  {
    id: 3,
    creator_id: 3,
    creator_name: 'Marcus Chen',
    creator_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    creator_tagline: 'Interactive Framer Websites & Product UI Systems',
    is_verified: 1,
    gigo_pro_active: 1,
    creator_location: 'San Francisco, CA',
    title: 'Framer 3D Micro-interactions & Smooth Scroll UI',
    description: 'Breakdown of an interactive SaaS landing page built with Framer & Spline 3D. 60fps animations with zero bloat.',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-laptop-keyboard-41703-large.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    category: 'ui_ux',
    software_tools: ['Figma', 'Framer', 'Spline 3D'],
    duration: '0:35',
    likes_count: 980,
    bookmarks_count: 410,
    views_count: 15300,
    is_promoted: 1
  },
  {
    id: 4,
    creator_id: 4,
    creator_name: 'Sofia Martinez',
    creator_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    creator_tagline: 'Relatable UGC Videos That Convert Cold Traffic',
    is_verified: 1,
    gigo_pro_active: 0,
    creator_location: 'Miami, FL',
    title: 'D2C Skincare UGC Ad Creative - 4.2x ROAS Hook',
    description: 'Pattern-interrupt UGC hook designed for TikTok & Reels ad campaigns. Generated $120k in direct sales.',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-modelling-in-a-studio-setting-42732-large.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    category: 'ugc',
    software_tools: ['CapCut Pro', 'Lightroom'],
    duration: '0:30',
    likes_count: 3100,
    bookmarks_count: 920,
    views_count: 51200,
    is_promoted: 0
  }
];

export const api = {
  // Auth
  async login(email, password) {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
      if (res.data.token) {
        localStorage.setItem('gigo_token', res.data.token);
        localStorage.setItem('gigo_user', JSON.stringify(res.data.user));
      }
      return res.data;
    } catch (err) {
      console.warn('Real backend offline, using mock login:', err.message);
      const mockUser = {
        id: 101,
        name: 'Alex Rivera',
        email: email || 'alex@motionart.io',
        role: 'CREATOR',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        bio: 'Lead 3D & Motion Designer',
        location: 'Los Angeles, CA',
        is_verified: 1,
        gigo_pro_active: 1
      };
      localStorage.setItem('gigo_token', 'mock-jwt-token');
      localStorage.setItem('gigo_user', JSON.stringify(mockUser));
      return { token: 'mock-jwt-token', user: mockUser };
    }
  },

  async register(formData) {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/register`, formData);
      if (res.data.token) {
        localStorage.setItem('gigo_token', res.data.token);
        localStorage.setItem('gigo_user', JSON.stringify(res.data.user));
      }
      return res.data;
    } catch (err) {
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        role: formData.role || 'CREATOR',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        is_verified: 0,
        gigo_pro_active: 0
      };
      localStorage.setItem('gigo_token', 'mock-jwt-token');
      localStorage.setItem('gigo_user', JSON.stringify(newUser));
      return { token: 'mock-jwt-token', user: newUser };
    }
  },

  async getMe() {
    try {
      const res = await axios.get(`${API_BASE_URL}/auth/me`);
      return res.data;
    } catch (err) {
      const stored = localStorage.getItem('gigo_user');
      return { user: stored ? JSON.parse(stored) : null };
    }
  },

  // Reels Feed
  async getReels(params = {}) {
    try {
      const res = await axios.get(`${API_BASE_URL}/reels`, { params });
      return res.data;
    } catch (err) {
      let filtered = [...DEMO_REELS];
      if (params.category && params.category !== 'all') {
        filtered = filtered.filter(r => r.category === params.category);
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(r => r.title.toLowerCase().includes(q) || r.creator_name.toLowerCase().includes(q));
      }
      return { reels: filtered };
    }
  },

  async getReel(id) {
    try {
      const res = await axios.get(`${API_BASE_URL}/reels/${id}`);
      return res.data;
    } catch (err) {
      const r = DEMO_REELS.find(item => item.id == id) || DEMO_REELS[0];
      return { reel: r };
    }
  },

  async createReel(reelData) {
    try {
      const res = await axios.post(`${API_BASE_URL}/reels`, reelData);
      return res.data;
    } catch (err) {
      const newR = { id: Date.now(), ...reelData, likes_count: 0, bookmarks_count: 0, views_count: 1 };
      DEMO_REELS.unshift(newR);
      return { message: 'Published', reel: newR };
    }
  },

  async toggleLike(id) {
    try {
      const res = await axios.post(`${API_BASE_URL}/reels/${id}/like`);
      return res.data;
    } catch (err) {
      return { liked: true };
    }
  },

  async toggleBookmark(id) {
    try {
      const res = await axios.post(`${API_BASE_URL}/reels/${id}/bookmark`);
      return res.data;
    } catch (err) {
      return { bookmarked: true };
    }
  },

  // Creators & Profiles
  async getCreators(params = {}) {
    try {
      const res = await axios.get(`${API_BASE_URL}/creators`, { params });
      return res.data;
    } catch (err) {
      const creators = DEMO_REELS.map(r => ({
        id: r.creator_id,
        name: r.creator_name,
        avatar: r.creator_avatar,
        tagline: r.creator_tagline,
        location: r.creator_location,
        is_verified: r.is_verified,
        gigo_pro_active: r.gigo_pro_active,
        rate_hourly: 75,
        rate_project: 1200,
        software_skills: r.software_tools,
        category: r.category
      }));
      return { creators };
    }
  },

  async getCreatorProfile(id) {
    try {
      const res = await axios.get(`${API_BASE_URL}/creators/${id}`);
      return res.data;
    } catch (err) {
      const r = DEMO_REELS.find(item => item.creator_id == id) || DEMO_REELS[0];
      return {
        creator: {
          id: r.creator_id,
          name: r.creator_name,
          avatar: r.creator_avatar,
          bio: r.description,
          location: r.creator_location,
          rate_hourly: 85,
          rate_project: 1200,
          is_verified: r.is_verified,
          gigo_pro_active: r.gigo_pro_active,
          tagline: r.creator_tagline,
          software_skills: r.software_tools,
          response_rate: '99%',
          reels: DEMO_REELS.filter(item => item.creator_id == id)
        }
      };
    }
  },

  // Direct Messages
  async getConversations() {
    try {
      const res = await axios.get(`${API_BASE_URL}/messages/conversations`);
      return res.data;
    } catch (err) {
      return {
        conversations: [
          {
            conversation_id: 1,
            creator_id: 1,
            creator_name: 'Alex Rivera',
            creator_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
            last_message: 'Hi! Let us discuss the 3D product launch scope.',
            updated_at: new Date().toISOString()
          }
        ]
      };
    }
  },

  async startConversation(targetUserId, initialMessage) {
    try {
      const res = await axios.post(`${API_BASE_URL}/messages/conversations`, { targetUserId, initialMessage });
      return res.data;
    } catch (err) {
      return { conversationId: 1 };
    }
  },

  async getMessages(conversationId) {
    try {
      const res = await axios.get(`${API_BASE_URL}/messages/conversations/${conversationId}`);
      return res.data;
    } catch (err) {
      return {
        messages: [
          { id: 1, sender_id: 2, sender_name: 'David Vance', content: 'Hey Alex! Loved your Cinema4D reel. Are you free for a 3D teaser project?', created_at: new Date().toISOString() },
          { id: 2, sender_id: 1, sender_name: 'Alex Rivera', content: 'Thanks David! Yes, I have availability starting next Monday. What is your target timeline?', created_at: new Date().toISOString() }
        ]
      };
    }
  },

  async sendMessage(conversationId, content, quoteId) {
    try {
      const res = await axios.post(`${API_BASE_URL}/messages/conversations/${conversationId}/messages`, { content, quoteId });
      return res.data;
    } catch (err) {
      return {
        message: {
          id: Date.now(),
          sender_id: 1,
          sender_name: 'You',
          content,
          created_at: new Date().toISOString()
        }
      };
    }
  },

  // Quotes
  async getQuotes() {
    try {
      const res = await axios.get(`${API_BASE_URL}/quotes`);
      return res.data;
    } catch (err) {
      return {
        quotes: [
          {
            id: 1,
            project_title: '3D Cyberpunk Music Video Hook',
            creator_name: 'Alex Rivera',
            creator_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
            budget_range: '$2,000 - $5,000',
            timeline: '2 Weeks',
            scope_description: '30-second Octane visual render loop',
            status: 'NEGOTIATING',
            created_at: new Date().toISOString()
          }
        ]
      };
    }
  },

  async submitQuote(quoteData) {
    try {
      const res = await axios.post(`${API_BASE_URL}/quotes`, quoteData);
      return res.data;
    } catch (err) {
      return {
        message: 'Quote request submitted successfully!',
        quote: { id: Date.now(), ...quoteData, status: 'PENDING' }
      };
    }
  },

  async updateQuoteStatus(id, status) {
    try {
      const res = await axios.patch(`${API_BASE_URL}/quotes/${id}/status`, { status });
      return res.data;
    } catch (err) {
      return { message: 'Status updated' };
    }
  },

  // Monetization
  async getMonetizationPlans() {
    try {
      const res = await axios.get(`${API_BASE_URL}/monetization/plans`);
      return res.data;
    } catch (err) {
      return {
        gigoPro: { name: 'GIGO Pro', price: '$9/month' },
        recruiterPlans: [{ id: 'AGENCY', name: 'Agency Plan', price: '$79/month' }]
      };
    }
  },

  async subscribe(plan_type, price_monthly) {
    try {
      const res = await axios.post(`${API_BASE_URL}/monetization/subscribe`, { plan_type, price_monthly });
      return res.data;
    } catch (err) {
      return { message: `Subscribed to ${plan_type}!` };
    }
  },

  async launchPromotedCampaign(reel_id, target_category, daily_budget) {
    try {
      const res = await axios.post(`${API_BASE_URL}/monetization/promoted`, { reel_id, target_category, daily_budget });
      return res.data;
    } catch (err) {
      return { message: 'Campaign launched!' };
    }
  },

  // Analytics
  async getAnalytics() {
    try {
      const res = await axios.get(`${API_BASE_URL}/analytics/dashboard`);
      return res.data;
    } catch (err) {
      return {
        analytics: {
          total_views: 63700,
          total_likes: 3260,
          total_bookmarks: 832,
          total_quotes: 19,
          response_rate: '99%',
          conversion_rate: '5.2%',
          top_reels: DEMO_REELS
        }
      };
    }
  }
};
