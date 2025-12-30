# 🧪 Authentication Flow Test

## Test the Complete User Flow:

### 1. **Create Account Flow:**
- Go to: http://localhost:5173/signup
- Fill out the form with:
  - Name: Test User
  - Email: test@example.com
  - Phone: +91 1234567890 (optional)
  - Password: password123
- Click "Create Account"
- Should show: "Account created successfully! Redirecting to sign in..."
- Should redirect to: http://localhost:5173/signin

### 2. **Sign In Flow:**
- Should be on: http://localhost:5173/signin
- Fill out the form with:
  - Email: test@example.com
  - Password: password123
- Click "Sign In"
- Should redirect to: http://localhost:5173/dashboard
- Should show user data: Name, Email, Join Date
- Should have Logout button

### 3. **Protected Route Test:**
- Try visiting: http://localhost:5173/dashboard directly
- If not logged in → Should redirect to /signin
- If logged in → Should show dashboard with user data

### 4. **Session Persistence Test:**
- Login successfully
- Refresh the page
- Should stay logged in and show dashboard

### 5. **Logout Test:**
- Click "Logout" button on dashboard
- Should redirect to: http://localhost:5173/login
- Try accessing /dashboard → Should redirect to login

## Expected Results:
✅ Registration → Sign In redirect
✅ Sign In → Dashboard redirect  
✅ Dashboard shows real user data from backend
✅ Protected routes work correctly
✅ Session persists across page refreshes
✅ Logout clears session and redirects

## Servers Required:
- Backend: http://localhost:5000 (node server.js)
- Frontend: http://localhost:5173 (npm run dev)