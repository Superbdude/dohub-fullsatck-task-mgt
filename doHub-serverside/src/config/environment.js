const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const config = {
  // Server configuration
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database configuration
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/taskdb',
    testUri: process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/test_taskdb',
  },
  
  // CORS configuration
  cors: {
    origin: function(origin, callback) {
      // Allow requests with no origin (like mobile apps, Postman, etc.)
      if (!origin) return callback(null, true);
      
      const allowedOrigins = [
        process.env.FRONTEND_URL || 'http://localhost:5173',
        'https://dohub-mgt.web.app',
        'http://localhost:5173',
        'http://localhost:5174'
      ].filter(Boolean);
      
      if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes('*')) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  },
  
  // API configuration
  api: {
    prefix: process.env.API_PREFIX || '/api',
  },

  // JWT configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'your-fallback-secret-for-development-only',
    expiresIn: '7d',
  },

  // Cookie configuration
  cookie: {
    secret: process.env.COOKIE_SECRET || 'your-cookie-secret-for-development',
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    },
  },
  
  // Validation
  get isDevelopment() {
    return this.nodeEnv === 'development';
  },
  
  get isProduction() {
    return this.nodeEnv === 'production';
  },
};

module.exports = config;