const express = require('express');
const router = express.Router();
const { all, get, run } = require('../db');
const { authenticateToken } = require('../middleware/authMiddleware');

// Get all conversations for current logged-in user
router.get('/conversations', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const conversations = await all(
      `SELECT conversations.id as conversation_id, conversations.last_message, conversations.updated_at,
              client.id as client_id, client.name as client_name, client.avatar as client_avatar,
              creator.id as creator_id, creator.name as creator_name, creator.avatar as creator_avatar, creator.is_verified
       FROM conversations
       JOIN users client ON conversations.client_id = client.id
       JOIN users creator ON conversations.creator_id = creator.id
       WHERE conversations.client_id = ? OR conversations.creator_id = ?
       ORDER BY conversations.updated_at DESC`,
      [userId, userId]
    );

    res.json({ conversations });
  } catch (err) {
    console.error('Error fetching conversations:', err);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// Get or create conversation with a specific creator/client
router.post('/conversations', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetUserId, initialMessage } = req.body;

    if (!targetUserId) {
      return res.status(400).json({ error: 'targetUserId is required' });
    }

    // Determine who is client and who is creator
    const targetUser = await get(`SELECT id, role FROM users WHERE id = ?`, [targetUserId]);
    if (!targetUser) {
      return res.status(404).json({ error: 'Target user not found' });
    }

    let clientId = userId;
    let creatorId = targetUserId;
    if (targetUser.role === 'CLIENT' || targetUser.role === 'AGENCY') {
      clientId = targetUserId;
      creatorId = userId;
    }

    let conversation = await get(
      `SELECT id FROM conversations WHERE client_id = ? AND creator_id = ?`,
      [clientId, creatorId]
    );

    if (!conversation) {
      const resConv = await run(
        `INSERT INTO conversations (client_id, creator_id, last_message) VALUES (?, ?, ?)`,
        [clientId, creatorId, initialMessage || 'Direct inquiry started']
      );
      conversation = { id: resConv.id };
    }

    if (initialMessage) {
      await run(
        `INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)`,
        [conversation.id, userId, initialMessage]
      );
      await run(
        `UPDATE conversations SET last_message = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [initialMessage, conversation.id]
      );
    }

    res.status(201).json({ conversationId: conversation.id });
  } catch (err) {
    console.error('Error initiating conversation:', err);
    res.status(500).json({ error: 'Failed to start conversation' });
  }
});

// Get messages for a specific conversation
router.get('/conversations/:id', authenticateToken, async (req, res) => {
  try {
    const conversationId = req.params.id;

    const messages = await all(
      `SELECT messages.*, users.name as sender_name, users.avatar as sender_avatar
       FROM messages
       JOIN users ON messages.sender_id = users.id
       WHERE messages.conversation_id = ?
       ORDER BY messages.created_at ASC`,
      [conversationId]
    );

    res.json({ messages });
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Send a message in conversation
router.post('/conversations/:id/messages', authenticateToken, async (req, res) => {
  try {
    const conversationId = req.params.id;
    const { content, quoteId } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Message content is required' });
    }

    const result = await run(
      `INSERT INTO messages (conversation_id, sender_id, content, quote_id) VALUES (?, ?, ?, ?)`,
      [conversationId, req.user.id, content, quoteId || null]
    );

    await run(
      `UPDATE conversations SET last_message = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [content, conversationId]
    );

    const newMessage = await get(
      `SELECT messages.*, users.name as sender_name, users.avatar as sender_avatar
       FROM messages JOIN users ON messages.sender_id = users.id WHERE messages.id = ?`,
      [result.id]
    );

    res.status(201).json({ message: newMessage });
  } catch (err) {
    console.error('Error sending message:', err);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

module.exports = router;
