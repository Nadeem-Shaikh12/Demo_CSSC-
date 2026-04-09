// Vercel serverless entry point — proxies all /api/* requests to quiz_backend
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');

// ── Disable Buffering Globally (CRITICAL for Serverless) ───────
mongoose.set('bufferCommands', false);
mongoose.set('bufferTimeoutMS', 5000); // Fail faster if blocked

// Load routes AFTER disabling buffering to ensure models inherit settings
const quizRoutes  = require('../quiz_backend/routes/quizRoutes');
const adminRoutes = require('../quiz_backend/routes/adminRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Debug endpoint - exposes env state for diagnostics
app.get('/api/debug', (req, res) => {
  const uri = process.env.MONGODB_URI || '';
  res.json({
    hasMongoURI: !!uri,
    uriPrefix: uri ? uri.substring(0, 30) + '...' : 'NOT SET',
    readyState: mongoose.connection.readyState,
    readyStateDesc: ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState],
    nodeEnv: process.env.NODE_ENV,
    vercel: process.env.VERCEL,
  });
});

app.use('/api/quiz',  quizRoutes);
app.use('/api/admin', adminRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Not found: ${req.method} ${req.url}` });
});

// Error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ success: false, message: err.message });
});

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) return cached.conn;

  let uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>')) {
    if (!cached.promise) {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      cached.promise = MongoMemoryServer.create().then(async (mem) => {
        uri = mem.getUri();
        const m = await mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 5000 });
        const { seedData } = require('../quiz_backend/seed');
        await seedData();
        return m;
      });
    }
    cached.conn = await cached.promise;
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 5000 }).then(m => m);
  }
  
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
  return cached.conn;
};

// Vercel serverless handler
module.exports = async (req, res) => {
  try {
    await connectDB();
  } catch (e) {
    return res.status(500).json({ error: 'DB_CONNECT_FAILED', message: e.message });
  }
  return app(req, res);
};
