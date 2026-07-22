const express = require('express');
const router = express.Router();
const { all, get, run } = require('../db');

// List Creators with search filters
router.get('/', async (req, res) => {
  try {
    const { category, search, tool, minRate, maxRate, verifiedOnly, gigoProOnly, limit = 20, offset = 0 } = req.query;

    let sql = `
      SELECT users.id, users.name, users.avatar, users.bio, users.location, users.rate_hourly, users.rate_project,
             users.is_verified, users.gigo_pro_active, users.custom_link,
             creator_profiles.tagline, creator_profiles.software_skills, creator_profiles.category,
             creator_profiles.total_views, creator_profiles.total_quotes, creator_profiles.response_rate
      FROM users
      JOIN creator_profiles ON users.id = creator_profiles.user_id
      WHERE users.role = 'CREATOR'
    `;
    const params = [];

    if (category && category !== 'all') {
      sql += ` AND creator_profiles.category = ?`;
      params.push(category);
    }

    if (search) {
      sql += ` AND (users.name LIKE ? OR users.bio LIKE ? OR creator_profiles.tagline LIKE ?)`;
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    if (tool) {
      sql += ` AND creator_profiles.software_skills LIKE ?`;
      params.push(`%${tool}%`);
    }

    if (minRate) {
      sql += ` AND users.rate_hourly >= ?`;
      params.push(parseFloat(minRate));
    }

    if (maxRate) {
      sql += ` AND users.rate_hourly <= ?`;
      params.push(parseFloat(maxRate));
    }

    if (verifiedOnly === 'true') {
      sql += ` AND users.is_verified = 1`;
    }

    if (gigoProOnly === 'true') {
      sql += ` AND users.gigo_pro_active = 1`;
    }

    sql += ` ORDER BY users.gigo_pro_active DESC, users.is_verified DESC, creator_profiles.total_views DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const creators = await all(sql, params);

    const parsedCreators = creators.map(c => ({
      ...c,
      software_skills: c.software_skills ? JSON.parse(c.software_skills) : []
    }));

    res.json({ creators: parsedCreators });
  } catch (err) {
    console.error('Error searching creators:', err);
    res.status(500).json({ error: 'Failed to search creators' });
  }
});

// Get Verified Creator Profile Page details (with reels grid and proof of work)
router.get('/:id', async (req, res) => {
  try {
    const creatorId = req.params.id;

    const user = await get(
      `SELECT users.id, users.name, users.avatar, users.bio, users.location, users.rate_hourly, users.rate_project,
              users.is_verified, users.gigo_pro_active, users.custom_link, users.email,
              creator_profiles.tagline, creator_profiles.software_skills, creator_profiles.category,
              creator_profiles.portfolio_links, creator_profiles.total_views, creator_profiles.total_quotes, creator_profiles.response_rate
       FROM users
       LEFT JOIN creator_profiles ON users.id = creator_profiles.user_id
       WHERE users.id = ?`,
      [creatorId]
    );

    if (!user) {
      return res.status(404).json({ error: 'Creator not found' });
    }

    // Fetch creator's reels
    const reels = await all(
      `SELECT * FROM reels WHERE creator_id = ? ORDER BY created_at DESC`,
      [creatorId]
    );

    const parsedReels = reels.map(r => ({
      ...r,
      software_tools: r.software_tools ? JSON.parse(r.software_tools) : []
    }));

    res.json({
      creator: {
        ...user,
        software_skills: user.software_skills ? JSON.parse(user.software_skills) : [],
        portfolio_links: user.portfolio_links ? JSON.parse(user.portfolio_links) : [],
        reels: parsedReels
      }
    });
  } catch (err) {
    console.error('Error fetching creator profile:', err);
    res.status(500).json({ error: 'Failed to fetch creator profile' });
  }
});

module.exports = router;
