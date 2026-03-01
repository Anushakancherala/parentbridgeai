# 🌐 ParentBridge AI - Production Deployment Guide

## Pre-Deployment Checklist

### Security
- [ ] Change JWT_SECRET to a strong random value (32+ chars)
- [ ] Verify all API keys are valid and active
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure MongoDB IP whitelist (remove 0.0.0.0/0)
- [ ] Add backend domain to Google OAuth redirect URIs
- [ ] Enable CORS only for your specific domain
- [ ] Implement request rate limiting
- [ ] Add input sanitization
- [ ] Enable MongoDB backups

### Performance
- [ ] Enable caching strategies
- [ ] Optimize database queries
- [ ] Compress images before serving
- [ ] Use CDN for static assets
- [ ] Implement pagination (already done)
- [ ] Add monitoring and logging

### Testing
- [ ] Test all authentication flows
- [ ] Test image upload with various sizes
- [ ] Test AI response handling
- [ ] Load test with multiple concurrent users
- [ ] Test error scenarios
- [ ] Verify mobile responsiveness
- [ ] Test on different browsers

---

## Environment Variables for Production

### Backend (.env)

```
# DATABASE
MONGODB_URI=mongodb+srv://prod_user:securePassword123@cluster-prod.mongodb.net/parentbridge?retryWrites=true&w=majority

# JWT
JWT_SECRET=your-super-secret-key-must-be-at-least-32-characters-long-use-random-generator

# GOOGLE OAUTH
GOOGLE_CLIENT_ID=your-prod-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-prod-google-client-secret

# AI API
GROQ_API_KEY=gsk_your-production-groq-api-key

# SERVER SETTINGS
NODE_ENV=production
PORT=5000

# FRONTEND URL
CLIENT_URL=https://your-domain.com

# OPTIONAL: RATE LIMITING
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# OPTIONAL: EMAIL SERVICE
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# OPTIONAL: LOGGING
LOG_LEVEL=info
LOG_FILE_PATH=/var/log/parentbridge
```

### Frontend (.env.production)

```
VITE_API_URL=https://api.your-domain.com/api
VITE_GOOGLE_CLIENT_ID=your-prod-google-client-id.apps.googleusercontent.com
```

---

## Backend Deployment Options

### Option 1: Render (Recommended - Free tier available)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Create Render Account:**
   - Go to https://render.com
   - Sign up with GitHub account

3. **Deploy Backend:**
   - Click "New +" → "Web Service"
   - Select your GitHub repository
   - Configure:
     - **Name:** parentbridge-api
     - **Environment:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Plan:** Free (or Paid)

4. **Add Environment Variables:**
   - Go to Settings → Environment
   - Add all variables from .env file
   - Click "Deploy"

5. **Your Backend URL:**
   - Will be something like: `https://parentbridge-api.onrender.com`

---

### Option 2: Railway

1. **Sign up on Railway:**
   - Go to https://railway.app
   - Connect GitHub account

2. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Choose your repository

3. **Configure:**
   - Railway auto-detects Node.js
   - Add environment variables
   - Railway automatically deploys

4. **Your Backend URL:**
   - Same as your Railway domain

---

### Option 3: AWS EC2 (Full Control)

1. **Launch EC2 Instance:**
   - OS: Ubuntu 20.04 LTS
   - Instance Type: t3.small (free tier eligible)
   - Security Group: Allow ports 80, 443, 5000 (or use PM2)

2. **SSH into server:**
```bash
ssh -i your-key.pem ec2-user@your-instance-ip
```

3. **Install dependencies:**
```bash
sudo apt update
sudo apt install nodejs npm
sudo apt install mongodb-org
```

4. **Clone repository:**
```bash
git clone your-repo-url
cd parentbridge-ai/server
npm install
```

5. **Setup PM2 (Process Manager):**
```bash
npm install -g pm2
pm2 start server.js --name parentbridge
pm2 startup
pm2 save
```

6. **Setup Nginx (Reverse Proxy):**
```bash
sudo apt install nginx

# Edit nginx config
sudo nano /etc/nginx/sites-available/default
```

Add to Nginx:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. **Add SSL with Let's Encrypt:**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Frontend Deployment Options

