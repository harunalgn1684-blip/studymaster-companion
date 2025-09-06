/**
 * Script to create a GitHub repository for the StudyMaster Companion Website
 * and push the code to it.
 * 
 * Instructions:
 * 1. Create a GitHub Personal Access Token with 'repo' permissions at:
 *    https://github.com/settings/tokens/new
 * 2. Replace 'YOUR_GITHUB_TOKEN' with your actual token
 * 3. Run this script: node create-github-repo.js
 */

const https = require('https');
const { execSync } = require('child_process');

// === CONFIGURATION ===
// Replace with your GitHub username and personal access token
const GITHUB_USERNAME = 'YOUR_GITHUB_USERNAME';  // e.g., 'harun'
const GITHUB_TOKEN = 'YOUR_GITHUB_TOKEN';        // e.g., 'ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'

// Repository details
const REPO_NAME = 'studymaster-companion';
const REPO_DESCRIPTION = 'Companion website for StudyMaster mobile application with device pairing functionality';
const REPO_PRIVATE = false; // Set to true for a private repository

// === SCRIPT ===
console.log('Creating GitHub repository for StudyMaster Companion Website...\n');

// Validate configuration
if (GITHUB_USERNAME === 'YOUR_GITHUB_USERNAME' || GITHUB_TOKEN === 'YOUR_GITHUB_TOKEN') {
  console.error('ERROR: Please configure your GitHub username and personal access token in this script.');
  console.error('1. Create a token at: https://github.com/settings/tokens/new');
  console.error('2. Replace the placeholder values with your actual credentials');
  process.exit(1);
}

// Create repository data
const repoData = JSON.stringify({
  name: REPO_NAME,
  description: REPO_DESCRIPTION,
  private: REPO_PRIVATE,
  auto_init: false
});

// Create repository options
const createOptions = {
  hostname: 'api.github.com',
  path: '/user/repos',
  method: 'POST',
  headers: {
    'Authorization': `token ${GITHUB_TOKEN}`,
    'User-Agent': 'StudyMaster-Companion-Setup',
    'Content-Type': 'application/json',
    'Content-Length': repoData.length
  }
};

// Create repository
const req = https.request(createOptions, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    if (res.statusCode === 201) {
      console.log('✓ Repository created successfully!');
      const repoInfo = JSON.parse(data);
      console.log(`  Repository URL: ${repoInfo.html_url}\n`);
      
      // Now push the code to the repository
      try {
        console.log('Setting up local repository and pushing to GitHub...\n');
        
        // Change to the repository directory
        process.chdir('C:\\Projects\\studymaster-companion');
        
        // Add GitHub remote and push
        execSync('git init', { stdio: 'inherit' });
        execSync('git add .', { stdio: 'inherit' });
        execSync('git commit -m "Initial commit: StudyMaster Companion Website"', { stdio: 'inherit' });
        execSync(`git remote add origin https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git`, { stdio: 'inherit' });
        execSync('git push -u origin main', { stdio: 'inherit' });
        
        console.log('\n✓ Code successfully pushed to GitHub!');
        console.log(`\nYour repository is now available at: ${repoInfo.html_url}`);
        console.log('\nNext steps:');
        console.log('1. Visit your repository to verify the files were uploaded');
        console.log('2. Update the mobile app with the correct companion website URL');
        console.log('3. Configure any necessary environment variables for deployment');
      } catch (error) {
        console.error('\nERROR: Failed to push code to repository');
        console.error(error.message);
        console.log('\nTo manually push the code, run these commands in the studymaster-companion directory:');
        console.log(`  git remote add origin https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git`);
        console.log('  git push -u origin main');
      }
    } else if (res.statusCode === 422) {
      console.error('ERROR: Repository may already exist or there was a validation error.');
      console.error('Please check your repository name and try again.');
      console.error(`Response: ${data}`);
    } else {
      console.error(`ERROR: Failed to create repository. Status code: ${res.statusCode}`);
      console.error(`Response: ${data}`);
    }
  });
});

req.on('error', (error) => {
  console.error('ERROR: Failed to connect to GitHub API');
  console.error('Please check your internet connection and try again.');
  console.error(error.message);
});

req.write(repoData);
req.end();