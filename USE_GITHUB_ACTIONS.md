# ✅ Use GitHub Actions (Recommended)

## Why GitHub Actions Instead of Webhook?

The webhook is working but **GitHub can't reach port 3005** from outside due to network/firewall restrictions.

**GitHub Actions is better because:**
- ✅ No ports to open
- ✅ Works through GitHub's infrastructure
- ✅ Can see deployment logs in GitHub
- ✅ More reliable

## 🚀 Quick Setup (5 Minutes)

### Step 1: Add GitHub Secrets

1. Go to: https://github.com/sentore1/plil/settings/secrets/actions

2. Click "New repository secret" **3 times** and add:

   **Secret 1:**
   - Name: `SSH_HOST`
   - Value: `84.247.178.165`

   **Secret 2:**
   - Name: `SSH_USER`
   - Value: `root`

   **Secret 3:**
   - Name: `SSH_PASSWORD`
   - Value: `urQ91p5mhM~hNhkh 432*@#jj fwdw`

### Step 2: That's It!

The workflow file `.github/workflows/deploy.yml` is already in your repo.

## 🧪 Test It

Make a test change and push:

```bash
cd e:\aplil\plil
echo "# Test deployment" >> README.md
git add README.md
git commit -m "Test GitHub Actions deployment"
git push origin main
```

Then watch it deploy:
- **Go to:** https://github.com/sentore1/plil/actions
- You'll see the deployment running
- Takes about 1-2 minutes
- Site updates automatically at https://aplil.com

## ✅ What Happens

Every time you push to `main`:

1. GitHub Actions triggers automatically
2. Connects to your server via SSH
3. Runs `/var/www/aplil/deploy.sh`
4. Pulls latest code
5. Builds Next.js
6. Restarts PM2
7. Done! 🎉

## 🎯 This is SIMPLER

| Method | Issue | Solution |
|--------|-------|----------|
| Webhook | Port 3005 blocked | ❌ Complex networking |
| **GitHub Actions** | None | ✅ Just add 3 secrets |

**Just add those 3 secrets and you're done!** 🚀

