# 📚 ParentBridge AI - API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <your_token>
```

---

## 🔐 Auth Endpoints

### 1. Register User
**POST** `/auth/register`

Register a new parent account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "childName": "Tommy",
  "childGrade": "3rd"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors:**
- 400: Missing required fields
- 400: Email already exists
- 500: Server error

---

### 2. Login User
**POST** `/auth/login`

Login with email and password.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors:**
- 400: Missing email or password
- 401: Invalid credentials
- 500: Server error

---

### 3. Google OAuth Login
**POST** `/auth/google`

Login or register using Google OAuth token.

**Request:**
```json
{
  "idToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjEx..."
}
```

**Response (200):**
```json
{
  "message": "Google login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors:**
- 401: Invalid Google token
- 401: Google authentication failed
- 500: Server error

---

### 4. Verify Token
**GET** `/auth/verify`

Verify if JWT token is valid.

**Headers:**
```
Authorization: Bearer <your_token>
```

**Response (200):**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors:**
- 401: No token provided
- 401: Invalid token
- 404: User not found
- 500: Server error

---

## 👤 User Profile Endpoints

### 1. Get Profile
**GET** `/user/profile`

Get current user's profile information.

**Headers:**
```
Authorization: Bearer <your_token>
```

**Response (200):**
```json
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "childName": "Tommy",
    "childGrade": "3rd",
    "profilePicture": null,
    "createdAt": "2024-02-26T10:00:00Z"
  }
}
```

**Errors:**
- 401: No token or invalid token
- 404: User not found
- 500: Server error

---

### 2. Update Profile
**PUT** `/user/profile`

Update user profile information.

**Headers:**
```
Authorization: Bearer <your_token>
Content-Type: application/json
```

**Request:**
```json
{
  "name": "John Doe",
  "childName": "Tommy",
  "childGrade": "4th",
  "profilePicture": "https://..."
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "childName": "Tommy",
    "childGrade": "4th",
    "createdAt": "2024-02-26T10:00:00Z"
  }
}
```

**Errors:**
- 401: No token or invalid token
- 500: Server error

---

## 📚 Homework & Chat Endpoints

### 1. Submit Homework Question
**POST** `/homework/question`

Submit a homework question with optional image.

**Headers:**
```
Authorization: Bearer <your_token>
Content-Type: multipart/form-data
```

**Request (Form Data):**
```
question: "How do I solve 2x + 3 = 7?"
childGrade: "6th"
subject: "Mathematics"
image: [file] (optional, max 10MB)
```

**Response (201):**
```json
{
  "message": "Question submitted successfully",
  "chat": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "question": "How do I solve 2x + 3 = 7?",
    "childGrade": "6th",
    "subject": "Mathematics",
    "imageUrl": "/uploads/image-1234567890.jpg",
    "response": {
      "explanation": "To solve this equation, we need to isolate x...",
      "steps": [
        "Start with the equation 2x + 3 = 7",
        "Subtract 3 from both sides: 2x = 4",
        "Divide both sides by 2: x = 2"
      ],
      "example": "Similar example: 3x + 2 = 8. Steps: 3x = 6, x = 2",
      "parentTip": "Help your child understand each step rather than just giving the answer."
    },
    "createdAt": "2024-02-26T10:30:00Z"
  }
}
```

**Errors:**
- 400: Missing question or childGrade
- 400: Invalid file type (only JPG/PNG)
- 400: File too large
- 401: No token or invalid token
- 500: Server error, AI API failed

---

### 2. Get Chat History
**GET** `/homework/history?limit=10&page=1`

Get paginated chat history for user.

**Headers:**
```
Authorization: Bearer <your_token>
```

**Query Parameters:**
- `limit`: Number of results (default: 10)
- `page`: Page number (default: 1)

**Response (200):**
```json
{
  "chats": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "question": "How do I solve 2x + 3 = 7?",
      "childGrade": "6th",
      "subject": "Mathematics",
      "imageUrl": "/uploads/image-1234567890.jpg",
      "response": { ... },
      "rating": null,
      "createdAt": "2024-02-26T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "pages": 3
  }
}
```

**Errors:**
- 401: No token or invalid token
- 500: Server error

---

### 3. Get Single Chat
**GET** `/homework/:id`

Get details of a specific chat.

**Headers:**
```
Authorization: Bearer <your_token>
```

**URL Parameters:**
- `id`: Chat ID (MongoDB ObjectId)

**Response (200):**
```json
{
  "chat": {
    "_id": "507f1f77bcf86cd799439012",
    "question": "How do I solve 2x + 3 = 7?",
    "childGrade": "6th",
    "subject": "Mathematics",
    "imageUrl": "/uploads/image-1234567890.jpg",
    "response": { ... },
    "rating": 5,
    "feedback": "Very helpful!",
    "createdAt": "2024-02-26T10:30:00Z",
    "updatedAt": "2024-02-26T11:00:00Z"
  }
}
```

**Errors:**
- 401: No token or invalid token
- 404: Chat not found
- 500: Server error

---

### 4. Delete Chat
**DELETE** `/homework/:id`

Delete a specific chat.

**Headers:**
```
Authorization: Bearer <your_token>
```

**URL Parameters:**
- `id`: Chat ID

**Response (200):**
```json
{
  "message": "Chat deleted successfully"
}
```

**Errors:**
- 401: No token or invalid token
- 404: Chat not found
- 500: Server error

---

### 5. Rate AI Response
**POST** `/homework/:id/rate`

Rate and provide feedback on AI response.

**Headers:**
```
Authorization: Bearer <your_token>
Content-Type: application/json
```

**URL Parameters:**
- `id`: Chat ID

**Request:**
```json
{
  "rating": 5,
  "feedback": "Very helpful and clear explanation"
}
```

**Response (200):**
```json
{
  "message": "Rating saved successfully",
  "chat": {
    "_id": "507f1f77bcf86cd799439012",
    "rating": 5,
    "feedback": "Very helpful and clear explanation",
    "updatedAt": "2024-02-26T11:00:00Z"
  }
}
```

**Errors:**
- 400: Rating must be between 1 and 5
- 401: No token or invalid token
- 404: Chat not found
- 500: Server error

---

## 📊 Data Models

### User Schema
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed),
  googleId: String,
  profilePicture: String,
  childName: String,
  childGrade: String enum,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  createdAt: Date
}
```

### Chat Schema
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  question: String (required),
  imageUrl: String,
  childGrade: String enum (required),
  subject: String,
  response: {
    explanation: String,
    steps: [String],
    example: String,
    parentTip: String,
    fullResponse: String
  },
  rating: Number (1-5),
  feedback: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## ❌ Error Responses

### Standard Error Response
```json
{
  "message": "Error description",
  "error": "Additional error details (optional)"
}
```

### Common HTTP Status Codes
| Status | Meaning | Typical Cause |
|--------|---------|---------------|
| 200 | OK | Request succeeded |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid input/missing fields |
| 401 | Unauthorized | Missing or invalid token |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Backend error |

---

## 🔄 Request/Response Flow Example

### Complete Flow: Register → Login → Submit Question → Get Response

```
1. POST /auth/register
   Request: {name, email, password, childName, childGrade}
   Response: {token, user}

