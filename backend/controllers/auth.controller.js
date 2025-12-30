const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const communicationService = require('../services/communicationService');

// Register User
const register = async (req, res) => {
  try {
    console.log('📝 Registration request received:', req.body);
    
    const { fullName, name, email, password } = req.body;
    
    // Handle both fullName and name for compatibility
    const userName = fullName || name;
    
    if (!userName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Full name, email, and password are required'
      });
    }

    // Validate email format
    if (!communicationService.validateContact('email', email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ 
      email: email.toLowerCase().trim() 
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Hash password
    console.log('🔐 Hashing password...');
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log('✅ Password hashed successfully');

    // Create user
    console.log('👤 Creating new user...');
    const user = new User({
      fullName: userName.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword
    });

    await user.save();
    console.log('✅ User created successfully:', user.email);

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user._id,
        email: user.email 
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error('❌ Registration error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
};

// Login User
const login = async (req, res) => {
  try {
    console.log('🔐 Login request received for:', req.body.email);
    
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Find user by email
    console.log('🔍 Looking for user with email:', email);
    const user = await User.findOne({ 
      email: email.toLowerCase().trim() 
    });

    if (!user) {
      console.log('❌ User not found');
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    console.log('✅ User found:', user.email);

    // Check password
    console.log('🔍 Comparing password...');
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      console.log('❌ Invalid password');
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    console.log('✅ Password valid, generating token...');

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user._id,
        email: user.email 
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('✅ Login successful for user:', user.email);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.fullName, // For compatibility
        email: user.email,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.'
    });
  }
};

// Get Current User
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.fullName, // For compatibility
        email: user.email,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('❌ Get current user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user information'
    });
  }
};

// Forgot Password - Send OTP (Email Only)
const forgotPassword = async (req, res) => {
  try {
    console.log('📧 Forgot password request received:', req.body);
    
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    // Validate email format
    if (!communicationService.validateContact('email', email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address'
      });
    }

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    
    if (!user) {
      // Don't reveal if user exists or not for security
      return res.json({
        success: true,
        message: 'If an account with this email exists, an OTP has been sent.'
      });
    }

    // Generate OTP
    const otp = communicationService.generateOTP();
    console.log('🔢 Generated OTP for password reset:', otp);

    // Hash OTP for storage
    const otpHash = await bcrypt.hash(otp, 10);
    
    // Set OTP expiry (1 minute)
    const otpExpiry = new Date(Date.now() + 1 * 60 * 1000);

    // Update user with OTP details
    await User.findByIdAndUpdate(user._id, {
      otpHash,
      otpExpiry,
      otpType: 'email'
    });

    console.log('💾 OTP saved to database with expiry:', otpExpiry);

    // Send OTP via email
    try {
      await communicationService.sendOTP('email', user.email, otp, user.fullName, 'password reset');
      console.log('✅ OTP sent successfully via email to:', communicationService.formatContact('email', user.email));
    } catch (emailError) {
      console.error('❌ Failed to send OTP via email:', emailError);
      
      // Clear OTP from database if sending failed
      await User.findByIdAndUpdate(user._id, {
        otpHash: null,
        otpExpiry: null,
        otpType: null
      });

      return res.status(500).json({
        success: false,
        message: 'Failed to send verification email. Please try again.'
      });
    }

    res.json({
      success: true,
      message: 'OTP sent to your email address. Please check your inbox.',
      data: {
        method: 'email',
        contact: communicationService.formatContact('email', user.email)
      }
    });

  } catch (error) {
    console.error('❌ Forgot password error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process forgot password request. Please try again.'
    });
  }
};

// Verify OTP (Email Only)
const verifyOTP = async (req, res) => {
  try {
    console.log('🔍 OTP verification request received:', req.body);
    
    const { email, otp } = req.body;

    // Validate required fields
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and OTP are required'
      });
    }

    // Validate email format
    if (!communicationService.validateContact('email', email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address'
      });
    }

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if OTP exists and hasn't expired
    if (!user.otpHash || !user.otpExpiry) {
      return res.status(400).json({
        success: false,
        message: 'No OTP found. Please request a new one.'
      });
    }

    if (user.otpExpiry < new Date()) {
      // Clear expired OTP
      await User.findByIdAndUpdate(user._id, {
        otpHash: null,
        otpExpiry: null,
        otpType: null
      });

      return res.status(400).json({
        success: false,
        message: 'OTP has expired. Please request a new one.'
      });
    }

    // Verify OTP
    console.log('🔍 Verifying OTP...');
    const isOTPValid = await bcrypt.compare(otp.toString(), user.otpHash);
    
    if (!isOTPValid) {
      console.log('❌ Invalid OTP provided');
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP. Please check and try again.'
      });
    }

    console.log('✅ OTP verified successfully');

    // Clear OTP from database
    await User.findByIdAndUpdate(user._id, {
      otpHash: null,
      otpExpiry: null,
      otpType: null
    });

    // Generate a temporary token for password reset
    const resetToken = jwt.sign(
      { 
        userId: user._id,
        purpose: 'password-reset'
      },
      process.env.JWT_SECRET,
      { expiresIn: '15m' } // 15 minutes to reset password
    );

    res.json({
      success: true,
      message: 'OTP verified successfully',
      resetToken
    });

  } catch (error) {
    console.error('❌ OTP verification error:', error);
    res.status(500).json({
      success: false,
      message: 'OTP verification failed. Please try again.'
    });
  }
};

