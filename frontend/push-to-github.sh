#!/bin/bash
# Run this in the deeptrend-ai folder to upload to GitHub

cd "$(dirname "$0")"

# Initialize git if not already done
if [ ! -d .git ]; then
  echo "Initializing git..."
  git init
fi

# Add all files
git add .

# Commit
echo "Committing..."
git commit -m "DeepTrend AI MVP - AI Creator Studio"

echo ""
echo "========================================"
echo "Now create a repo on GitHub and run:"
echo ""
echo "  git remote add origin https://github.com/YOUR_USERNAME/deeptrend-ai.git"
echo "  git branch -M main"
echo "  git push -u origin main"
echo "========================================"
