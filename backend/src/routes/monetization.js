const express = require('express');
const router = express.Router();
const { all, get, run } = require('../db');
const { authenticateToken } = require('../middleware/authMiddleware');

// Get current subscriptions & plans info
router.get('/plans', async (req, res) => {
  res.json({
    gigoPro: {
      name: 'GIGO Pro (Creator Plan)',
      price: '$9/month',
      features: [
        'Verified Creator Checkmark Badge',
        'Custom Bio & Portfolio External Links',
        'Advanced Viewer & Conversion Analytics',
        'Top Feed Prioritization'
      ]
    },
    recruiterPlans: [
      {
        id: 'STARTER',
        name: 'Recruiter Starter',
        price: '$19/month',
        features: ['5 Direct Messages / day', 'Standard Creative Search', 'Save Candidates']
      },
      {
        id: 'BUSINESS',
        name: 'Recruiter Business',
        price: '$49/month',
        features: ['Unlimited Direct Messages', 'Advanced Skill & Tool Filters', 'Shortlist Export']
      },
      {
        id: 'AGENCY',
        name: 'Agency VIP',
        price: '$79/month',
        features: ['Priority Job Broadcast', 'Dedicated Account Manager', 'Multi-seat Access']
      }
    ]
  });
});

// Upgrade / Purchase Subscription (GIGO Pro or Recruiter Plan)
router.post('/subscribe', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { plan_type, price_monthly } = req.body;

    if (!plan_type) {
      return res.status(400).json({ error: 'plan_type is required' });
    }

    if (plan_type === 'GIGO_PRO') {
      await run(`UPDATE users SET gigo_pro_active = 1, is_verified = 1 WHERE id = ?`, [userId]);
    } else if (plan_type.startsWith('RECRUITER_')) {
      const planName = plan_type.replace('RECRUITER_', '');
      await run(`UPDATE users SET recruiter_plan = ? WHERE id = ?`, [planName, userId]);
    }

    const subRes = await run(
      `INSERT INTO subscriptions (user_id, plan_type, price_monthly, status) VALUES (?, ?, ?, 'ACTIVE')`,
      [userId, plan_type, price_monthly || 15.00]
    );

    const updatedUser = await get(
      `SELECT id, name, email, role, is_verified, gigo_pro_active, recruiter_plan FROM users WHERE id = ?`,
      [userId]
    );

    res.status(201).json({
      message: `Successfully subscribed to ${plan_type}!`,
      user: updatedUser,
      subscriptionId: subRes.id
    });
  } catch (err) {
    console.error('Error processing subscription:', err);
    res.status(500).json({ error: 'Failed to process subscription' });
  }
});

// Create Promoted Reel Campaign (Self-serve In-Feed Ads)
router.post('/promoted', authenticateToken, async (req, res) => {
  try {
    const creatorId = req.user.id;
    const { reel_id, target_category, daily_budget } = req.body;

    if (!reel_id || !daily_budget) {
      return res.status(400).json({ error: 'reel_id and daily_budget are required' });
    }

    // Mark reel as promoted
    await run(`UPDATE reels SET is_promoted = 1 WHERE id = ? AND creator_id = ?`, [reel_id, creatorId]);

    const result = await run(
      `INSERT INTO promoted_campaigns (creator_id, reel_id, target_category, daily_budget, total_spent, impressions, clicks, status)
       VALUES (?, ?, ?, ?, 0.0, 0, 0, 'ACTIVE')`,
      [creatorId, reel_id, target_category || 'all', daily_budget]
    );

    const campaign = await get(`SELECT * FROM promoted_campaigns WHERE id = ?`, [result.id]);

    res.status(201).json({
      message: 'Promoted Reel Campaign launched successfully!',
      campaign
    });
  } catch (err) {
    console.error('Error creating promoted reel campaign:', err);
    res.status(500).json({ error: 'Failed to launch promoted campaign' });
  }
});

// List Promoted Campaigns for Creator
router.get('/promoted', authenticateToken, async (req, res) => {
  try {
    const campaigns = await all(
      `SELECT promoted_campaigns.*, reels.title as reel_title, reels.thumbnail_url
       FROM promoted_campaigns
       JOIN reels ON promoted_campaigns.reel_id = reels.id
       WHERE promoted_campaigns.creator_id = ?
       ORDER BY promoted_campaigns.created_at DESC`,
      [req.user.id]
    );

    res.json({ campaigns });
  } catch (err) {
    console.error('Error fetching campaigns:', err);
    res.status(500).json({ error: 'Failed to fetch promoted campaigns' });
  }
});

module.exports = router;
