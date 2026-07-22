const bcrypt = require('bcryptjs');
const { initDb, run, get, all, db } = require('./index');

async function seed() {
  console.log('🌱 Seeding GIGO platform database...');

  // Initialize DB tables
  await initDb();

  // Clear existing GIGO data for clean re-seeding
  await run('DELETE FROM analytics_events');
  await run('DELETE FROM promoted_campaigns');
  await run('DELETE FROM subscriptions');
  await run('DELETE FROM quote_requests');
  await run('DELETE FROM messages');
  await run('DELETE FROM conversations');
  await run('DELETE FROM reel_bookmarks');
  await run('DELETE FROM reel_likes');
  await run('DELETE FROM reels');
  await run('DELETE FROM creator_profiles');
  await run('DELETE FROM users');

  const defaultPassword = await bcrypt.hash('password123', 10);

  // 1. Seed Users (Creators, Clients, Agencies)
  const usersData = [
    {
      name: 'Alex Rivera',
      email: 'alex@motionart.io',
      role: 'CREATOR',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      bio: 'Lead 3D & Motion Designer specializing in Cinema4D, Octane, and Unreal Engine 5 visual hooks.',
      location: 'Los Angeles, CA',
      rate_hourly: 85,
      rate_project: 1200,
      is_verified: 1,
      gigo_pro_active: 1,
      recruiter_plan: 'FREE',
      custom_link: 'https://alexmotion.design'
    },
    {
      name: 'Elena Rostova',
      email: 'elena@vfxstudio.com',
      role: 'CREATOR',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
      bio: 'Short-Form Viral Video Editor (Reels, TikToks, Shorts) with over 50M+ organic client views.',
      location: 'London, UK',
      rate_hourly: 65,
      rate_project: 750,
      is_verified: 1,
      gigo_pro_active: 1,
      recruiter_plan: 'FREE',
      custom_link: 'https://elenacuts.com'
    },
    {
      name: 'Marcus Chen',
      email: 'marcus@pixelcraft.design',
      role: 'CREATOR',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      bio: 'Senior UI/UX & Webflow/Framer Developer. Interactive micro-interactions and sleek 3D web experiences.',
      location: 'San Francisco, CA',
      rate_hourly: 95,
      rate_project: 2500,
      is_verified: 1,
      gigo_pro_active: 1,
      recruiter_plan: 'FREE',
      custom_link: 'https://marcusui.com'
    },
    {
      name: 'Sofia Martinez',
      email: 'sofia@ugccreative.co',
      role: 'CREATOR',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
      bio: 'High-converting UGC Creator for D2C Brands & SaaS Apps. Product unboxing, hooks & ad creatives.',
      location: 'Miami, FL',
      rate_hourly: 50,
      rate_project: 450,
      is_verified: 1,
      gigo_pro_active: 0,
      recruiter_plan: 'FREE',
      custom_link: 'https://sofiaugc.com'
    },
    {
      name: 'David Vance (Apex Agency)',
      email: 'david@apexcreative.agency',
      role: 'CLIENT',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      bio: 'Head of Creative Talent Sourcing at Apex Media Agency.',
      location: 'New York, NY',
      rate_hourly: 0,
      rate_project: 0,
      is_verified: 1,
      gigo_pro_active: 0,
      recruiter_plan: 'AGENCY',
      custom_link: ''
    },
    {
      name: 'Sarah Connor',
      email: 'sarah@techbrand.io',
      role: 'CLIENT',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      bio: 'Marketing Lead looking for video editors & 3D artists for upcoming product launch.',
      location: 'Austin, TX',
      rate_hourly: 0,
      rate_project: 0,
      is_verified: 0,
      gigo_pro_active: 0,
      recruiter_plan: 'STARTER',
      custom_link: ''
    }
  ];

  const createdUsers = [];
  for (const u of usersData) {
    const res = await run(
      `INSERT INTO users (name, email, password, role, avatar, bio, location, rate_hourly, rate_project, is_verified, gigo_pro_active, recruiter_plan, custom_link)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        u.name,
        u.email,
        defaultPassword,
        u.role,
        u.avatar,
        u.bio,
        u.location,
        u.rate_hourly,
        u.rate_project,
        u.is_verified,
        u.gigo_pro_active,
        u.recruiter_plan,
        u.custom_link
      ]
    );
    createdUsers.push({ id: res.id, ...u });
  }

  const alex = createdUsers[0];
  const elena = createdUsers[1];
  const marcus = createdUsers[2];
  const sofia = createdUsers[3];
  const david = createdUsers[4];
  const sarah = createdUsers[5];

  // 2. Creator Profiles
  const profilesData = [
    {
      user_id: alex.id,
      tagline: 'Crafting Next-Gen 3D Motion & Visual Effects',
      software_skills: JSON.stringify(['Blender', 'Cinema4D', 'After Effects', 'Unreal Engine 5', 'OctaneRender']),
      category: 'motion_3d',
      portfolio_links: JSON.stringify(['https://behance.net/alexmotion', 'https://artstation.com/alexmotion']),
      total_views: 45200,
      total_quotes: 18,
      response_rate: '99%'
    },
    {
      user_id: elena.id,
      tagline: 'High-Retention Video Editing & Motion Graphics',
      software_skills: JSON.stringify(['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut Pro']),
      category: 'video_editing',
      portfolio_links: JSON.stringify(['https://youtube.com/@elenacuts', 'https://vimeo.com/elenacuts']),
      total_views: 89400,
      total_quotes: 34,
      response_rate: '100%'
    },
    {
      user_id: marcus.id,
      tagline: 'Interactive Framer Websites & Product UI Systems',
      software_skills: JSON.stringify(['Figma', 'Framer', 'Webflow', 'Spline 3D', 'Tailwind CSS']),
      category: 'ui_ux',
      portfolio_links: JSON.stringify(['https://dribbble.com/marcusui', 'https://framer.com/@marcus']),
      total_views: 31200,
      total_quotes: 22,
      response_rate: '96%'
    },
    {
      user_id: sofia.id,
      tagline: 'Relatable UGC Videos That Convert Cold Traffic',
      software_skills: JSON.stringify(['CapCut', 'Premiere Pro', 'Lightroom', 'TikTok Creative Center']),
      category: 'ugc',
      portfolio_links: JSON.stringify(['https://tiktok.com/@sofiaugc']),
      total_views: 64100,
      total_quotes: 41,
      response_rate: '97%'
    }
  ];

  for (const p of profilesData) {
    await run(
      `INSERT INTO creator_profiles (user_id, tagline, software_skills, category, portfolio_links, total_views, total_quotes, response_rate)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [p.user_id, p.tagline, p.software_skills, p.category, p.portfolio_links, p.total_views, p.total_quotes, p.response_rate]
    );
  }

  // 3. Seed High Quality Video Reels
  // Using public high performance HTML5 video URLs suitable for vertical video playback
  const reelsData = [
    {
      creator_id: alex.id,
      title: 'Neon Cyberpunk 3D Workflow - Cinema4D + Octane',
      description: 'Behind the scenes time-lapse of a futuristic city loop render built for an electronic music festival visual hook.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-in-dark-room-41562-large.mp4',
      thumbnail_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
      category: 'motion_3d',
      software_tools: JSON.stringify(['Cinema4D', 'OctaneRender', 'After Effects']),
      duration: '0:24',
      likes_count: 1420,
      bookmarks_count: 312,
      views_count: 18500,
      is_promoted: 1
    },
    {
      creator_id: elena.id,
      title: 'Before vs After: High Retention YouTube & Reel Pacing',
      description: 'How I transformed flat A-roll footage into a dynamic 60-second viral breakdown with sound design and speed ramps.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-woman-working-on-her-laptop-in-a-coffee-shop-42750-large.mp4',
      thumbnail_url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
      category: 'video_editing',
      software_tools: JSON.stringify(['Premiere Pro', 'After Effects']),
      duration: '0:45',
      likes_count: 2890,
      bookmarks_count: 854,
      views_count: 42100,
      is_promoted: 0
    },
    {
      creator_id: marcus.id,
      title: 'Framer 3D Micro-interactions & Smooth Scroll UI',
      description: 'Breakdown of an interactive SaaS landing page built with Framer & Spline 3D. 60fps animations with zero bloat.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-laptop-keyboard-41703-large.mp4',
      thumbnail_url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
      category: 'ui_ux',
      software_tools: JSON.stringify(['Figma', 'Framer', 'Spline 3D']),
      duration: '0:35',
      likes_count: 980,
      bookmarks_count: 410,
      views_count: 15300,
      is_promoted: 1
    },
    {
      creator_id: sofia.id,
      title: 'D2C Skincare UGC Ad Creative - 4.2x ROAS Hook',
      description: 'Pattern-interrupt UGC hook designed for TikTok & Reels ad campaigns. Generated $120k in direct sales.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-modelling-in-a-studio-setting-42732-large.mp4',
      thumbnail_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
      category: 'ugc',
      software_tools: JSON.stringify(['CapCut Pro', 'Lightroom']),
      duration: '0:30',
      likes_count: 3100,
      bookmarks_count: 920,
      views_count: 51200,
      is_promoted: 0
    },
    {
      creator_id: alex.id,
      title: 'Unreal Engine 5 Photoreal Environment Showcase',
      description: 'Real-time lighting & Nanite foliage breakdown for a luxury brand commercial pitch.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-41559-large.mp4',
      thumbnail_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      category: 'motion_3d',
      software_tools: JSON.stringify(['Unreal Engine 5', 'Blender']),
      duration: '0:40',
      likes_count: 1840,
      bookmarks_count: 520,
      views_count: 26700,
      is_promoted: 0
    }
  ];

  const createdReels = [];
  for (const r of reelsData) {
    const res = await run(
      `INSERT INTO reels (creator_id, title, description, video_url, thumbnail_url, category, software_tools, duration, likes_count, bookmarks_count, views_count, is_promoted)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        r.creator_id,
        r.title,
        r.description,
        r.video_url,
        r.thumbnail_url,
        r.category,
        r.software_tools,
        r.duration,
        r.likes_count,
        r.bookmarks_count,
        r.views_count,
        r.is_promoted
      ]
    );
    createdReels.push({ id: res.id, ...r });
  }

  // 4. Conversations & Messages
  const convRes = await run(
    `INSERT INTO conversations (client_id, creator_id, last_message) VALUES (?, ?, ?)`,
    [david.id, alex.id, 'Hey Alex, we love your 3D motion work! Are you available for a 2-week campaign project?']
  );

  await run(
    `INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)`,
    [convRes.id, david.id, 'Hey Alex, we love your 3D motion work! Are you available for a 2-week campaign project?']
  );
  await run(
    `INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)`,
    [convRes.id, alex.id, 'Thanks David! Yes I am currently taking on new projects for next month. What scope do you have in mind?']
  );

  // 5. Quote Requests
  await run(
    `INSERT INTO quote_requests (client_id, creator_id, reel_id, project_title, service_category, budget_range, timeline, scope_description, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      david.id,
      alex.id,
      createdReels[0].id,
      'Product Launch 3D Teaser Video',
      'motion_3d',
      '$2,000 - $5,000',
      '2 Weeks',
      'We need a 30-second futuristic 3D product animation teaser for our upcoming hardware launch.',
      'NEGOTIATING'
    ]
  );

  await run(
    `INSERT INTO quote_requests (client_id, creator_id, reel_id, project_title, service_category, budget_range, timeline, scope_description, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      sarah.id,
      elena.id,
      createdReels[1].id,
      'Batch 10 TikTok / Reel Edits',
      'video_editing',
      '$1,000 - $2,500',
      '1 Week',
      'Need 10 short-form video edits with custom captions, sound effects, and fast-paced hook editing.',
      'ACCEPTED'
    ]
  );

  // 6. Subscriptions
  await run(
    `INSERT INTO subscriptions (user_id, plan_type, price_monthly) VALUES (?, ?, ?)`,
    [alex.id, 'GIGO_PRO', 15.00]
  );
  await run(
    `INSERT INTO subscriptions (user_id, plan_type, price_monthly) VALUES (?, ?, ?)`,
    [david.id, 'RECRUITER_AGENCY', 79.00]
  );

  // 7. Promoted Campaigns
  await run(
    `INSERT INTO promoted_campaigns (creator_id, reel_id, target_category, daily_budget, total_spent, impressions, clicks)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [alex.id, createdReels[0].id, 'motion_3d', 10.00, 45.00, 3200, 142]
  );

  console.log('✅ GIGO database seeding completed successfully!');
}

if (require.main === module) {
  seed().then(() => process.exit(0)).catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
  });
}

module.exports = seed;
