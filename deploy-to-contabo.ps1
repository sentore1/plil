# Contabo Deployment Script for Next.js App
# Domain: aplil (from Vercel)
# Server: 84.247.178.165

$SERVER = "84.247.178.165"
$USER = "root"
$PASSWORD = "urQ91p5mhM~hNhkh 432*@#jj fwdw"
$DOMAIN = "aplil.com"  # Update this with your actual domain
$APP_NAME = "aplil"
$APP_DIR = "/var/www/aplil"

Write-Host "🚀 Starting deployment to Contabo..." -ForegroundColor Green

# Step 1: Build the Next.js app locally
Write-Host "`n📦 Building Next.js application..." -ForegroundColor Cyan
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed! Please fix errors and try again." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build completed successfully!" -ForegroundColor Green

# Step 2: Install Node.js and required packages on server
Write-Host "`n🔧 Setting up server environment..." -ForegroundColor Cyan
$setupScript = @"
# Update system
apt-get update

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Install Nginx
apt-get install -y nginx

# Install PM2 globally
npm install -g pm2

# Create app directory
mkdir -p $APP_DIR

echo 'Server setup completed!'
"@

echo y | plink -ssh $USER@$SERVER -pw $PASSWORD $setupScript

Write-Host "✅ Server environment ready!" -ForegroundColor Green

# Step 3: Create a compressed archive of necessary files
Write-Host "`n📦 Preparing files for upload..." -ForegroundColor Cyan
$tempZip = "$env:TEMP\aplil-deploy.zip"

# Remove old zip if exists
if (Test-Path $tempZip) {
    Remove-Item $tempZip
}

# Create zip with necessary files
$compress = @{
    Path = ".next", "public", "package.json", "package-lock.json", "next.config.mjs"
    CompressionLevel = "Fastest"
    DestinationPath = $tempZip
}
Compress-Archive @compress

Write-Host "✅ Files prepared!" -ForegroundColor Green

# Step 4: Upload files using pscp (PuTTY's SCP)
Write-Host "`n📤 Uploading files to server..." -ForegroundColor Cyan
echo y | pscp -pw $PASSWORD $tempZip ${USER}@${SERVER}:/tmp/aplil-deploy.zip

# Step 5: Extract and setup on server
Write-Host "`n🔨 Setting up application on server..." -ForegroundColor Cyan
$deployScript = @"
cd $APP_DIR

# Extract files
unzip -o /tmp/aplil-deploy.zip

# Install production dependencies
npm ci --production

# Remove temp file
rm /tmp/aplil-deploy.zip

echo 'Application files deployed!'
"@

echo y | plink -ssh $USER@$SERVER -pw $PASSWORD $deployScript

# Step 6: Create PM2 ecosystem file
Write-Host "`n⚙️ Configuring PM2..." -ForegroundColor Cyan
$pm2Config = @"
module.exports = {
  apps: [{
    name: '$APP_NAME',
    script: 'node_modules/next/dist/bin/next',
    args: 'start -p 3000',
    cwd: '$APP_DIR',
    instances: 1,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
"@

# Upload PM2 config
$pm2Config | Out-File -FilePath "$env:TEMP\ecosystem.config.js" -Encoding utf8
echo y | pscp -pw $PASSWORD "$env:TEMP\ecosystem.config.js" ${USER}@${SERVER}:${APP_DIR}/ecosystem.config.js

# Start app with PM2
$startApp = @"
cd $APP_DIR
pm2 delete $APP_NAME 2>/dev/null || true
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd -u root --hp /root
"@

echo y | plink -ssh $USER@$SERVER -pw $PASSWORD $startApp

Write-Host "✅ Application started with PM2!" -ForegroundColor Green

# Step 7: Configure Nginx
Write-Host "`n🌐 Configuring Nginx..." -ForegroundColor Cyan
$nginxConfig = @"
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \`$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \`$host;
        proxy_cache_bypass \`$http_upgrade;
        proxy_set_header X-Real-IP \`$remote_addr;
        proxy_set_header X-Forwarded-For \`$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \`$scheme;
    }
}
"@

$nginxConfig | Out-File -FilePath "$env:TEMP\aplil-nginx.conf" -Encoding utf8
echo y | pscp -pw $PASSWORD "$env:TEMP\aplil-nginx.conf" ${USER}@${SERVER}:/etc/nginx/sites-available/aplil

$nginxSetup = @"
# Enable site
ln -sf /etc/nginx/sites-available/aplil /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Test nginx config
nginx -t

# Restart nginx
systemctl restart nginx
systemctl enable nginx

echo 'Nginx configured!'
"@

echo y | plink -ssh $USER@$SERVER -pw $PASSWORD $nginxSetup

Write-Host "✅ Nginx configured!" -ForegroundColor Green

Write-Host "`n🎉 Deployment completed successfully!" -ForegroundColor Green
Write-Host "`n📋 Next steps:" -ForegroundColor Yellow
Write-Host "1. Point your domain DNS to: $SERVER" -ForegroundColor White
Write-Host "   - Go to your Vercel domain settings" -ForegroundColor White
Write-Host "   - Add an A record pointing to $SERVER" -ForegroundColor White
Write-Host "2. Install SSL certificate (run after DNS is configured):" -ForegroundColor White
Write-Host "   apt-get install -y certbot python3-certbot-nginx" -ForegroundColor Gray
Write-Host "   certbot --nginx -d $DOMAIN -d www.$DOMAIN" -ForegroundColor Gray
Write-Host "`n3. Check application status:" -ForegroundColor White
Write-Host "   pm2 status" -ForegroundColor Gray
Write-Host "   pm2 logs $APP_NAME" -ForegroundColor Gray

# Cleanup temp files
Remove-Item $tempZip -ErrorAction SilentlyContinue
Remove-Item "$env:TEMP\ecosystem.config.js" -ErrorAction SilentlyContinue
Remove-Item "$env:TEMP\aplil-nginx.conf" -ErrorAction SilentlyContinue
