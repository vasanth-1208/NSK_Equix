import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/courses', async (req, res) => {
  try {
    const data = await db.getCourses();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/formulas', async (req, res) => {
  try {
    const data = await db.getFormulas();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/mathematicians', async (req, res) => {
  try {
    const data = await db.getMathematicians();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/quotes', async (req, res) => {
  try {
    const data = await db.getQuotes();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/gallery', async (req, res) => {
  try {
    const data = await db.getGallery();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const data = await db.getStats();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/testimonials', async (req, res) => {
  try {
    const data = await db.getTestimonials();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Achievements API endpoints
app.get('/api/achievements/profile', async (req, res) => {
  try {
    const data = await db.getAchievementProfile();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/achievements/stats', async (req, res) => {
  try {
    const data = await db.getAchievementStats();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/achievements/timeline', async (req, res) => {
  try {
    const data = await db.getAchievementTimeline();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/achievements/certificates', async (req, res) => {
  try {
    const data = await db.getCertificates();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/achievements/badges', async (req, res) => {
  try {
    const data = await db.getBadges();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/achievements/leaderboard', async (req, res) => {
  try {
    const data = await db.getLeaderboard();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/achievements/analytics', async (req, res) => {
  try {
    const data = await db.getAnalytics();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/achievements/goals', async (req, res) => {
  try {
    const data = await db.getGoals();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'EquiX Mathematics API', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`[EquiX Express Server] API running on http://localhost:${PORT}`);
});
