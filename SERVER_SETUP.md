# Server Setup for Auto-Deployment

Since SSH is currently timing out, follow these steps when you can connect:

## Step 1: Create Deployment Script on Server

SSH into your server and run:

```bash
ssh root@84.247.178.165
```

Then create the deployment script:

```bash
cat > /var/www/aplil/deploy.sh << 'EOF'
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
EOF

# Make it executable
chmod +x /var/www/aplil/deploy.sh
```

## Step 2: Setup GitHub Secrets

1. Go to your GitHub repository: https://github.com/sentore1/plil
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add these three secrets:

   **Secret 1:**
   - Name: `SSH_HOST`
   - Value: `84.247.178.165`

   **Secret 2:**
   - Name: `SSH_USER`
   - Value: `root`

   **Secret 3:**
   - Name: `SSH_PASSWORD`
   - Value: `urQ91p5mhM~hNhkh 432*@#jj fwdw`

## Step 3: Push the Workflow File

The workflow file is already created at `.github/workflows/deploy.yml`. 

Just commit and push it:

```bash
git add .github/workflows/deploy.yml
git add deploy.sh
git add DEPLOY.md
git add SERVER_SETUP.md
git commit -m "Add auto-deployment workflow"
git push origin main
```

## Step 4: Test the Deployment

After pushing, the deployment will run automatically. Check:

1. **GitHub Actions tab** in your repository to see the deployment progress
2. **Server logs**: `ssh root@84.247.178.165` then `pm2 logs aplil`

## How It Works

Every time you push to the `main` branch:

1. ✅ GitHub Actions triggers automatically
2. ✅ Connects to your Contabo server via SSH
3. ✅ Runs `git pull` to get latest code
4. ✅ Runs `npm install` to update dependencies
5. ✅ Runs `npm run build` to build production files
6. ✅ Runs `pm2 restart aplil` to restart the app
7. ✅ Your site at https://aplil.com updates automatically!

## Manual Deployment

If you need to deploy manually without pushing:

```bash
ssh root@84.247.178.165
bash /var/www/aplil/deploy.sh
```

## Troubleshooting

### Deployment failed?

1. Check GitHub Actions logs in your repo
2. SSH into server and check: `pm2 logs aplil`
3. Manually run: `bash /var/www/aplil/deploy.sh`

### SSH connection issues?

If you get "connection timed out":
- Wait a few minutes and try again
- The server might have temporary firewall blocks
- Check if you can access the website (if yes, server is running)

## Current Status

- ✅ Workflow file created: `.github/workflows/deploy.yml`
- ✅ Deployment script created locally: `deploy.sh`
- ✅ Documentation created: `DEPLOY.md` and `SERVER_SETUP.md`
- ⏳ Waiting for SSH to reconnect to create script on server
- ⏳ Waiting for you to add GitHub secrets

**Next steps:**
1. Wait for SSH to reconnect (or use VNC if available)
2. Run the commands in Step 1 on the server
3. Add GitHub secrets (Step 2)
4. Push the workflow file (Step 3)
5. Test by making a small change and pushing to main!
