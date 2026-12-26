# ✅ Auto-Deployment Setup Checklist

Follow these checkboxes in order:

## Part 1: Add GitHub Secrets (5 minutes)

### Go to GitHub Secrets Page

- [ ] Open browser
- [ ] Go to: https://github.com/sentore1/plil/settings/secrets/actions
- [ ] Click "New repository secret"

### Add Secret 1: SSH_HOST

- [ ] Name: `SSH_HOST`
- [ ] Value: `84.247.178.165`
- [ ] Click "Add secret"

### Add Secret 2: SSH_USER

- [ ] Click "New repository secret" again
- [ ] Name: `SSH_USER`
- [ ] Value: `root`
- [ ] Click "Add secret"

### Add Secret 3: SSH_PASSWORD

- [ ] Click "New repository secret" again
- [ ] Name: `SSH_PASSWORD`
- [ ] Value: `urQ91p5mhM~hNhkh 432*@#jj fwdw`
- [ ] Click "Add secret"

### Verify

- [ ] You see 3 secrets listed: SSH_HOST, SSH_USER, SSH_PASSWORD

## Part 2: Push Files (2 minutes)

### Open Terminal

- [ ] Open PowerShell or Git Bash
- [ ] Navigate to project: `cd e:\aplil\plil`

### Push to GitHub

- [ ] Run: `git add .`
- [ ] Run: `git commit -m "Setup auto-deployment"`
- [ ] Run: `git push origin main`

## Part 3: Verify It Works (2 minutes)

### Check GitHub Actions

- [ ] Go to: https://github.com/sentore1/plil/actions
- [ ] See "Deploy to Contabo" workflow running
- [ ] Wait 1-2 minutes for it to complete
- [ ] See green checkmark ✅

### Check Your Website

- [ ] Visit: https://aplil.com
- [ ] Site is loading correctly

## 🎉 Done! Test Auto-Deploy

### Make a Test Change

- [ ] Edit any file (e.g., add a comment in README.md)
- [ ] Run: `git add .`
- [ ] Run: `git commit -m "Test auto-deploy"`
- [ ] Run: `git push origin main`
- [ ] Go to Actions tab and watch it deploy automatically!

---

## 📋 Quick Reference

**GitHub Secrets URL:**
https://github.com/sentore1/plil/settings/secrets/actions

**GitHub Actions URL:**
https://github.com/sentore1/plil/actions

**Your Website:**
https://aplil.com

**Server Deployment Script:**
`/var/www/aplil/deploy.sh`

---

## ❓ Questions?

**Where do I add secrets?**
→ Read `STEP_BY_STEP_GUIDE.md`

**How do I know it's working?**
→ Check the Actions tab: https://github.com/sentore1/plil/actions

**Can I deploy manually?**
→ Yes! SSH into server and run: `bash /var/www/aplil/deploy.sh`

---

**Once you check all boxes, auto-deployment is LIVE! 🚀**
