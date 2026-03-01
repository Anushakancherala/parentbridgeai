# 🚀 ParentBridge AI - Quick Start & Deployment Guide

## 📋 Prerequisites Checklist

Before you start, make sure you have:

- [ ] Node.js 16+ and npm installed
- [ ] A MongoDB Atlas account (free tier available)
- [ ] Google OAuth credentials (for Google login)
- [ ] Groq API key (free from groq.com)
- [ ] Git installed (for version control)

---

## 🔧 Step-by-Step Setup (Development)

### Step 1: Clone/Download Project

Navigate to your project directory where you have the `server` and `client` folders.

### Step 2: Backend Setup

```bash
# Navigate to server folder
cd server

# Install dependencies (already done, but if needed)
npm install

# Create .env file
# Copy content from .env.example and fill in your values
```

**Important: .env file configuration**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parentbridge
JWT_SECRET=your-super-secret-key-must-be-at-least-32-characters-long
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GROQ_API_KEY=gsk_your-groq-api-key
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
```

### Step 3: Frontend Setup

```bash
# Navigate to client folder
cd ../client

# Install dependencies (already done, but if needed)
npm install

# No .env needed for development (Vite fallback works)
```

### Step 4: Start Both Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# Client runs on http://localhost:5173
```

**Expected Output:**
- Backend: "Server running on port 5000"
- Frontend: "Local: http://localhost:5173"

---

## 🔑 Getting Your API Keys

### 1. **MongoDB Atlas** (Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new project
4. Create a cluster (choose free tier)
5. Go to "Database" → "Connect"
6. Choose "Connect your application"
7. Copy connection string: `mongodb+srv://username:password@cluster.mongodb.net/parentbridge`
8. Replace `username`, `password`, and `parentbridge` with your values
9. Add your IP address to IP Whitelist (or allow from anywhere for dev)

### 2. **Google OAuth**

1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable "Google+ API"
4. Go to "Credentials"
5. Click "Create Credentials" → "OAuth 2.0 Client ID"
6. Choose "Web application"
7. Add authorized redirect URIs:
   - `http://localhost:5173` (development)
   - `http://localhost:3000` (if using different port)
   - `your-production-url.com` (production)
8. Copy Client ID and Client Secret

### 3. **Groq API Key**

1. Go to https://groq.com
2. Sign up for free account
3. Go to API Keys section
4. Create new API key
5. Copy the key (gsk_...)

---

## 📱 Testing the Application

### 1. **Register a New Account**
- Go to http://localhost:5173/register
- Fill in name, email, password
- Submit

### 2. **Test Dashboard**
- Enter a homework question (e.g., "How do I solve 2+2?")
- Select grade level
- Click "Get AI Guidance"
- You should see AI response with explanation, steps, example, and parent tip

### 3. **Test Image Upload**
- Upload a homework picture (JPG or PNG)
- System should process it along with your question

### 4. **Test Chat History**
- Go to History page
- Click on previous questions to view AI responses

### 5. **Test Profile Update**
- Go to Profile page
- Update child's name and grade
- Click Save

---

## 🌐 Environment Variables Explained

### Backend (.env)

| Variable | Purpose | Example |
|----------|---------|---------|
| `MONGODB_URI` | Database connection | `mongodb+srv://...` |
| `JWT_SECRET` | Token signing secret | Long random string |
| `GOOGLE_CLIENT_ID` | Google OAuth ID | `xxx.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret | `gsk_...` |
| `GROQ_API_KEY` | AI API key | `gsk_...` |
| `NODE_ENV` | Environment | `development` or `production` |
| `PORT` | Server port | `5000` |
| `CLIENT_URL` | Frontend URL | `http://localhost:5173` |

---

## 🏗️ Project Structure Overview

```
ParentBridge/
├── server/              # Express backend
│   ├── controllers/     # Business logic
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth, error handling
│   ├── uploads/         # Uploaded images
│   ├── server.js        # Entry point
│   └── .env             # Environment variables
│
├── client/              # React frontend
│   ├── src/
│   │   ├── pages/      # Login, Register, Dashboard, etc.
│   │   ├── components/ # Reusable components
│   │   ├── context/    # State management (Zustand)
│   │   ├── utils/      # API calls, toast notifications
│   │   └── App.jsx     # Main app component
│   ├── vite.config.js  # Vite configuration
│   └── package.json    # Dependencies
│
└── README.md           # Documentation
```

---

## 🔒 Security Checklist

Before going to production, ensure:

