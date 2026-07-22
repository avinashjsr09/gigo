const test = require('node:test');
const assert = require('node:assert');
const supertest = require('supertest');
const app = require('../src/app');
const seed = require('../src/db/seed');

test.before(async () => {
  // Re-seed DB before tests
  await seed();
});

test('GET /api/reels should return vertical video reels list', async () => {
  const response = await supertest(app).get('/api/reels');
  assert.strictEqual(response.status, 200);
  assert.strictEqual(Array.isArray(response.body.reels), true);
  assert.ok(response.body.reels.length > 0);
  assert.ok(response.body.reels[0].video_url);
  assert.ok(response.body.reels[0].creator_name);
});

test('GET /api/reels with category filter should return filtered reels', async () => {
  const response = await supertest(app).get('/api/reels?category=motion_3d');
  assert.strictEqual(response.status, 200);
  assert.strictEqual(Array.isArray(response.body.reels), true);
  for (const r of response.body.reels) {
    assert.strictEqual(r.category, 'motion_3d');
  }
});

test('GET /api/creators should search & return creator profiles', async () => {
  const response = await supertest(app).get('/api/creators');
  assert.strictEqual(response.status, 200);
  assert.strictEqual(Array.isArray(response.body.creators), true);
  assert.ok(response.body.creators.length > 0);
  assert.ok(response.body.creators[0].software_skills);
});

test('GET /api/creators/:id should return verified creator profile with reels', async () => {
  const creatorsRes = await supertest(app).get('/api/creators');
  const creatorId = creatorsRes.body.creators[0].id;

  const profileRes = await supertest(app).get(`/api/creators/${creatorId}`);
  assert.strictEqual(profileRes.status, 200);
  assert.ok(profileRes.body.creator.name);
  assert.strictEqual(Array.isArray(profileRes.body.creator.reels), true);
});

test('User registration and authentication workflow', async () => {
  const regRes = await supertest(app).post('/api/auth/register').send({
    name: 'Test Creative Director',
    email: 'test@creator.com',
    password: 'password123',
    role: 'CREATOR',
    category: 'ui_ux',
    tagline: 'Test UI Designer',
    software_skills: ['Framer', 'Figma']
  });

  assert.strictEqual(regRes.status, 201);
  assert.ok(regRes.body.token);

  const loginRes = await supertest(app).post('/api/auth/login').send({
    email: 'test@creator.com',
    password: 'password123'
  });

  assert.strictEqual(loginRes.status, 200);
  assert.ok(loginRes.body.token);
});

test('GET /api/monetization/plans should return GIGO Pro and Recruiter plans', async () => {
  const response = await supertest(app).get('/api/monetization/plans');
  assert.strictEqual(response.status, 200);
  assert.ok(response.body.gigoPro);
  assert.strictEqual(Array.isArray(response.body.recruiterPlans), true);
});
