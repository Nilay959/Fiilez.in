require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Security & Configuration
const {
  validateEnvironment,
  securityHeaders,
  apiLimiter,
  sanitizeInput,
  corsOptions,
} = require('./config/security');

// Validate critical environment variables on startup (Requirement 2 & 11)
validateEnvironment();

const authRoutes = require('./routes/authRoutes');
const groupRoutes = require('./routes/groupRoutes');
const fileRoutes = require('./routes/fileRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const { requireAuth } = require('./middleware/auth');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const hierarchyRoutes = require('./routes/hierarchyRoutes');
// Analyze with AI feature intentionally disabled (routes & worker preserved in ./routes/aiRoutes and ./services/aiQueue)
// const aiRoutes = require('./routes/aiRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const invitationRoutes = require('./routes/invitationRoutes');
// const { startAIWorker, stopAIWorker } = require('./services/aiQueue');

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = process.env.HOST || '0.0.0.0';
const SHOULD_START_AI_WORKER_IN_PROCESS = process.env.START_WORKERS_IN_PROCESS !== 'false';
let isShuttingDown = false;

// Trust first proxy (OCI Load Balancer / reverse proxy)
app.set('trust proxy', 1);

// Health endpoints (mounted before rate limiters so LB probes are never throttled)
app.get('/health/live', (_req, res) => {
  res.status(200).json({ status: 'alive' });
});

app.get('/health/ready', (_req, res) => {
  const mongoReady = mongoose.connection.readyState === 1;
  if (isShuttingDown || !mongoReady) {
    return res.status(503).json({ status: 'not_ready' });
  }
  return res.status(200).json({ status: 'ready' });
});

// 1. Security Headers (Helmet - Requirement 7 & 10)
app.use(securityHeaders);

// 2. Strict CORS Configuration (Requirement 9)
app.use(cors(corsOptions));

// 3. Body Parsing with payload limits to prevent buffer overflow attacks
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 4. Input Sanitization against NoSQL injection and XSS (Requirement 6, 7 & 15)
app.use(sanitizeInput);

// 5. Global API Rate Limiting (Requirement 8)
app.use('/api', apiLimiter);

// 6. Connect to MongoDB (cached promise for serverless cold starts)
const mongoReadyPromise = mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected securely');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
    throw err;
  });

app.use('/api', async (_req, _res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoReadyPromise;
    }
    next();
  } catch (err) {
    next(err);
  }
});

// 7. API Routes
app.use('/api/auth', authRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.get('/api/notifications', requireAuth, dashboardRoutes.getPaginatedNotifications);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/hierarchy', hierarchyRoutes);
// app.use('/api/ai', aiRoutes); // Analyze with AI endpoints intentionally disabled
app.use('/api/feedback', feedbackRoutes);
app.use('/api/invitations', invitationRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development',
  });
});

// 8. 404 Handler for undefined API routes
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'Requested API endpoint not found.' });
});

// 9. Centralized Error Handler (Requirement 11: Turn off debug mode / stack trace leaks)
app.use((err, req, res, next) => {
  // Log error internally for debugging without leaking to client
  console.error('[SERVER ERROR]', err.message);

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ message: 'Invalid or missing authentication token' });
  }

  const isProduction = process.env.NODE_ENV === 'production';
  const statusCode = err.status || err.statusCode || 500;

  res.status(statusCode).json({
    message: isProduction
      ? 'An internal error occurred. Please try again later.'
      : err.message || 'An unexpected error occurred.',
  });
});

if (process.env.VERCEL) {
  module.exports = app;
} else {
  const server = app.listen(PORT, HOST, () => {
    console.log(`Secure FileShare Server running on http://${HOST}:${PORT}`);
    // AI worker startup intentionally disabled while Analyze with AI feature is turned off
  });

  const gracefulShutdown = async (signal) => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    console.log(`[Server] Received ${signal}. Starting graceful shutdown...`);

    const forceTimer = setTimeout(() => {
      console.error('[Server] Forced exit after graceful shutdown timeout');
      process.exit(1);
    }, 10000);
    forceTimer.unref();

    server.close(async () => {
      try {
        await mongoose.disconnect().catch(() => {});
        clearTimeout(forceTimer);
        console.log('[Server] Graceful shutdown complete');
        process.exit(0);
      } catch (err) {
        console.error('[Server] Shutdown error:', err.message);
        process.exit(1);
      }
    });
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  module.exports = { app, server };
}
