const express = require('express');
const { 
  register, 
  login, 
  getCurrentUser, 
  forgotPassword, 
  verifyOTP, 
  resetPassword,
  sendEmailVerification,
  verifyEmail,
  getServiceStatus
} = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Authentication routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, getCurrentUser);

// Password reset routes (Email only)
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);

// Email verification routes
router.post('/send-email-verification', sendEmailVerification);
router.post('/verify-email', verifyEmail);

// Service status
router.get('/service-status', getServiceStatus);

module.exports = router;