# Deployment Guide: Next.js App on Contabo

## Server Details
- **IP Address:** 84.247.178.165
- **OS:** Ubuntu 24.04 LTS
- **Domain:** aplil (from Vercel)

## Quick Deploy (Automated)

```powershell
# From your project directory (e:\aplil\plil)
.\deploy-to-contabo.ps1
```

## Manual Deployment Steps

### 1. Build Locally
```bash
npm run build
```

### 2. Setup Server Environment

SSH into your server:
```bash
ssh root@84.247.178.165
```

Install required packages:
```bash
# Update system
apt-get update && apt-get upgrade -y

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Install Nginx
apt-get install -y nginx

# Install PM2
npm install -g pm2

# Create app directory
mkdir -p /var/www/aplil
```

### 3. Upload Files

From your local machine:
```powershell
# Using pscp (PuTTY's SCP)
pscp -r .next root@84.247.178.165:/var/www/aplil/
pscp -r public root@84.247.178.165:/var/www/aplil/
pscp package*.json root@84.247.178.165:/var/www/aplil/
pscp next.config.mjs root@84.247.178.165:/var/www/aplil/
```

Or use WinSCP (GUI tool) to transfer files.

### 4. Install Dependencies on Server

```bash
cd /var/www/aplil
npm ci --production
```

### 5. Start Application with PM2

Create PM2 config file:
```bash
cat > /var/www/aplil/ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'aplil',
    script: 'node_modules/next/dist/bin/next',
    args: 'start -p 3000',
    cwd: '/var/www/aplil',
    instances: 1,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
EOF
```

Start the app:
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd
```

### 6. Configure Nginx

Create Nginx configuration:
```bash
cat > /etc/nginx/sites-available/aplil << 'EOF'
server {
    listen 80;
    server_name aplil.com www.aplil.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF
```

Enable site:
```bash
ln -sf /etc/nginx/sites-available/aplil /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl restart nginx
systemctl enable nginx
```

### 7. Configure Domain (Vercel DNS)

**Option A: If you manage DNS on Vercel:**
1. Go to Vercel Dashboard → Domains
2. Select your domain "aplil"
3. Add DNS Records:
   - Type: `A`
   - Name: `@`
   - Value: `84.247.178.165`
   - TTL: `3600`
   
4. Add WWW subdomain:
   - Type: `A`
   - Name: `www`
   - Value: `84.247.178.165`
   - TTL: `3600`

**Option B: If you need to transfer domain:**
1. Get the domain transfer code from Vercel
2. Transfer to a DNS provider (Cloudflare, Namecheap, etc.)
3. Point A records to `84.247.178.165`

### 8. Install SSL Certificate

After DNS propagates (wait 5-30 minutes):
```bash
# Install Certbot
apt-get install -y certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d aplil.com -d www.aplil.com --non-interactive --agree-tos -m your-email@example.com

# Auto-renewal is configured automatically
certbot renew --dry-run
```

## Useful Commands

### Application Management
```bash
# Check status
pm2 status

# View logs
pm2 logs aplil

# Restart app
pm2 restart aplil

# Stop app
pm2 stop aplil
```

### Nginx Management
```bash
# Test configuration
nginx -t

# Restart Nginx
systemctl restart nginx

# Check status
systemctl status nginx

# View error logs
tail -f /var/log/nginx/error.log
```

### System Monitoring
```bash
# Check port 3000
netstat -tlnp | grep 3000

# Check system resources
htop

# View disk usage
df -h
```

## Troubleshooting

### App not starting?
```bash
pm2 logs aplil
cd /var/www/aplil && npm start
```

### Nginx 502 error?
```bash
# Check if app is running
curl localhost:3000
pm2 status
```

### Domain not resolving?
```bash
# Check DNS propagation
dig aplil.com
nslookup aplil.com
```

## Security Checklist

- [ ] Change root password: `passwd`
- [ ] Setup firewall: `ufw allow 80 && ufw allow 443 && ufw allow 22 && ufw enable`
- [ ] Create non-root user for deployments
- [ ] Setup SSH keys instead of password authentication
- [ ] Configure fail2ban: `apt-get install fail2ban`
- [ ] Keep system updated: `apt-get update && apt-get upgrade`

## Updating Your App

```bash
# 1. Build locally
npm run build

# 2. Upload new files
pscp -r .next root@84.247.178.165:/var/www/aplil/

# 3. Restart app on server
ssh root@84.247.178.165 "cd /var/www/aplil && pm2 restart aplil"
```

## Support

- **PM2 Docs:** https://pm2.keymetrics.io/
- **Nginx Docs:** https://nginx.org/en/docs/
- **Let's Encrypt:** https://letsencrypt.org/
