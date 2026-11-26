@echo off
:: Video Portfolio Deployment Script
:: Run this to prepare your project for GitHub/Vercel

echo.
echo ============================================
echo VIDEO PORTFOLIO - DEPLOYMENT PREPARER
echo ============================================
echo.

cd /d "Z:\Claude Code\Project 1\video-portfolio"

echo [1/4] Initializing Git repository...
git init

echo [2/4] Adding all files...
git add .

echo [3/4] Creating initial commit...
git commit -m "Initial portfolio - ready for Vercel"

echo [4/4] Creating .gitignore for deployment...
echo node_modules/ > .gitignore
echo .next/ >> .gitignore
echo npm-debug.log >> .gitignore
echo PORTFOLIO-*.zip >> .gitignore
git add .gitignore
git commit -m "Add .gitignore" || echo "No changes to commit"

echo.
echo ============================================
echo DONE! Next steps:
echo ============================================
echo.
echo 1. Go to github.com → New Repository
echo 2. Name it: video-portfolio
echo 3. Copy the remote URL
echo 4. Then run these commands in PowerShell:
echo.
echo    git remote add origin YOUR_REPO_URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo 5. Go to vercel.com → New Project → Import GitHub
echo 6. Select your video-portfolio repo → Deploy!
echo.
pause