2. POST /auth/login (for returning users)
   Request: {email, password}
   Response: {token, user}

3. POST /homework/question
   Headers: Authorization: Bearer token
   Request: {question, childGrade, subject, image?}
   Response: {chat with AI response}

4. GET /homework/history
   Headers: Authorization: Bearer token
   Response: {array of chats, pagination}

5. POST /homework/:id/rate
   Headers: Authorization: Bearer token
   Request: {rating, feedback}
   Response: {updated chat}
```

---

## 🔍 Rate Limiting (Recommended for Production)

```
- Login: 5 requests per minute
- Register: 3 requests per hour
- Submit Question: 10 requests per hour
- Other endpoints: 100 requests per hour
```

---

## 🚀 API Response Times (Target)

| Endpoint | Target Time | Notes |
|----------|-------------|-------|
| Register | < 500ms | Simple validation |
| Login | < 300ms | Password check |
| Submit Question | 3-8 seconds | AI API call |
| Get History | < 500ms | Database query |
| Get Chat | < 200ms | Single record |
| Delete Chat | < 200ms | Database delete |
| Rate Response | < 200ms | Update operation |

---

## 💾 Database Indices (For Performance)

Recommended indices:
```javascript
// User collection
User.collection.createIndex({ email: 1 })
User.collection.createIndex({ googleId: 1 })
User.collection.createIndex({ createdAt: -1 })

// Chat collection
Chat.collection.createIndex({ userId: 1, createdAt: -1 })
Chat.collection.createIndex({ createdAt: -1 })
```

---

## 🔒 Security Best Practices

1. **Always use HTTPS** in production
2. **Never expose sensitive data** in response
3. **Implement rate limiting** to prevent abuse
4. **Validate all inputs** on backend
5. **Use strong JWT secrets** (32+ characters)
6. **Hash passwords** with bcrypt
7. **Implement CORS** properly
8. **Use environment variables** for secrets
9. **Log all auth attempts**
10. **Implement request timeout**

---

## 📞 Support & Issues

For API-related issues:
1. Check backend server is running
2. Verify token is valid
3. Check MongoDB connection
4. Review server logs for errors
5. Verify all environment variables are set

---

**Last Updated:** February 26, 2024
**Version:** 1.0.0