### Option 1: Vercel (Recommended)

1. **Deploy to Vercel:**
   - Go to https://vercel.com
   - Sign up with GitHub
   - Click "New Project"
   - Select your repository
   - Configure:
     - **Framework:** Vite
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`

2. **Add Environment Variables:**
   - Go to Settings → Environment Variables
   - Add `VITE_API_URL=https://your-backend-domain.com/api`
   - Redeploy

3. **Your Frontend URL:**
   - Provided by Vercel (e.g., parentbridge.vercel.app)

---

### Option 2: Netlify

1. **Connect to Netlify:**
   - Go to https://netlify.com
   - Click "Add new site"
   - Select your GitHub repository

2. **Configure:**
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`

3. **Add Environment Variables:**
   - Site Settings → Build & Deploy → Environment
   - Add `VITE_API_URL=https://your-backend-domain.com/api`
   - Trigger redeploy

---

### Option 3: AWS S3 + CloudFront

1. **Build Frontend:**
```bash
cd client
npm run build
```

2. **Create S3 Bucket:**
   - Go to AWS Console
   - Create S3 bucket
   - Enable static website hosting
   - Upload `dist` folder contents

3. **Setup CloudFront:**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Add SSL certificate
   - Update DNS records

---

## MongoDB Atlas Production Setup

1. **Create Production Cluster:**
   - Go to MongoDB Atlas
   - Create new project (e.g., "parentbridge-prod")
   - Create cluster with:
     - Cloud Provider: AWS/GCP/Azure
     - Region: Closest to users
     - Backup: Enable automatic backups
     - Instance Size: M10 or higher (not free)

2. **Add Database User:**
   - Security → Database Access
   - Create new user
   - Use strong password
   - Grant read/write permissions

3. **Configure Network Access:**
   - Network Access → IP Whitelist
   - Add your backend server's IP
   - Add Render/Railway IP (if applicable)

4. **Setup Backups:**
   - Enable automated backups
   - Set retention policy
   - Download backups regularly

---

## Google OAuth Production Setup

1. **Go to Google Cloud Console:**
   - https://console.cloud.google.com/

2. **Create Production OAuth App:**
   - Project → Create New Project
   - APIs & Services → OAuth Consent Screen
   - Set application name, logo, scopes

3. **Create OAuth Credentials:**
   - Credentials → Create OAuth 2.0 Client ID
   - Application type: Web Application
   - Authorized redirect URIs:
     - `https://your-domain.com`
     - `https://api.your-domain.com/api/auth/google`
     - `https://www.your-domain.com`

4. **Copy Production Credentials:**
   - Note Client ID and Secret
   - Add to production .env

---

## Groq API for Production

1. **Go to Groq Console:**
   - https://console.groq.com/

2. **Setup Production API Key:**
   - Create new API key for production
   - Rotate regularly
   - Monitor usage

3. **Implement Rate Limiting:**
```javascript
// Example rate limiting in homeworkController.js
const GROQ_CALLS_PER_HOUR = 100;
const GROQ_CALLS_PER_USER_PER_DAY = 50;
```

---

## Monitoring & Logging

### Recommended Tools

