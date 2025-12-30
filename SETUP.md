# Agentic AI - Development Setup

## Quick Start Guide

### 1. Backend Setup (Required for SignUp/SignIn)

**Option A: Quick Setup (No Database Required)**
```bash
# Navigate to backend folder
cd backend

# Quick install essential dependencies
node quick-setup.js

# Start the simple backend server
npm run simple
```

**Option B: Full Setup (With Database)**
```bash
# Navigate to backend folder
cd backend

# Install all dependencies
npm install

# Create environment file
cp .env.example .env

# Start the full backend server (requires MongoDB)
npm run dev
```

**Backend will run on:** http://localhost:5000

### 2. Frontend Setup

```bash
# Navigate to frontend folder (in a new terminal)
cd frontend

# Install dependencies (if not already done)
npm install

# Start the frontend development server
npm run dev
```

**Frontend will run on:** http://localhost:5173

### 3. Database Setup (Optional)

For full functionality, install MongoDB:

**Option A: Local MongoDB**
- Install MongoDB Community Edition
- Start MongoDB service
- Database will be created automatically

**Option B: MongoDB Atlas (Cloud)**
- Create free account at mongodb.com/atlas
- Get connection string
- Update MONGODB_URI in backend/.env

### 4. Testing the Setup

1. **Backend Health Check:**
   - Visit: http://localhost:5000/api/health
   - Should return: `{"success": true, "message": "Agentic AI Backend is running!"}`

2. **Frontend:**
   - Visit: http://localhost:5173
   - Navigate to Sign Up page
   - Try creating an account

### Common Issues

**"Server error (500)" Error:**
- ✅ **Fixed with simplified backend**
- Use simple backend: `cd backend && npm run simple`
- No database required for testing

**"Unexpected end of JSON input" Error:**
- ✅ **Fixed with better error handling**
- Usually means backend server is not running
- Start backend server: `cd backend && npm run simple`

**"Backend server not found" Error:**
- Backend is not running on port 5000
- Check if backend terminal shows "Simple Backend Server running on port 5000"

### Development Workflow

**Quick Start (Recommended):**
1. **Setup Backend:** `cd backend && node quick-setup.js`
2. **Start Backend:** `cd backend && npm run simple`
3. **Start Frontend:** `cd frontend && npm run dev` (new terminal)
4. **Both servers should be running simultaneously**

**Full Setup (With Database):**
1. **Start Backend:** `cd backend && npm run dev`
2. **Start Frontend:** `cd frontend && npm run dev` (new terminal)

### API Endpoints

- **POST /api/auth/register** - Create account
- **POST /api/auth/login** - Sign in
- **GET /api/health** - Server status

The frontend automatically proxies `/api/*` requests to `http://localhost:5000` during development.