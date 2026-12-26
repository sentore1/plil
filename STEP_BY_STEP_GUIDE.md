# Step-by-Step Guide: Add GitHub Secrets

## Step 1: Go to Your Repository Settings

1. Open your browser
2. Go to: **https://github.com/sentore1/plil**
3. Click the **"Settings"** tab (at the top of the page, far right)

## Step 2: Navigate to Secrets

1. In the left sidebar, scroll down to find **"Secrets and variables"**
2. Click on **"Secrets and variables"** to expand it
3. Click on **"Actions"**

**Direct link:** https://github.com/sentore1/plil/settings/secrets/actions

## Step 3: Add First Secret (SSH_HOST)

1. Click the green button **"New repository secret"**
2. In the **"Name"** field, type exactly: `SSH_HOST`
3. In the **"Secret"** field, type: `84.247.178.165`
4. Click **"Add secret"**

## Step 4: Add Second Secret (SSH_USER)

1. Click **"New repository secret"** again
2. In the **"Name"** field, type exactly: `SSH_USER`
3. In the **"Secret"** field, type: `root`
4. Click **"Add secret"**

## Step 5: Add Third Secret (SSH_PASSWORD)

1. Click **"New repository secret"** again
2. In the **"Name"** field, type exactly: `SSH_PASSWORD`
3. In the **"Secret"** field, copy and paste this:
   ```
   urQ91p5mhM~hNhkh 432*@#jj fwdw
   ```
4. Click **"Add secret"**

## ✅ Verify Your Secrets

You should now see 3 secrets listed:
- ✅ SSH_HOST
- ✅ SSH_USER
- ✅ SSH_PASSWORD

## Step 6: Push the Files to GitHub

Open your terminal (PowerShell or Git Bash) in your project folder and run:

```bash
cd e:\aplil\plil

git add .

git commit -m "Setup auto-deployment"

git push origin main
```

## 🎉 That's It!

After you push, go to:
**https://github.com/sentore1/plil/actions**

You'll see the deployment running automatically! It takes about 1-2 minutes.

## 🧪 Test the Auto-Deployment

After the first deployment completes:

1. Make any small change to any file
2. Run:
   ```bash
   git add .
   git commit -m "Test auto-deploy"
   git push origin main
   ```
3. Watch it deploy automatically at: https://github.com/sentore1/plil/actions
4. Your site at https://aplil.com will update automatically!

## 📸 Visual Guide

### Where to find Settings:
```
GitHub Repository Page
├── Code
├── Issues
├── Pull requests
├── Actions
├── Projects
├── Wiki
├── Security
├── Insights
└── Settings  ← Click here!
```

### Where to find Secrets:
```
Settings (left sidebar)
├── General
├── Access
│   ├── Collaborators
│   └── ...
├── Code and automation
│   ├── Branches
│   ├── ...
│   └── Actions
│       └── Secrets and variables
│           └── Actions  ← Click here!
```

### Add Secret Form:
```
New repository secret

Name *
[SSH_HOST                    ]  ← Type the name here

Secret *
[84.247.178.165              ]  ← Type the value here

[Add secret]  ← Click this button
```

## ❓ Troubleshooting

**Can't find Settings tab?**
- Make sure you're logged into GitHub
- Make sure you're the owner of the repository
- Try this direct link: https://github.com/sentore1/plil/settings

**Can't find Secrets?**
- Look in the left sidebar under "Secrets and variables"
- Try the direct link: https://github.com/sentore1/plil/settings/secrets/actions

**Git push fails?**
- Make sure you're in the right folder: `cd e:\aplil\plil`
- Make sure you've committed: `git status`
- Try: `git pull origin main` first, then push again

## 🆘 Need Help?

If you get stuck, just tell me which step you're on and I'll help you!
