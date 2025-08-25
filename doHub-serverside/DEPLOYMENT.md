# 🚀 Render Deployment Guide

This guide will help you deploy the doHub backend to Render.com.

## 🎯 doHub Deployment Configuration

**Backend Service:** `dohub-serverside.onrender.com`
**Frontend Domain:** `dohub-mgt.web.app`
**API Base URL:** `https://dohub-serverside.onrender.com/api`

## Prerequisites

- GitHub account with the doHub repository
- Render.com account
- MongoDB Atlas account (for production database)

## Step 1: Prepare MongoDB Atlas for Production

### Create Production Database
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster for production (use M0 free tier for small projects)
3. Create a new database user with read/write permissions
4. Add your Render IP addresses to the IP whitelist (use `0.0.0.0/0` for all IPs temporarily, then restrict after deployment)
5. Get the connection string for your production database

### Environment Variables for Production
You'll need to set these in Render's environment variables:

```env
NODE_ENV=production
PORT=10000  # Render will set this automatically
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dohub-prod?retryWrites=true&w=majority
JWT_SECRET=your-super-strong-random-jwt-secret-key-here
COOKIE_SECRET=your-super-strong-cookie-secret-key-here
FRONTEND_URL=https://dohub-mgt.web.app  # Frontend deployed on Firebase
API_PREFIX=/api
```

**⚠️ Security Note**: Generate strong, random secrets for JWT_SECRET and COOKIE_SECRET. Use a password generator or run:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Step 2: Deploy to Render

### Option A: Connect GitHub Repository (Recommended)
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub account and select the doHub repository
4. Configure the service:
   - **Name**: `dohub-backend`
   - **Environment**: Node
   - **Region**: Choose closest to your users
   - **Branch**: `main` (or your deployment branch)
   - **Root Directory**: `doHub-serverside`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (upgrade for better performance)

### Option B: Manual Deployment
1. Create a new Web Service on Render
2. Connect via GitHub as above
3. Or use the `render.yaml` file included in the project

### Environment Variables Setup on Render
1. In your Render service dashboard, go to "Environment" tab
2. Add the following environment variables:
   - `NODE_ENV`: production
   - `MONGODB_URI`: Your production MongoDB connection string
   - `JWT_SECRET`: Strong random secret (generate using: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`)
   - `COOKIE_SECRET`: Strong random secret (generate using same method as above)
   - `FRONTEND_URL`: https://dohub-mgt.web.app  # For doHub deployment
   - `API_PREFIX`: /api

**For doHub Deployment:**
- Service Name: `dohub-backend`
- Domain: `dohub-serverside.onrender.com`
- Frontend: `https://dohub-mgt.web.app`

## Step 3: Verify Deployment

### Health Check
After deployment, test the health endpoint:
```bash
curl https://your-render-url.onrender.com/health
```

Should return:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "...",
  "environment": "production"
}
```

### API Test
Test a basic API endpoint:
```bash
curl https://your-render-url.onrender.com/api
```

## Step 4: Update Frontend Configuration

Update your frontend's environment variables to point to the deployed backend:

For doHub deployment:
```env
VITE_API_BASE_URL=https://dohub-serverside.onrender.com/api
```

For custom deployments:
```env
VITE_API_BASE_URL=https://your-render-url.onrender.com/api
```

## Step 5: Post-Deployment Checklist

- [ ] Test authentication endpoints (register, login)
- [ ] Verify CORS is working with your frontend
- [ ] Test protected routes with JWT tokens
- [ ] Check database connections are working
- [ ] Monitor logs in Render dashboard
- [ ] Set up custom domain (optional)
- [ ] Configure SSL (automatically handled by Render)

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify MongoDB Atlas connection string
   - Check IP whitelist in Atlas
   - Verify database user permissions

2. **Build Failures**
   - Check Render build logs
   - Ensure all dependencies are in package.json
   - Verify Node.js version compatibility

3. **Environment Variables**
   - Double-check all required variables are set
   - Ensure no typos in variable names
   - Restart service after changing environment variables

4. **CORS Issues**
   - Verify FRONTEND_URL is set correctly
   - Check frontend is making requests to the correct URL

### Logs and Monitoring

- View real-time logs in Render dashboard
- Use `console.log` for debugging (will appear in Render logs)
- Monitor service health and uptime

## Performance Optimization

For better performance on free tier:
- Enable "Auto-Deploy" only for main branch
- Use MongoDB Atlas optimized indexes
- Implement response caching where appropriate
- Consider upgrading to paid plan for production traffic

## Security Best Practices

1. **Database**: Use different users for development and production
2. **Secrets**: Rotate JWT and cookie secrets periodically
3. **CORS**: Restrict to specific domains in production
4. **Monitoring**: Set up error tracking and monitoring
5. **Backups**: Regular database backups from MongoDB Atlas

## Support

If you encounter issues:
1. Check Render deployment logs
2. Verify environment variables
3. Test locally with production environment
4. Check MongoDB Atlas connection status
5. Review Render documentation: https://render.com/docs

---
**Happy Deployment!** 🎉