// Reset Password
const resetPassword = async (req, res) => {
  try {
    console.log('🔐 Password reset request received');
    
    const { resetToken, newPassword } = req.body;

    if (!resetToken || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Reset token and new password are required'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long'
      });
    }

    // Verify reset token
    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
      
      if (decoded.purpose !== 'password-reset') {
        throw new Error('Invalid token purpose');
      }
    } catch (tokenError) {
      console.log('❌ Invalid or expired reset token');
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset token. Please request a new password reset.'
      });
    }

    // Find user
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Hash new password
    console.log('🔐 Hashing new password...');
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    await User.findByIdAndUpdate(user._id, {
      password: hashedPassword
    });

    console.log('✅ Password reset successfully for user:', user.email);

    res.json({
      success: true,
      message: 'Password reset successfully. You can now login with your new password.'
    });

  } catch (error) {
    console.error('❌ Password reset error:', error);
    res.status(500).json({
      success: false,
      message: 'Password reset failed. Please try again.'
    });
  }
};

// Send Email Verification
const sendEmailVerification = async (req, res) => {
  try {
    console.log('📧 Email verification request received:', req.body);
    
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    // Validate email format
    if (!communicationService.validateContact('email', email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address'
      });
    }

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.emailVerified) {
      return res.json({
        success: true,
        message: 'Email is already verified'
      });
    }

    // Generate verification code
    const verificationCode = communicationService.generateOTP();
    console.log('🔢 Generated email verification code:', verificationCode);

    // Hash verification code for storage
    const verificationHash = await bcrypt.hash(verificationCode, 10);
    
    // Set verification expiry (30 minutes)
    const verificationExpiry = new Date(Date.now() + 30 * 60 * 1000);

    // Update user with verification details
    await User.findByIdAndUpdate(user._id, {
      emailVerificationToken: verificationHash,
      emailVerificationExpiry: verificationExpiry
    });

    console.log('💾 Email verification code saved to database');

    // Send verification email
    try {
      await communicationService.sendOTP('email', user.email, verificationCode, user.fullName, 'email verification');
      console.log('✅ Email verification code sent to:', user.email);
    } catch (error) {
      console.error('❌ Failed to send email verification:', error);
      
      // Clear verification data if sending failed
      await User.findByIdAndUpdate(user._id, {
        emailVerificationToken: null,
        emailVerificationExpiry: null
      });

      return res.status(500).json({
        success: false,
        message: 'Failed to send verification email. Please try again.'
      });
    }

    res.json({
      success: true,
      message: 'Verification code sent to your email address',
      data: {
        email: communicationService.formatContact('email', user.email)
      }
    });

  } catch (error) {
    console.error('❌ Send email verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email verification. Please try again.'
    });
  }
};

// Verify Email
const verifyEmail = async (req, res) => {
  try {
    console.log('📧 Email verification request received:', req.body);
    
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({
        success: false,
        message: 'Email and verification code are required'
      });
    }

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.emailVerified) {
      return res.json({
        success: true,
        message: 'Email is already verified'
      });
    }

    // Check if verification code exists and hasn't expired
    if (!user.emailVerificationToken || !user.emailVerificationExpiry) {
      return res.status(400).json({
        success: false,
        message: 'No verification code found. Please request a new one.'
      });
    }

    if (user.emailVerificationExpiry < new Date()) {
      // Clear expired verification data
      await User.findByIdAndUpdate(user._id, {
        emailVerificationToken: null,
        emailVerificationExpiry: null
      });

      return res.status(400).json({
        success: false,
        message: 'Verification code has expired. Please request a new one.'
      });
    }

    // Verify code
    console.log('🔍 Verifying email verification code...');
    const isCodeValid = await bcrypt.compare(code.toString(), user.emailVerificationToken);
    
    if (!isCodeValid) {
      console.log('❌ Invalid verification code provided');
      return res.status(400).json({
        success: false,
        message: 'Invalid verification code. Please check and try again.'
      });
    }

    console.log('✅ Email verification code verified successfully');

    // Update user as verified and clear verification data
    await User.findByIdAndUpdate(user._id, {
      emailVerified: true,
      emailVerificationToken: null,
      emailVerificationExpiry: null
    });

    console.log('✅ Email verified successfully for user:', user.email);

    res.json({
      success: true,
      message: 'Email verified successfully'
    });

  } catch (error) {
    console.error('❌ Email verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Email verification failed. Please try again.'
    });
  }
};

// Get Service Status
const getServiceStatus = async (req, res) => {
  try {
    const serviceInfo = communicationService.getServiceInfo();
    
    res.json({
      success: true,
      services: {
        email: {
          mode: serviceInfo.emailMode,
          type: serviceInfo.emailServiceType,
          available: true
        }
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Service status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get service status'
    });
  }
};

module.exports = {
  register,
  login,
  getCurrentUser,
  forgotPassword,
  verifyOTP,
  resetPassword,
  sendEmailVerification,
  verifyEmail,
  getServiceStatus
};