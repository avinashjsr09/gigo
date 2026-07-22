const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { run, get } = require('../db');
const { JWT_SECRET } = require('../middleware/authMiddleware');

// Register User
async function register(req, res) {
  try {
    const { name, email, phone, password, role, bio, location, rate_hourly, rate_project, avatar, category, tagline, software_skills } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const userRole = role || 'CREATOR';

    const existingUser = await get(`SELECT id FROM users WHERE email = ?`, [email.toLowerCase().trim()]);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const defaultAvatar = avatar || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80`;

    const result = await run(
      `INSERT INTO users (name, email, phone, password, role, avatar, bio, location, rate_hourly, rate_project, is_approved)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [name, email.toLowerCase().trim(), phone || '', hashedPassword, userRole, defaultAvatar, bio || '', location || 'Remote', rate_hourly || 50, rate_project || 500]
    );

    const userId = result.id;

    if (userRole === 'CREATOR') {
      await run(
        `INSERT INTO creator_profiles (user_id, tagline, software_skills, category, portfolio_links)
         VALUES (?, ?, ?, ?, ?)`,
        [
          userId,
          tagline || `${name} Creative Portfolio`,
          JSON.stringify(software_skills || ['After Effects', 'Premiere Pro']),
          category || 'video_editing',
          JSON.stringify([])
        ]
      );
    }

    const user = await get(
      `SELECT id, name, email, phone, role, avatar, bio, location, rate_hourly, rate_project, is_verified, gigo_pro_active, recruiter_plan, custom_link
       FROM users WHERE id = ?`,
      [userId]
    );

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
}

// Login User
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await get(
      `SELECT users.*, creator_profiles.tagline, creator_profiles.software_skills, creator_profiles.category as creator_category
       FROM users LEFT JOIN creator_profiles ON users.id = creator_profiles.user_id
       WHERE users.email = ?`,
      [email.toLowerCase().trim()]
    );

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password: _, ...userData } = user;

    res.json({
      message: 'Login successful',
      token,
      user: userData
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to log in' });
  }
}

// Get current user profile
async function me(req, res) {
  try {
    const user = await get(
      `SELECT users.id, users.name, users.email, users.phone, users.role, users.avatar, users.bio, users.location,
              users.rate_hourly, users.rate_project, users.is_verified, users.gigo_pro_active, users.recruiter_plan, users.custom_link,
              creator_profiles.tagline, creator_profiles.software_skills, creator_profiles.category as creator_category, creator_profiles.response_rate
       FROM users LEFT JOIN creator_profiles ON users.id = creator_profiles.user_id
       WHERE users.id = ?`,
      [req.user.id]
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
}

module.exports = {
  register,
  login,
  me
};
