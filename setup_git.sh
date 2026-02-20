#!/bin/bash

# Initialize Git
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: AgentFlow AI Agent Builder"

# Instructions for the user
echo "----------------------------------------------------"
echo "Git repository initialized and first commit created."
echo "Now, please provide your GitLab repository URL."
echo "You can finish the push with:"
echo "  git remote add origin YOUR_GITLAB_URL"
echo "  git branch -M main"
echo "  git push -u origin main"
echo "----------------------------------------------------"
