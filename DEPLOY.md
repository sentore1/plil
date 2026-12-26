# Auto-Deployment Setup for Aplil.com

This project is configured to automatically deploy to Contabo VPS when you push to the `main` branch.

## Setup Instructions

### 1. GitHub Secrets Configuration

Add these secrets to your GitHub repository:

1. Go to your GitHub repository
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret** and add:

   - **SSH_HOST**: `84.247.178.165`
   - **SSH_USER**: `root`
   - **SSH_PASSWORD**: `urQ91p5mhM~hNhkh 432*@#jj fwdw`

### 2. How It Works

When you push to the `main` branch:

1. GitHub Actions triggers automatically
2. Connects to Contabo VPS via SSH
3. Pulls latest code from GitHub
4. Installs dependencies (`npm install`)
5. Builds the project (`npm run build`)
6. Restarts PM2 (`pm2 restart aplil`)

### 3. Manual Deployment

If you need to deploy manually, SSH into the server and run:

```bash
cd /var/www/aplil
git pull origin main
npm install
npm run build
pm2 restart aplil
```

Or use the deployment script:

```bash
bash /var/www/aplil/deploy.sh
```

## Server Details

- **Server IP**: 84.247.178.165
- **Domain**: aplil.com
- **Port**: 3004 (proxied via OpenLiteSpeed)
- **PM2 App**: aplil
- **Directory**: /var/www/aplil

## Monitoring

Check deployment status:
- **PM2 logs**: `pm2 logs aplil`
- **PM2 status**: `pm2 list`
- **GitHub Actions**: Check the "Actions" tab in your repository

## Troubleshooting

If deployment fails:

1. Check GitHub Actions logs
2. SSH into server: `ssh root@84.247.178.165`
3. Check PM2 logs: `pm2 logs aplil`
4. Manually run deployment script: `bash /var/www/aplil/deploy.sh`