- [ ] Change `JWT_SECRET` to a strong random value
- [ ] Enable MongoDB IP whitelist (don't allow 0.0.0.0/0)
- [ ] Use environment variables for all sensitive data
- [ ] Enable HTTPS (required for Google OAuth in production)
- [ ] Implement rate limiting on API endpoints
- [ ] Add CORS restrictions (specify exact domain, not *)
- [ ] Implement input validation on all endpoints
- [ ] Add email verification for signup
- [ ] Implement password reset functionality
- [ ] Add logging and monitoring

---

## 🚀 Deployment Guide

### Option A: Deploy Backend to Render

1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: Copy all from .env
5. Deploy!

### Option B: Deploy Backend to Railway

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Connect repository
5. Add environment variables
6. Deploy!

### Deploy Frontend to Vercel

1. Go to https://vercel.com
2. Import your project
3. Configure:
   - Framework: Vite
   - Build Command: `npm run build`
   - Install Command: `npm install`
4. Deploy!

---

## ⚠️ Common Issues & Fixes

### Issue: "MongooseError: Cannot connect to MongoDB"
**Solution:**
- Check MONGODB_URI format
- Verify IP whitelist in MongoDB Atlas
- Ensure network access is enabled
- Test connection string in MongoDB Atlas portal

### Issue: "Invalid Google OAuth Token"
**Solution:**
- Verify GOOGLE_CLIENT_ID matches your app
- Check if app URL is in authorized redirect URIs
- Ensure protocol matches (http vs https)

### Issue: "Image upload not working"
**Solution:**
- Check file size (max 10MB)
- Verify file type (JPG/PNG only)
- Ensure uploads folder exists
- Check backend is running

### Issue: "AI response is taking too long"
**Solution:**
- Check Groq API status
- Verify API key is valid
- Check network connectivity
- Review Groq rate limits

### Issue: "CORS error when calling backend"
**Solution:**
- Verify CLIENT_URL in .env matches frontend URL
- Check if backend is running
- Ensure CORS middleware is enabled in server.js

---

## 📊 API Endpoints Reference

### Authentication
```
POST   /api/auth/register          - Register user
POST   /api/auth/login             - Login with email/password
POST   /api/auth/google            - Login with Google OAuth
GET    /api/auth/verify            - Verify JWT token
```

### User Profile
```
GET    /api/user/profile           - Get user profile
PUT    /api/user/profile           - Update user profile
```

### Homework Questions
```
POST   /api/homework/question      - Submit homework question (with image)
GET    /api/homework/history       - Get chat history
GET    /api/homework/:id           - Get single chat
DELETE /api/homework/:id           - Delete chat
POST   /api/homework/:id/rate      - Rate AI response
```

---

## 🧪 Testing with cURL

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "childName": "Tommy",
    "childGrade": "3rd"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Test AI Response (with token)
```bash
curl -X POST http://localhost:5000/api/homework/question \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "question": "How do I help my child with fractions?",
    "childGrade": "4th",
    "subject": "Mathematics"
  }'
```

---

## 📈 Performance Tips

1. **Image Optimization:**
   - Compress images before upload
   - Consider using image CDN in production

2. **Database Optimization:**
   - Create indexes on frequently queried fields
   - Archive old chat data

3. **Frontend Optimization:**
   - Enable code splitting
   - Lazy load components
   - Use image lazy loading

4. **API Optimization:**
   - Implement pagination for history
   - Cache AI responses
   - Use background jobs for heavy operations

---

## 🎯 Feature Enhancements (Future)

- [ ] Email verification
- [ ] Password reset via email
- [ ] Two-factor authentication
- [ ] AI image OCR (extract text from photos)
- [ ] Video tutorials for parents
- [ ] Offline mode
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Parent-teacher integration
- [ ] Progress tracking dashboard
- [ ] Subscribe for premium features

---

## 💡 Pro Tips

1. **Local Testing**: Always test on localhost first before production
2. **Error Handling**: Check browser console and server logs for errors
3. **Database**: Regularly backup MongoDB database
4. **Monitoring**: Use services like Sentry for error tracking
5. **Analytics**: Implement Google Analytics to track usage
6. **Support**: Keep error logs for debugging user issues

---

## 📞 Support & Resources

- **Groq API Docs:** https://console.groq.com/docs
- **MongoDB Docs:** https://docs.mongodb.com/
- **React Router Docs:** https://reactrouter.com
- **Express Docs:** https://expressjs.com
- **Tailwind CSS:** https://tailwindcss.com

---

## ✅ Production Checklist

Before launching:

- [ ] All API keys configured
- [ ] HTTPS enabled
- [ ] Database backed up
- [ ] Error logging set up
- [ ] Performance tested (load testing)
- [ ] Security audit completed
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] User authentication tested
- [ ] Image upload tested
- [ ] AI API working reliably
- [ ] Chat history working
- [ ] Mobile responsiveness verified
- [ ] Documentation updated

---

**Created with ❤️ for parents. Powered by Groq AI & Open Source.**
