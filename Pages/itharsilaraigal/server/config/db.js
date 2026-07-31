import pg from 'pg';
import dotenv from 'dotenv';
import { initialDataset } from '../seed/seedData.js';

dotenv.config();

const { Pool } = pg;

// PostgreSQL connection config
const isPgConfigured = Boolean(
  process.env.PGHOST || 
  process.env.DATABASE_URL || 
  process.env.POSTGRES_URL
);

let pool = null;
let usePg = false;

if (isPgConfigured) {
  try {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    pool = new Pool(
      connectionString
        ? { connectionString, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false }
        : {
            host: process.env.PGHOST || 'localhost',
            user: process.env.PGUSER || 'postgres',
            password: process.env.PGPASSWORD || 'postgres',
            database: process.env.PGDATABASE || 'equix_db',
            port: Number(process.env.PGPORT) || 5432,
          }
    );
    usePg = true;
    console.log('[EquiX DB] Connecting to PostgreSQL database...');
  } catch (err) {
    console.warn('[EquiX DB] PostgreSQL pool initialization fallback to memory store:', err.message);
    usePg = false;
  }
} else {
  console.log('[EquiX DB] Running with In-Memory PostgreSQL Data Engine (Ready for PG Connection)');
}

// Database helper functions
export const query = async (text, params) => {
  if (usePg && pool) {
    try {
      return await pool.query(text, params);
    } catch (err) {
      console.warn('[EquiX DB] Query error, falling back to memory engine:', err.message);
    }
  }
  return null;
};

// Getter functions for API routes
export const db = {
  getCourses: async () => initialDataset.courses,
  getFormulas: async () => initialDataset.formulas,
  getMathematicians: async () => initialDataset.mathematicians,
  getQuotes: async () => initialDataset.quotes,
  getGallery: async () => initialDataset.gallery,
  getStats: async () => initialDataset.stats,
  getTestimonials: async () => initialDataset.testimonials,
  getAchievementProfile: async () => initialDataset.achievements.profile,
  getAchievementStats: async () => initialDataset.achievements.stats,
  getAchievementTimeline: async () => initialDataset.achievements.timeline,
  getCertificates: async () => initialDataset.achievements.certificates,
  getBadges: async () => initialDataset.achievements.badges,
  getLeaderboard: async () => initialDataset.achievements.leaderboard,
  getAnalytics: async () => initialDataset.achievements.analytics,
  getGoals: async () => initialDataset.achievements.goals,
};
