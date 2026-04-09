const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const dotenv   = require('dotenv');
const path     = require('path');

dotenv.config();

// ── Disable Buffering Globally (CRITICAL for Serverless) ───────
mongoose.set('bufferCommands', false);
mongoose.set('bufferTimeoutMS', 5000); 

const app  = express();
const PORT = process.env.PORT || 5003;

// ── Middleware ────────────────────────────────────────────────────────
app.use(cors({ origin: '*' }));        // allow all origins (frontend on Vite or file://)
app.use(express.json());

// ── API Routes (Imported AFTER disabling buffering) ───────────────────
app.use('/api/quiz',  require('./routes/quizRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Health-check
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date() }));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.url}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('💥 Global Error:', err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
});

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) return cached.conn;

  let uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>') || uri.includes('localhost')) {
    if (!cached.promise) {
      console.log('⚠️  No valid MONGODB_URI — using in-memory server (dev only).');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      cached.promise = MongoMemoryServer.create().then(async (mem) => {
        uri = mem.getUri();
        const m = await mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 5000 });
        console.log('✅ MongoDB connected (in-memory)');
        const { seedData } = require('./seed');
        await seedData();
        return m;
      });
    }
    cached.conn = await cached.promise;
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 5000 }).then(m => {
      console.log('✅ MongoDB connected');
      return m;
    });
  }
  
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error('❌ MongoDB connection error:', e.message);
    throw e;
  }
  return cached.conn;
};

// ─── Entry point ────────────────────────────────────────────────
// Running locally: start a real HTTP server
// Running on Vercel: export the Express app as a serverless handler
if (process.env.VERCEL) {
  // Vercel serverless — connect DB on first invocation, then handle request
  const handler = async (req, res) => {
    await connectDB();
    return app(req, res);
  };
  module.exports = handler;
} else {
  // Local development — spin up the server normally
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`\n🚀 CSSC Quiz Backend running → http://localhost:${PORT}`);
      console.log(`📊 Admin API             → http://localhost:${PORT}/api/admin/stats`);
      console.log(`📋 Quiz Results API      → http://localhost:${PORT}/api/admin/results`);
      console.log(`👥 Members API           → http://localhost:${PORT}/api/admin/members\n`);
    });
  }).catch(err => {
    console.error('❌ Startup Error:', err.message);
    process.exit(1);
  });
}
