const express = require('express');
const router = express.Router();
const { all, get, run } = require('../db');
const { authenticateToken } = require('../middleware/authMiddleware');

// Get quotes for logged in user (sent or received)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const quotes = await all(
      `SELECT quote_requests.*,
              client.name as client_name, client.email as client_email, client.avatar as client_avatar,
              creator.name as creator_name, creator.email as creator_email, creator.avatar as creator_avatar,
              reels.title as reel_title, reels.thumbnail_url as reel_thumbnail
       FROM quote_requests
       JOIN users client ON quote_requests.client_id = client.id
       JOIN users creator ON quote_requests.creator_id = creator.id
       LEFT JOIN reels ON quote_requests.reel_id = reels.id
       WHERE quote_requests.client_id = ? OR quote_requests.creator_id = ?
       ORDER BY quote_requests.created_at DESC`,
      [userId, userId]
    );

    res.json({ quotes });
  } catch (err) {
    console.error('Error fetching quotes:', err);
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
});

// Submit a new quote request to a creator
router.post('/', authenticateToken, async (req, res) => {
  try {
    const clientId = req.user.id;
    const { creator_id, reel_id, project_title, service_category, budget_range, timeline, scope_description } = req.body;

    if (!creator_id || !project_title || !budget_range || !timeline || !scope_description) {
      return res.status(400).json({ error: 'Creator, project title, budget range, timeline, and scope description are required' });
    }

    const result = await run(
      `INSERT INTO quote_requests (client_id, creator_id, reel_id, project_title, service_category, budget_range, timeline, scope_description, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')`,
      [clientId, creator_id, reel_id || null, project_title, service_category || 'general', budget_range, timeline, scope_description]
    );

    // Update creator stats
    await run(`UPDATE creator_profiles SET total_quotes = total_quotes + 1 WHERE user_id = ?`, [creator_id]);

    // Also auto-start or update DM conversation
    let conv = await get(`SELECT id FROM conversations WHERE client_id = ? AND creator_id = ?`, [clientId, creator_id]);
    if (!conv) {
      const newConv = await run(
        `INSERT INTO conversations (client_id, creator_id, last_message) VALUES (?, ?, ?)`,
        [clientId, creator_id, `Submitted Quote Request: ${project_title}`]
      );
      conv = { id: newConv.id };
    }

    await run(
      `INSERT INTO messages (conversation_id, sender_id, content, quote_id) VALUES (?, ?, ?, ?)`,
      [conv.id, clientId, `📋 **New Quote Request Submitted**\n\n**Project:** ${project_title}\n**Budget:** ${budget_range}\n**Timeline:** ${timeline}\n\n*Scope:* ${scope_description}`, result.id]
    );

    await run(
      `UPDATE conversations SET last_message = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [`New Quote: ${project_title}`, conv.id]
    );

    const createdQuote = await get(`SELECT * FROM quote_requests WHERE id = ?`, [result.id]);

    res.status(201).json({
      message: 'Quote request submitted successfully',
      quote: createdQuote
    });
  } catch (err) {
    console.error('Error submitting quote request:', err);
    res.status(500).json({ error: 'Failed to submit quote request' });
  }
});

// Update Quote Status (ACCEPTED, DECLINED, NEGOTIATING)
router.patch('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    const quoteId = req.params.id;

    if (!['PENDING', 'ACCEPTED', 'DECLINED', 'NEGOTIATING'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    await run(`UPDATE quote_requests SET status = ? WHERE id = ?`, [status, quoteId]);
    const updated = await get(`SELECT * FROM quote_requests WHERE id = ?`, [quoteId]);

    res.json({ message: `Quote status updated to ${status}`, quote: updated });
  } catch (err) {
    console.error('Error updating quote status:', err);
    res.status(500).json({ error: 'Failed to update quote status' });
  }
});

module.exports = router;
