# doHub Backend Setup Guide

## Prerequisites

- Node.js 18+
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. **Install dependencies:**
```bash
cd doHub-serverside
npm install
```

## Database Setup

### Option 1: Local MongoDB

1. **Install MongoDB locally:**
```bash
# On macOS with Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb/brew/mongodb-community
```

2. **Verify MongoDB is running:**
```bash
mongosh
```

### Option 2: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a cluster and get the connection string
3. Update `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskdb
```

## Environment Configuration

1. **Copy environment variables:**
```bash
cp .env .env.local
```

2. **Edit `.env.local` for your setup:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/taskdb
FRONTEND_URL=http://localhost:5173
API_PREFIX=/api
```

## Running the Application

1. **Start the server:**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

2. **Seed the database (optional):**
```bash
npm run seed
```

## Testing the API

Once the server is running, test the endpoints:

1. **Health check:**
```bash
curl http://localhost:5000/health
```

2. **API welcome:**
```bash
curl http://localhost:5000/api
```

3. **Get all tasks:**
```bash
curl http://localhost:5000/api/tasks
```

4. **Create a task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "text": "This is a test task",
    "priority": "medium"
  }'
```

## Frontend Integration

The backend is configured to work with the React frontend running on `http://localhost:5173`.

## Troubleshooting

### MongoDB Connection Issues

1. **Check if MongoDB is running:**
```bash
brew services list
```

2. **Start MongoDB if stopped:**
```bash
brew services start mongodb/brew/mongodb-community
```

3. **Check MongoDB logs:**
```bash
tail -f /usr/local/var/log/mongodb/mongo.log
```

### Port Already in Use

If port 5000 is already in use:
```bash
# Find the process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Permission Issues

If you encounter permission issues with MongoDB:
```bash
# Repair permissions
sudo chown -R `id -un` /data/db
```

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Use environment-specific MongoDB URI
3. Configure proper CORS origins
4. Set up process management (PM2, Docker, etc.)

## API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed endpoint documentation.