# ⏱️ Stopwatch Pro - Web Application

A modern, full-stack stopwatch web application with user authentication, lap tracking, session history, and data persistence using MongoDB.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Usage Guide](#-usage-guide)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## ✨ Features

### Core Stopwatch Functionality
- ⏱️ **Start/Pause/Resume** - Control the stopwatch with precision
- 🔄 **Reset** - Clear time and start fresh
- 📍 **Lap Recording** - Capture individual lap times
- 📊 **Lap History** - View all recorded laps with durations
- ⌨️ **Keyboard Shortcuts**:
  - `Space` - Start/Pause
  - `L` - Record Lap
  - `R` - Reset

### User Features
- 👤 **User Authentication** - Secure login and registration
- 📈 **Session History** - Save and view previous stopwatch sessions
- 💾 **Data Export** - Export laps as CSV or JSON
- 🌙 **Dark/Light Mode** - Toggle theme preference
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- ♿ **Accessibility** - Semantic HTML and keyboard navigation

### Advanced Features
- 🎨 **Modern UI** - Glassmorphism design with smooth animations
- 🔒 **Secure APIs** - JWT authentication and data protection
- 📡 **Real-time Updates** - Instant UI feedback
- 🚀 **Performance Optimized** - Efficient DOM updates and API calls

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, animations, responsive design
- **JavaScript (ES6+)** - Vanilla JS (no framework overhead)

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - REST API framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Tools & Libraries
- **Mongoose** - MongoDB ODM
- **Validator** - Input validation
- **Dotenv** - Environment variables
- **Nodemon** - Development server

---

## 📁 Project Structure

```
CODECRAFT_WD_02/
├── index.html              # Main HTML file
├── style.css               # Styles with theme support
├── script.js               # Frontend logic
├── README.md               # Project documentation
│
└── backend/
    ├── server.js           # Express server
    ├── package.json        # Dependencies
    ├── .env.example        # Environment variables template
    │
    ├── models/
    │   ├── User.js         # User schema
    │   └── Session.js      # Session schema
    │
    ├── routes/
    │   ├── auth.js         # Authentication routes
    │   └── sessions.js     # Session management routes
    │
    └── middleware/
        └── auth.js         # JWT verification middleware
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas account)
- Git (optional)

### Step 1: Clone or Download
```bash
# If you have git
git clone <repository-url>
cd CODECRAFT_WD_02

# Or simply extract the project folder
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the `backend` folder (copy from `.env.example`):

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/stopwatch-pro?retryWrites=true&w=majority

# JWT Secret (change in production!)
JWT_SECRET=your-secret-key-change-this
JWT_EXPIRE=7d

# CORS Origin
CORS_ORIGIN=http://localhost:3000
```

**Getting MongoDB Connection String:**

#### Option A: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/stopwatch-pro`
5. Replace `username`, `password`, and `cluster` with your actual values

#### Option B: Local MongoDB
```bash
# Install MongoDB Community Edition
# Then use: mongodb://localhost:27017/stopwatch-pro
```

---

## ⚙️ Configuration

### Frontend Configuration
Edit `script.js` to change API endpoint:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Backend Configuration
Key environment variables in `.env`:
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - Database connection string
- `JWT_SECRET` - Secret key for token signing (⚠️ change in production)
- `JWT_EXPIRE` - Token expiration (default: 7d)
- `CORS_ORIGIN` - Allowed frontend URL

---

## 🎯 Running the Application

### Development Mode

#### Terminal 1: Start Backend Server
```bash
cd backend
npm install  # First time only
npm run dev  # Runs with nodemon (auto-reload)
```

Output should show:
```
🚀 Server running on http://localhost:5000
📊 Health check: http://localhost:5000/api/health
✅ MongoDB connected successfully
```

#### Terminal 2: Open Frontend
```bash
# Use any local server or open:
# option 1 - Using Python (if installed)
python -m http.server 3000

# option 2 - Using Node.js http-server (need to install)
npm install -g http-server
http-server -p 3000

# option 3 - VS Code Live Server Extension
# Right-click index.html → "Open with Live Server"
```

Then open browser: `http://localhost:3000`

### Production Mode
```bash
cd backend
npm start
```

---

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201 Created
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "success": true,
  "token": "eyJhbGc...",
  "user": { ... }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "user": { ... }
}
```

### Session Endpoints

#### Save Session
```http
POST /api/sessions/save
Authorization: Bearer <token>
Content-Type: application/json

{
  "laps": ["00:01:20", "00:02:45", "00:05:00"],
  "totalTime": "00:05:00"
}

