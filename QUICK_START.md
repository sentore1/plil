# Quick Start: Auto-Deploy Setup

## ✅ What's Already Done

- ✅ GitHub Actions workflow created (`.github/workflows/deploy.yml`)
- ✅ Deployment script created (`deploy.sh`)
- ✅ Test workflow created (`.github/workflows/test-connection.yml`)
- ✅ Documentation created

## 🚀 3 Steps to Enable Auto-Deploy

### Step 1: Add GitHub Secrets (5 minutes)

1. Go to: https://github.com/sentore1/plil/settings/secrets/actions
2. Click **"New repository secret"** 3 times and add:

   | Name | Value |
   |------|-------|
   | `SSH_HOST` | `84.247.178.165` |
   | `SSH_USER` | `root` |
   | `SSH_PASSWORD` | `urQ91p5mhM~hNhkh 432*@#jj fwdw` |

### Step 2: Push These Files (1 minute)

```bash
git add .
git commit -m "Add auto-deployment"
git push origin main
```

### Step 3: Deploy Script on Server (when SSH works)

When you can connect to SSH again, run:

```bash
ssh root@84.247.178.165

# Create deployment script
cat > /var/www/aplil/deploy.sh << 'EOF'
#!/bin/bash
set -e
cd /var/www/aplil
git pull origin main
npm install
npm run build
pm2 restart aplil
EOF

chmod +x /var/www/aplil/deploy.sh
exit
```

## 🎉 That's It!

Now every time you push to `main`:
1. GitHub Actions automatically triggers
2. Code deploys to your Contabo server
3. Site rebuilds and restarts
4. https://aplil.com updates!

## 🧪 Test It

1. Go to: https://github.com/sentore1/plil/actions
2. Click "Test Server Connection" workflow
3. Click "Run workflow"
4. Check if connection succeeds

If the test passes, auto-deployment is ready! 🚀

## 📝 Next Deploy

Just make any change and:

```bash
git add .
git commit -m "Your changes"
git push origin main
```

Watch it deploy automatically in the GitHub Actions tab!
