# StudyMaster Companion Website Deployment Guide

This guide explains how to deploy the StudyMaster Companion Website to various hosting platforms.

## Prerequisites

1. Node.js (version 16 or higher)
2. npm (comes with Node.js)
3. Git (for some deployment methods)

## Quick Deployment Options

### 1. Heroku (Recommended for beginners)

Heroku is a popular platform that offers a free tier for testing.

**Steps:**
1. Install the Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Login to Heroku:
   ```bash
   heroku login
   ```
3. Create a new Heroku app:
   ```bash
   heroku create your-studymaster-companion
   ```
4. Deploy the app:
   ```bash
   git push heroku main
   ```
5. Open the app:
   ```bash
   heroku open
   ```

### 2. Vercel

Vercel is another excellent option with a simple deployment process.

**Steps:**
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Deploy:
   ```bash
   vercel --prod
   ```
3. Follow the prompts to configure your project

### 3. DigitalOcean App Platform

DigitalOcean offers a straightforward way to deploy Node.js applications.

**Steps:**
1. Create a new app in DigitalOcean App Platform
2. Connect your GitHub repository
3. Set build command to: `npm install`
4. Set run command to: `node server.js`
5. Set port to: `3000`

### 4. Manual Server Deployment

For deploying to your own server:

**Steps:**
1. Copy the entire `web` directory to your server
2. Install dependencies:
   ```bash
   npm install --production
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Configure your reverse proxy (nginx/Apache) to forward requests to port 3000
5. Set up SSL certificate if needed (recommended)

## Environment Variables

You can configure the following environment variables:

- `PORT`: Port number for the server (default: 3000)
- `NODE_ENV`: Environment (development/production)

Example for setting environment variables:
```bash
PORT=8080 NODE_ENV=production node server.js
```

## Important Configuration After Deployment

### 1. Update Mobile App Configuration

After deploying, you need to update the server URL in the mobile app:

1. Open `app/(drawer)/device-pairing.tsx`
2. Update the `COMPANION_SERVER_URL` constant:
   ```javascript
   const COMPANION_SERVER_URL = 'https://your-deployed-app-url.com';
   ```
3. Rebuild and deploy your mobile app

### 2. CORS Configuration (Production)

For production, update the CORS configuration in `server.js` to allow only your domain:

```javascript
const io = socketIo(server, {
  cors: {
    origin: "https://yourdomain.com", // Your actual domain
    methods: ["GET", "POST"]
  }
});
```

### 3. Security Considerations

1. Use HTTPS in production
2. Implement rate limiting for API endpoints
3. Add authentication for sensitive operations
4. Regularly update dependencies

## Testing Your Deployment

After deployment, you can verify it's working:

1. Visit your deployed URL in a browser
2. Check the health endpoint: `https://your-app/health`
3. Try generating a pairing code

## Troubleshooting

### Common Issues

1. **Application crashes on startup**
   - Check server logs
   - Ensure all dependencies are installed
   - Verify environment variables

2. **WebSocket connection fails**
   - Check CORS configuration
   - Ensure WebSocket support is enabled on your hosting platform
   - Verify the server URL in the mobile app

3. **Static files not loading**
   - Check file paths in `server.js`
   - Ensure the `public` directory is included in deployment

### Getting Help

If you encounter issues:
1. Check the server logs
2. Verify all files are deployed correctly
3. Ensure environment variables are set correctly
4. Check the hosting platform's documentation

## Scaling Considerations

For production use with many users:
1. Use a managed Redis instance for session storage
2. Implement load balancing
3. Use a CDN for static assets
4. Monitor performance and errors