1. **Error Tracking:**
   - Sentry (https://sentry.io)
   - Bugsnag (https://www.bugsnag.com)

2. **Performance Monitoring:**
   - New Relic (https://newrelic.com)
   - Datadog (https://www.datadoghq.com)

3. **Logging:**
   - LogRocket (https://logrocket.com)
   - ELK Stack (Elasticsearch, Logstash, Kibana)

### Setup Sentry for Backend

```bash
npm install @sentry/node
```

Add to server.js:
```javascript
const Sentry = require("@sentry/node");

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 0.1
});
```

---

## Backup & Disaster Recovery

### Daily Backup Checklist

```bash
# Backup MongoDB
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net" --out=/backups/mongodump

# Backup uploaded files
tar -czf /backups/uploads-$(date +%Y%m%d).tar.gz ./server/uploads

# Upload to cloud storage (AWS S3, Google Cloud, Azure)
aws s3 cp /backups/mongodump s3://your-backup-bucket/
```

### Restore Procedure

```bash
# Restore MongoDB
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net" /backups/mongodump

# Restore uploaded files
tar -xzf /backups/uploads.tar.gz -C ./server/
```

---

## Performance Optimization

### Database
```javascript
// Add indexes for fast queries
db.users.createIndex({ email: 1 })
db.chats.createIndex({ userId: 1, createdAt: -1 })
```

### Caching
```javascript
// Implement Redis for caching
const redis = require('redis');
const client = redis.createClient();

// Cache AI responses for 24 hours
client.setex(`chat:${question}`, 86400, responseData);
```

### Image Optimization
```javascript
// Use sharp for image compression
const sharp = require('sharp');

sharp(req.file.path)
  .resize(1200, 1200, { fit: 'inside' })
  .jpeg({ quality: 80 })
  .toFile(outputPath);
```

---

## Domain & DNS Setup

### Purchase Domain
- GoDaddy, Namecheap, Google Domains

### DNS Configuration
```
A Record:     your-domain.com        → Backend IP
CNAME Record: www.your-domain.com    → your-domain.com
CNAME Record: api.your-domain.com    → Backend URL (if separate)
MX Records:   (if using email)        → Your email provider
```

---

## SSL/HTTPS Certificate

### Using Let's Encrypt (Free)
```bash
# Install Certbot
sudo apt-get install certbot

# Request certificate
sudo certbot certonly --standalone -d your-domain.com -d www.your-domain.com

# Auto-renew
sudo certbot renew --dry-run
```

### Using AWS Certificate Manager (Free with AWS)
- Go to AWS → Certificate Manager
- Request certificate
- Verify domain
- Use in CloudFront

---

## Monitoring Checklist

Daily:
- [ ] Check error logs
- [ ] Monitor API response times
- [ ] Check database size
- [ ] Verify backups completed

Weekly:
- [ ] Review performance metrics
- [ ] Check user growth
- [ ] Audit access logs
- [ ] Update dependencies

Monthly:
- [ ] Full security audit
- [ ] Load testing
- [ ] Disaster recovery test
- [ ] Feature planning

---

## Troubleshooting Production Issues

### Issue: Database Connection Drops
- [ ] Check MongoDB Atlas network access
- [ ] Verify connection string
- [ ] Increase connection pool size
- [ ] Implement connection retry logic

### Issue: High API Response Time
- [ ] Check database indices
- [ ] Implement response caching
- [ ] Scale backend (more instances)
- [ ] Optimize AI API usage

### Issue: Images Not Loading
- [ ] Verify CDN configuration
- [ ] Check CORS headers
- [ ] Verify file permissions
- [ ] Check disk space

### Issue: Google OAuth Not Working in Production
- [ ] Verify redirect URIs are HTTPS
- [ ] Check OAuth credentials
- [ ] Verify domain ownership
- [ ] Check browser console errors

---

## Cost Estimates (Monthly)

| Service | Free Tier | Paid | Purpose |
|---------|-----------|------|---------|
| Render Backend | ✓ (Limited) | $7-$100+ | Backend API |
| Vercel Frontend | ✓ | $20+ | Frontend hosting |
| MongoDB Atlas | ✓ (500MB) | $57-$400+ | Database |
| Groq API | ✓ (Limited) | $0.27/MLN | AI API |
| Backup Storage | - | $5-$50 | Data backup |
| Domain | - | $10-$15 | Domain name |
| **Total** | ~$40-60 | ~$250-600+ | All services |

---

## Post-Launch Monitoring

1. **User Analytics:**
   - Track login success rate
   - Monitor feature usage
   - Identify pain points

2. **Error Tracking:**
   - Monitor error rates
   - Set up alerts for critical errors
   - Review error patterns

3. **Performance:**
   - Track API response times
   - Monitor server CPU/memory
   - Check database query times

4. **Security:**
   - Monitor for suspicious activity
   - Review access logs
   - Update dependencies regularly

---

## Support & SLA

- **Uptime Target:** 99.5% (4.5 hours downtime/month)
- **Response Time:** < 2 seconds for API calls
- **Backup:** Daily automated backups
- **Recovery Time Objective (RTO):** 4 hours
- **Recovery Point Objective (RPO):** 1 hour

---

**Made with ❤️ for Production · Always Test Before Deploying**
