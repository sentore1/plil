#!/bin/bash
set -e

echo "=== Starting Aplil Deployment ==="
cd /var/www/aplil

# Pull latest changes
echo "Pulling latest code from GitHub..."
git pull origin main

# Install dependencies
echo "Installing dependencies..."
npm install

# Build the project
echo "Building Next.js app..."
npm run build

# Restart PM2
echo "Restarting PM2..."
pm2 restart aplil

echo "=== Deployment Complete ==="
