# GitHub Repository Setup for StudyMaster Companion Website

This guide will help you create a GitHub repository for the StudyMaster Companion Website and push all the code to it.

## Prerequisites

1. A GitHub account
2. Git installed and configured on your system
3. Node.js installed (comes with the project)

## Step-by-Step Instructions

### 1. Create a Personal Access Token

1. Go to https://github.com/settings/tokens/new
2. Give your token a descriptive name (e.g., "StudyMaster Companion")
3. Select the `repo` scope (this gives full access to repositories)
4. Click "Generate token"
5. Copy the generated token (you won't see it again)

### 2. Configure the Setup Script

1. Open `create-github-repo.js` in a text editor
2. Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username
3. Replace `YOUR_GITHUB_TOKEN` with the token you just created

### 3. Run the Setup Script

In your terminal, navigate to the companion website directory and run:

```bash
cd C:\Projects\studymaster-companion
node create-github-repo.js
```

### 4. Verify the Repository

After the script completes successfully:
1. Visit your GitHub profile
2. Navigate to the `studymaster-companion` repository
3. Verify that all files have been uploaded

## Manual Setup (Alternative Method)

If you prefer to set up the repository manually:

### 1. Create Repository on GitHub

1. Go to https://github.com/new
2. Name your repository `studymaster-companion`
3. Add a description: "Companion website for StudyMaster mobile application with device pairing functionality"
4. Choose Public or Private
5. Do NOT initialize with a README
6. Click "Create repository"

### 2. Push Code to GitHub

In your terminal:

```bash
cd C:\Projects\studymaster-companion
git remote add origin https://github.com/YOUR_USERNAME/studymaster-companion.git
git branch -M main
git push -u origin main
```

## Troubleshooting

### If you get authentication errors:

Make sure you're using a personal access token instead of your password for authentication.

### If the repository already exists:

If you see an error about the repository already existing, you can either:
1. Delete the existing repository and try again, or
2. Use a different repository name

### If you get "fatal: not a git repository":

This means the directory hasn't been initialized as a git repository. Run:
```bash
git init
git add .
git commit -m "Initial commit: StudyMaster Companion Website"
```

Then try pushing again.

## Repository Structure

After setup, your repository will contain:

```
studymaster-companion/
├── public/
│   ├── index.html
│   ├── script.js
│   └── styles.css
├── DEPLOYMENT.md
├── QUICK_DEPLOY.md
├── Procfile
├── README.md
├── deploy.js
├── nginx.conf
├── package.json
├── server.js
├── studymaster-companion.service
├── test-deployment.js
└── test-pairing.js
```

## Next Steps

1. Update your mobile app code to point to the new repository URL if needed
2. Configure any environment variables required for deployment
3. Set up continuous deployment if desired
4. Share the repository with team members if needed

## Support

If you encounter any issues during the setup process, please check:
1. That your GitHub credentials are correct
2. That you have proper internet connectivity
3. That you've followed all steps in order

For additional help, refer to the main [README.md](README.md) and [DEPLOYMENT.md](DEPLOYMENT.md) files.