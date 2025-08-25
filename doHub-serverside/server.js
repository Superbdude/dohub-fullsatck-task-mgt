const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectDB } = require('./src/config/database');
const config = require('./src/config/environment');
const { errorHandler, notFound } = require('./src/middleware/errorHandler');
const taskRoutes = require('./src/routes/taskRoutes');
const authRoutes = require('./src/routes/authRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: config.cors.origin,
  credentials: config.cors.credentials,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
  });
});

// API Routes
app.use(`${config.api.prefix}/auth`, authRoutes);
app.use(`${config.api.prefix}/tasks`, taskRoutes);

// Welcome endpoint
app.get(config.api.prefix, (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to doHub API',
    version: '1.0.0',
    endpoints: {
      tasks: `${config.api.prefix}/tasks`,
      health: '/health',
      documentation: 'Coming soon...',
    },
  });
});

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🚨 Received SIGINT. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🚨 Received SIGTERM. Shutting down gracefully...');
  process.exit(0);
});

// Start server
const PORT = config.port;
const server = app.listen(PORT, () => {
  console.log(`
🚀 doHub Server Started!
📍 Port: ${PORT}
🌍 Environment: ${config.nodeEnv}
📊 API: http://localhost:${PORT}${config.api.prefix}
❤️  Health: http://localhost:${PORT}/health
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log('❌ Unhandled Rejection:', err);
  server.close(() => {
    process.exit(1);
  });
});

module.exports = app;