Response: 201 Created
{
  "success": true,
  "message": "Session saved successfully",
  "session": { ... }
}
```

#### Get History
```http
GET /api/sessions/history
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "count": 5,
  "sessions": [
    {
      "_id": "...",
      "userId": "...",
      "laps": ["00:01:20", "00:02:45"],
      "totalTime": "00:02:45",
      "lapCount": 2,
      "createdAt": "2026-04-03T10:30:00Z"
    }
  ]
}
```

#### Delete Session
```http
DELETE /api/sessions/<sessionId>
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "message": "Session deleted successfully"
}
```

#### Clear All Sessions
```http
DELETE /api/sessions/clear-all
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "message": "5 sessions deleted",
  "deletedCount": 5
}
```

#### Get Statistics
```http
GET /api/sessions/stats/summary
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "stats": {
    "totalSessions": 5,
    "totalLaps": 25,
    "averageLapsPerSession": "5.00",
    "lastSession": "2026-04-03T10:30:00Z"
  }
}
```

---

## 📖 Usage Guide

### First Time User
1. **Register Account**
   - Click "Get Started" or "Login" button
   - Switch to "Register" tab
   - Fill in name, email, and password
   - Submit to create account

2. **Start Stopwatch**
   - Press "▶️ Start" button or hit `Space`
   - Timer begins counting
   - Record laps by clicking "📍 Lap" or pressing `L`

3. **View Laps**
   - Laps appear in the "Lap Times" section
   - Shows lap number, time, and duration since last lap
   - Click 🗑️ to delete individual laps

4. **Export Data**
   - Click "💾 Export" button
   - Choose CSV or JSON format
   - File downloads automatically

5. **View History**
   - Click "📊 History" button
   - See all previous sessions
   - Delete individual sessions or "Clear All"

6. **Theme Toggle**
   - Click 🌙 (or ☀️) in navbar
   - Theme preference is saved

### Keyboard Shortcuts
- **Space** - Start/Pause stopwatch
- **L** - Record lap
- **R** - Reset stopwatch

---

## 🚀 Deployment

### Frontend Deployment (Netlify)

1. **Create Netlify Account**
   - Go to [netlify.com](https://www.netlify.com)
   - Sign up with GitHub

2. **Deploy**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=.
   ```

3. **Update Backend URL**
   - In `script.js`, change `API_BASE_URL` to production backend URL

### Backend Deployment (Render)

1. **Create Render Account**
   - Go to [render.com](https://www.render.com)
   - Connect GitHub repo

2. **Create Web Service**
   - Select backend folder
   - Set start command: `npm start`
   - Add environment variables from `.env`

3. **Deploy**
   - Click "Deploy"
   - Get service URL (e.g., `https://stopwatch-pro.onrender.com`)

### Database Deployment (MongoDB Atlas)

Already using MongoDB Atlas? Just ensure:
- Connection string is in production `.env`
- IP whitelist includes your server's IP
- Use strong passwords

---

## 🔧 Troubleshooting

### Backend Won't Connect to MongoDB
```
Error: MongoDB connection failed
```
**Solution:**
- Verify connection string in `.env`
- Check MongoDB Atlas IP whitelist
- Ensure network access is allowed
- Try local MongoDB: `mongodb://localhost:27017/stopwatch-pro`

### CORS Errors
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Update `CORS_ORIGIN` in backend `.env`
- Ensure frontend URL matches exactly
- Check backend is running on correct port

### Token Expired Error
```
Token is invalid or expired
```
**Solution:**
- Log out and log back in
- Clear `localStorage` in browser DevTools
- Extend token expiry in `.env`: `JWT_EXPIRE=30d`

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### Frontend Can't Find Backend
- Ensure backend is running: `http://localhost:5000/api/health` should return success
- Check `API_BASE_URL` in `script.js` matches backend URL
- Check browser console for detailed error messages

---

## 📱 Features Deep Dive

### Stopwatch Accuracy
- Uses `Date.now()` for millisecond precision
- Accounts for pause/resume timing
- No drift over long sessions

### Data Security
- Passwords hashed with bcryptjs (salt rounds: 10)
- JWT tokens secure API endpoints
- User sessions isolated by userId

### Responsive Design
- **Mobile** (< 480px) - Single column layout
- **Tablet** (480-768px) - Two-column layout
- **Desktop** (> 768px) - Full three-column layout
- Touch-friendly button sizes

### Performance
- Minimal DOM manipulation
- CSS animations hardware-accelerated
- Efficient timer updates (10ms intervals)
- Lazy load history only when needed

---

## 🤝 Contributing

### Report Issues
- Describe the bug clearly
- Include browser/OS information
- Provide steps to reproduce

### Suggested Improvements
- Sound effects for buttons
- PWA support (offline mode)
- Leaderboard feature
- Multiple timers
- Custom lap names
- Import/merge session data

---

## 📄 License

This project is licensed under the MIT License.

---

## 📞 Support

For issues or questions:
1. Check the **Troubleshooting** section
2. Review API documentation
3. Check browser console for errors
4. Verify backend is running and MongoDB is connected

---

## 🎉 Enjoy Using Stopwatch Pro!

Built with ❤️ using HTML5, CSS3, JavaScript, Node.js, Express, and MongoDB.

**Happy timing! ⏱️**
