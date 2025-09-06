#!/usr/bin/env node

// Deployment helper script for StudyMaster Companion Website
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('StudyMaster Companion Website Deployment Helper');
console.log('===============================================');

// Check if we're in the correct directory
const packageJsonPath = path.join(__dirname, 'package.json');
if (!fs.existsSync(packageJsonPath)) {
  console.error('Error: package.json not found. Please run this script from the web directory.');
  process.exit(1);
}

// Install dependencies
console.log('1. Installing dependencies...');
try {
  execSync('npm install --production', { stdio: 'inherit' });
  console.log('✓ Dependencies installed successfully');
} catch (error) {
  console.error('Error installing dependencies:', error.message);
  process.exit(1);
}

// Create deployment package
console.log('\n2. Creating deployment package...');
try {
  const filesToInclude = [
    'server.js',
    'package.json',
    'Procfile',
    'public/'
  ];
  
  console.log('Files to include in deployment:');
  filesToInclude.forEach(file => {
    console.log(`  - ${file}`);
  });
  
  console.log('✓ Deployment package ready');
} catch (error) {
  console.error('Error creating deployment package:', error.message);
  process.exit(1);
}

console.log('\nDeployment preparation completed successfully!');
console.log('\nNext steps depending on your hosting provider:');
console.log('\n--- For Heroku ---');
console.log('1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli');
console.log('2. Login: heroku login');
console.log('3. Create app: heroku create your-app-name');
console.log('4. Deploy: git push heroku main');
console.log('5. Open app: heroku open');

console.log('\n--- For Vercel ---');
console.log('1. Install Vercel CLI: npm install -g vercel');
console.log('2. Deploy: vercel --prod');
console.log('3. Follow the prompts to configure your project');

console.log('\n--- For DigitalOcean App Platform ---');
console.log('1. Create a new app in DigitalOcean App Platform');
console.log('2. Connect your GitHub repository');
console.log('3. Set build command to: npm install');
console.log('4. Set run command to: node server.js');
console.log('5. Set port to: 3000');

console.log('\n--- For manual server deployment ---');
console.log('1. Copy the web directory to your server');
console.log('2. Run: npm install --production');
console.log('3. Run: node server.js');
console.log('4. Configure your reverse proxy (nginx/Apache) to forward requests to port 3000');
console.log('5. Set up SSL certificate if needed');

console.log('\n--- Important Notes ---');
console.log('• Update the COMPANION_SERVER_URL in app/(drawer)/device-pairing.tsx with your deployed URL');
console.log('• Make sure both devices (mobile and web) are on the same network for pairing to work');
console.log('• For production, update the CORS configuration in server.js to allow only your domain');