# ✅ Webhook Auto-Deployment (EASIER METHOD!)

**No GitHub secrets needed!** Just configure GitHub webhook and you're done.

## ✅ What's Already Done

- ✅ Webhook server created on port 3005
- ✅ Running with PM2 (aplil-webhook)
- ✅ Deployment script ready

## 🚀 Setup (2 Minutes!)

### Step 1: Add GitHub Webhook

1. Go to: **https://github.com/sentore1/plil/settings/hooks**

2. Click **"Add webhook"**

3. Fill in the form:

   **Payload URL:**
   ```
   http://84.247.178.165:3005/deploy
   ```

   **Content type:**
   ```
   application/json
   ```

   **Secret:** (leave empty)

   **Which events?** Select: **Just the push event**

   **Active:** ✅ (checked)

4. Click **"Add webhook"**

### Step 2: Test It!

That's it! Now test:

1. Make any change to any file
2. Run:
   ```bash
   git add .
   git commit -m "Test webhook deployment"
   git push origin main
   ```

3. Check deployment:
   - **GitHub:** https://github.com/sentore1/plil/settings/hooks (should show green checkmark ✅)
   - **Your site:** https://aplil.com (should update automatically)

## 🎯 How It Works

```
You push code → GitHub sends webhook → Contabo receives it → Runs deployment → Site updates!
```

**Flow:**
1. You push to `main` branch
2. GitHub automatically sends POST request to: `http://84.247.178.165:3005/deploy`
3. Webhook server receives it
4. Runs: `/var/www/aplil/deploy.sh`
5. Site rebuilds and restarts
6. https://aplil.com is updated!

## 📊 Check Status

**Webhook logs:**
```bash
ssh root@84.247.178.165
pm2 logs aplil-webhook
```

**PM2 status:**
```bash
pm2 list
```

**Recent deliveries:**
https://github.com/sentore1/plil/settings/hooks

## 🔧 Troubleshooting

**Webhook not working?**

1. Check webhook status on GitHub (should show green checkmark)
2. Check Recent Deliveries on GitHub webhook page
3. SSH to server and check logs: `pm2 logs aplil-webhook`

**Port 3005 not accessible?**

Make sure firewall allows it:
```bash
ufw allow 3005
```

## 📝 Technical Details

**Webhook Server:**
- **File:** `/var/www/aplil-webhook.js`
- **Port:** 3005
- **PM2 Name:** aplil-webhook
- **Endpoint:** `/deploy`

**Deployment Script:**
- **File:** `/var/www/aplil/deploy.sh`
- **Actions:** git pull, npm install, npm build, pm2 restart

## 🎉 That's It!

**No GitHub secrets, no GitHub Actions, just a simple webhook!**

Every push to `main` automatically deploys your site. 🚀

---

## 💡 Comparison

| Method | Setup Time | GitHub Secrets? | Complexity |
|--------|-----------|----------------|------------|
| **Webhook** | 2 min | ❌ No | ⭐ Easy |
| GitHub Actions | 10 min | ✅ Yes (3 secrets) | ⭐⭐ Medium |

**Webhook is simpler and faster!** ✅
