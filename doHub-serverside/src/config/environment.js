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
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
  
  // API configuration
  api: {
    prefix: process.env.API_PREFIX || '/api',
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