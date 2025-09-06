# Creating a GitHub Repository for StudyMaster Companion Website

You've successfully created a local git repository for the StudyMaster Companion Website. Now you need to create a GitHub repository and push your code to it.

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Enter repository name: `studymaster-companion`
3. Add description: "Companion website for StudyMaster mobile application with device pairing functionality"
4. Choose Public or Private (your preference)
5. **Important**: Leave all initialization options unchecked (no README, no .gitignore, no license)
6. Click "Create repository"

## Step 2: Get Your Repository URL

After creating the repository, you'll see a page with setup instructions. Copy the HTTPS URL which will look like:
```
https://github.com/YOUR_USERNAME/studymaster-companion.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Add Remote and Push

Run these commands in your terminal:

```bash
cd C:\Projects\studymaster-companion-repo
git remote add origin https://github.com/YOUR_USERNAME/studymaster-companion.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username in the URL.

## Step 4: Verify

Visit your GitHub repository in a browser to confirm all files have been uploaded successfully.

## Alternative: Using the Automated Script

If you prefer, you can use the automated script we provided:

1. Create a GitHub Personal Access Token at: https://github.com/settings/tokens/new
2. Give it the `repo` scope
3. Edit `create-github-repo.js`:
   - Replace `YOUR_GITHUB_USERNAME` with your GitHub username
   - Replace `YOUR_GITHUB_TOKEN` with your personal access token
4. Run the script:
   ```bash
   node create-github-repo.js
   ```

## Troubleshooting

If you get authentication errors:
- Make sure you're using a Personal Access Token instead of your password
- Check that your token has the `repo` scope

If you get "remote origin already exists" error:
- Run `git remote remove origin` and then try again

If you get "Updates were rejected" error:
- Make sure you're using a brand new repository with no commits