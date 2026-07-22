const express = require('express');
const router = express.Router();
const { all, get, run } = require('../db');
const { authenticateToken } = require('../middleware/authMiddleware');

// Get Reel Feed (with category filter, search query, tool filter, pagination)
router.get('/', async (req, res) => {
  try {
    const { category, search, tool, promotedOnly, limit = 20, offset = 0 } = req.query;

    let sql = `
      SELECT reels.*, users.name as creator_name, users.avatar as creator_avatar, users.is_verified, users.gigo_pro_active, users.location as creator_location,
             creator_profiles.tagline as creator_tagline, creator_profiles.software_skills as creator_skills, creator_profiles.response_rate
      FROM reels
      JOIN users ON reels.creator_id = users.id
      LEFT JOIN creator_profiles ON users.id = creator_profiles.user_id
      WHERE 1=1
    `;
    const params = [];

    if (category && category !== 'all') {
      sql += ` AND reels.category = ?`;
      params.push(category);
    }

    if (search) {
      sql += ` AND (reels.title LIKE ? OR reels.description LIKE ? OR users.name LIKE ?)`;
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    if (tool) {
      sql += ` AND reels.software_tools LIKE ?`;
      params.push(`%${tool}%`);
    }

    if (promotedOnly === 'true') {
      sql += ` AND reels.is_promoted = 1`;
    }

    sql += ` ORDER BY reels.is_promoted DESC, reels.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const reels = await all(sql, params);

    // Parse JSON fields
    const parsedReels = reels.map(r => ({
      ...r,
      software_tools: r.software_tools ? JSON.parse(r.software_tools) : [],
      creator_skills: r.creator_skills ? JSON.parse(r.creator_skills) : []
    }));

    res.json({ reels: parsedReels });
  } catch (err) {
    console.error('Error fetching reels:', err);
    res.status(500).json({ error: 'Failed to fetch reels' });
  }
});

// Get single Reel by ID
router.get('/:id', async (req, res) => {
  try {
    const reel = await get(
      `SELECT reels.*, users.name as creator_name, users.avatar as creator_avatar, users.is_verified, users.gigo_pro_active, users.bio as creator_bio, users.rate_hourly, users.rate_project,
              creator_profiles.tagline as creator_tagline, creator_profiles.software_skills as creator_skills, creator_profiles.response_rate
       FROM reels
       JOIN users ON reels.creator_id = users.id
       LEFT JOIN creator_profiles ON users.id = creator_profiles.user_id
       WHERE reels.id = ?`,
      [req.params.id]
    );

    if (!reel) {
      return res.status(404).json({ error: 'Reel not found' });
    }

    // Increment view count
    await run(`UPDATE reels SET views_count = views_count + 1 WHERE id = ?`, [req.params.id]);

    res.json({
      reel: {
        ...reel,
        software_tools: reel.software_tools ? JSON.parse(reel.software_tools) : [],
        creator_skills: reel.creator_skills ? JSON.parse(reel.creator_skills) : []
      }
    });
  } catch (err) {
    console.error('Error fetching reel details:', err);
    res.status(500).json({ error: 'Failed to fetch reel' });
  }
});

// Post a new Reel (Creators)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description, video_url, thumbnail_url, category, software_tools, duration } = req.body;

    if (!title || !video_url || !category) {
      return res.status(400).json({ error: 'Title, video_url, and category are required' });
    }

    const toolsJson = JSON.stringify(software_tools || []);
    const defaultThumb = thumbnail_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80';

    const result = await run(
      `INSERT INTO reels (creator_id, title, description, video_url, thumbnail_url, category, software_tools, duration)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, title, description || '', video_url, defaultThumb, category, toolsJson, duration || '0:30']
    );

    const newReel = await get(`SELECT * FROM reels WHERE id = ?`, [result.id]);

    res.status(201).json({
      message: 'Reel published successfully',
      reel: {
        ...newReel,
        software_tools: JSON.parse(newReel.software_tools || '[]')
      }
    });
  } catch (err) {
    console.error('Error publishing reel:', err);
    res.status(500).json({ error: 'Failed to publish reel' });
  }
});

// Toggle Like on Reel
router.post('/:id/like', authenticateToken, async (req, res) => {
  try {
    const reelId = req.params.id;
    const userId = req.user.id;

    const existing = await get(`SELECT id FROM reel_likes WHERE reel_id = ? AND user_id = ?`, [reelId, userId]);

    if (existing) {
      await run(`DELETE FROM reel_likes WHERE id = ?`, [existing.id]);
      await run(`UPDATE reels SET likes_count = MAX(0, likes_count - 1) WHERE id = ?`, [reelId]);
      res.json({ liked: false, message: 'Unliked reel' });
    } else {
      await run(`INSERT INTO reel_likes (reel_id, user_id) VALUES (?, ?)`, [reelId, userId]);
      await run(`UPDATE reels SET likes_count = likes_count + 1 WHERE id = ?`, [reelId]);
      res.json({ liked: true, message: 'Liked reel' });
    }
  } catch (err) {
    console.error('Error toggling reel like:', err);
    res.status(500).json({ error: 'Failed to like/unlike reel' });
  }
});

// Toggle Bookmark on Reel
router.post('/:id/bookmark', authenticateToken, async (req, res) => {
  try {
    const reelId = req.params.id;
    const userId = req.user.id;

    const existing = await get(`SELECT id FROM reel_bookmarks WHERE reel_id = ? AND user_id = ?`, [reelId, userId]);

    if (existing) {
      await run(`DELETE FROM reel_bookmarks WHERE id = ?`, [existing.id]);
      await run(`UPDATE reels SET bookmarks_count = MAX(0, bookmarks_count - 1) WHERE id = ?`, [reelId]);
      res.json({ bookmarked: false, message: 'Removed bookmark' });
    } else {
      await run(`INSERT INTO reel_bookmarks (reel_id, user_id) VALUES (?, ?)`, [reelId, userId]);
      await run(`UPDATE reels SET bookmarks_count = bookmarks_count + 1 WHERE id = ?`, [reelId]);
      res.json({ bookmarked: true, message: 'Bookmarked reel' });
    }
  } catch (err) {
    console.error('Error toggling reel bookmark:', err);
    res.status(500).json({ error: 'Failed to bookmark reel' });
  }
});

module.exports = router;
