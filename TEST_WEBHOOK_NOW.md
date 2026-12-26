# ✅ Files Pushed! Now Add Webhook and Test

## ✅ Step 1: Add GitHub Webhook (2 minutes)

**Click this link:** https://github.com/sentore1/plil/settings/hooks/new

**Fill in the form:**

```
Payload URL: http://84.247.178.165:3005/deploy
Content type: application/json
Secret: (leave empty)
```

**Which events would you like to trigger this webhook?**
- Select: ☑ Just the push event

**Active:**
- Make sure it's ✅ checked

**Click:** "Add webhook"

---

## ✅ Step 2: Test the Webhook (1 minute)

After adding the webhook, let's test it:

### Make a small test change:

```bash
cd e:\aplil\plil
echo "# Auto-deployment test" >> README.md
git add README.md
git commit -m "Test webhook auto-deployment"
git push origin main
```

---

## ✅ Step 3: Verify It Worked

### Check GitHub:
1. Go to: https://github.com/sentore1/plil/settings/hooks
2. You should see your webhook with a **green ✅ checkmark**
3. Click on the webhook
4. Click "Recent Deliveries" tab
5. You should see a successful delivery (HTTP 200)

### Check Your Server:
SSH into server and check logs:
```bash
ssh root@84.247.178.165
pm2 logs aplil-webhook --lines 20
```

You should see:
```
=== Deployment triggered ===
Repository: sentore1/plil
Commit: Test webhook auto-deployment
Running deployment...
```

### Check Your Website:
Visit: https://aplil.com

The site should be updated with the latest changes!

---

## 🎉 Success Indicators

✅ GitHub webhook shows green checkmark
✅ Recent Deliveries show HTTP 200
✅ PM2 logs show "Deployment triggered"
✅ Website shows latest changes

---

## ❌ If It Doesn't Work

**GitHub webhook shows red ❌:**
- Check if port 3005 is open: `ssh root@84.247.178.165` then `ufw status`
- Check webhook logs: `pm2 logs aplil-webhook`

**Webhook delivered but no deployment:**
- Check if webhook server is running: `pm2 list | grep aplil-webhook`
- Check deployment script: `bash /var/www/aplil/deploy.sh` (manual test)

**Need help?**
Just let me know what error you see!

---

## 🚀 After This Works

Every time you push to `main`, your site automatically updates:

```bash
git add .
git commit -m "Your changes"
git push origin main
```

**That's it!** No manual deployment needed anymore! 🎉
