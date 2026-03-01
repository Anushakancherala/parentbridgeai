# ParentBridge AI - Complete Setup Guide

A production-ready AI web application for helping parents support their children's homework without directly giving answers.

## 🚀 Features

✅ **User Authentication**
- Email/Password Registration & Login
- Google OAuth Integration
- JWT Token-based Authentication
- Secure password hashing with bcrypt

✅ **Dashboard**
- Beautiful, modern UI with Tailwind CSS
- Text question input
- Image upload capability (JPG/PNG)
- Child grade & subject selection
- Real-time AI response loading animation

✅ **AI Homework Guidance**
- Groq AI API Integration (Mixtral 8x7b)
- Structured guidance format:
  - Simple explanation
  - Step-by-step teaching method
  - Practical examples
  - Parent tips
- Grade-appropriate responses

✅ **Image Processing**
- Multer file upload handling
- Secure storage in uploads folder
- Image format validation
- Size limit enforcement (10MB)

✅ **Chat History**
- MongoDB database storage
- View previous conversations
- Delete chats
- Pagination support
- Rating & feedback system

✅ **User Profile**
- Profile editing
- Child information management
- Grade selection
- Account settings

✅ **UI/UX Design**
- Soft gradient background (Blue → Purple → Pink)
- Glassmorphism effect with backdrop blur
- Smooth Framer Motion animations
- Fully responsive design
- Mobile-friendly interface

## 📋 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT + bcrypt
- **File Upload:** Multer
- **External API:** Groq AI (Mixtral 8x7b)
- **OAuth:** Google Auth

### Frontend
- **Library:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Routing:** React Router
- **HTTP Client:** Axios
- **State Management:** Zustand
- **Notifications:** React Toastify

## 🔧 Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn
- MongoDB Atlas account
- Google OAuth credentials
- Groq API key (free from groq.com)

### Backend Setup

1. **Navigate to server directory:**
```bash
cd server
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
cp .env.example .env
```

4. **Configure .env:**
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/parentbridge
JWT_SECRET=your-secret-key-here-min-32-characters
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GROQ_API_KEY=your-groq-api-key
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
```

5. **Start server:**
```bash
# Development with nodemon
npm run dev

# Production
npm start
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
```bash
cd client
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env.local file:**
```
VITE_API_URL=http://localhost:5000/api
```

4. **Start development server:**
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🔑 Getting API Keys

### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Add authorized redirect URIs: `http://localhost:5173`
6. Copy Client ID and Secret

### MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get the connection string
4. Replace username and password in MONGODB_URI

### Groq API
1. Visit [groq.com](https://groq.com) and sign up
2. Get your API key from dashboard
3. Add to .env as GROQ_API_KEY

## 📁 Project Structure

```
parentbridge-ai/
├── server/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── homeworkController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Chat.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── homeworkRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── uploads/ (generated at runtime)
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── ChatHistory.jsx
│   │   ├── components/
│   │   │   ├── Navigation.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── authStore.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── toast.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .gitignore
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - Email/password login
- `POST /api/auth/google` - Google OAuth login
- `GET /api/auth/verify` - Verify JWT token

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Homework/Chat
- `POST /api/homework/question` - Submit homework question
- `GET /api/homework/history` - Get chat history
- `GET /api/homework/:id` - Get single chat
- `DELETE /api/homework/:id` - Delete chat
- `POST /api/homework/:id/rate` - Rate AI response

## 🎯 Usage Flow

1. **User Registration/Login**
   - Register with name, email, password
   - Or login with Google OAuth
   - JWT token stored in localStorage

2. **Submit Homework**
   - Enter homework question
   - Select child's grade
   - Select subject (optional)
   - Upload image (optional)
   - Click "Get AI Guidance"

3. **Receive AI Response**
   - Simple explanation
   - Step-by-step teaching guide
   - Practical example
   - Parent tips for guidance

4. **Track History**
   - View all previous questions
   - See AI responses
   - Delete old chats
   - Rate responses

## 🎨 Design Highlights

- **Color Scheme:** Soft blue (#667eea) → Purple (#764ba2) → Pink (#f5576c)
- **Typography:** Clean, readable fonts
- **Interactive Elements:** Smooth hover effects, button animations
- **Responsive:** Works on mobile, tablet, desktop
- **Accessible:** Proper contrast, readable text sizes

## 🚀 Deployment

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Build command: `npm run build`
4. Deploy

## 📝 Notes

- AI responses use Groq Mixtral 8x7b model for fast, efficient processing
- Images are stored locally; organize uploads periodically
- Implement image deletion cleanup for production
- Consider implementing email verification for security
- Add password reset functionality for user convenience
- Implement rate limiting for API endpoints
- Add logging service for production monitoring

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Verify connection string format
- Check IP whitelist in MongoDB Atlas
- Ensure network access is enabled

**Image Upload Issues:**
- Check file size (max 10MB)
- Verify file type (JPG/PNG only)
- Ensure uploads folder exists

**AI Response Errors:**
- Verify Groq API key
- Check API rate limits
- Review Groq API documentation

## 📄 License

This project is created for educational purposes.

## 🤝 Support

For issues or questions, please refer to the documentation or contact support.

---

**Made with ❤️ for Parents · Powered by Groq AI**
