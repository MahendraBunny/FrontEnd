// Communication Service - Email Only (Twilio SMS Removed)
const emailService = require('./emailService');
const mockEmailService = require('./mockEmailService');

// Environment variables
const EMAIL_SERVICE_MODE = process.env.EMAIL_SERVICE_MODE || 'mock';

console.log('📧 Email Service Mode:', EMAIL_SERVICE_MODE);

// Email service selection
const getEmailService = () => {
  if (EMAIL_SERVICE_MODE === 'real') {
    try {
      // Check if SendGrid is properly configured
      if (!process.env.SENDGRID_API_KEY || 
          process.env.SENDGRID_API_KEY === 'your-real-sendgrid-api-key-here') {
        console.warn('⚠️ SendGrid not configured, falling back to mock email service');
        return mockEmailService;
      }
      return emailService;
    } catch (error) {
      console.warn('⚠️ SendGrid initialization failed, using mock email service:', error.message);
      return mockEmailService;
    }
  }
  return mockEmailService;
};

// Initialize services
const emailSvc = getEmailService();

// Unified OTP sending function - Email Only
const sendOTP = async (method, contact, otp, userName = 'User', purpose = 'verification') => {
  if (method !== 'email') {
    throw new Error('Only email verification is supported');
  }

  console.log(`📧 Sending ${purpose} OTP via email to:`, formatContact('email', contact));
  
  try {
    await emailSvc.sendOTPEmail(contact, otp, userName);
    console.log('✅ Email OTP sent successfully');
  } catch (error) {
    console.error('❌ Failed to send email OTP:', error);
    throw error;
  }
};

// Contact validation - Email Only
const validateContact = (method, contact) => {
  if (method !== 'email') {
    return false;
  }

  // Email validation
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(contact);
};

// Format contact for display - Email Only
const formatContact = (method, contact) => {
  if (method !== 'email') {
    return 'Invalid method';
  }

  // Email formatting (show first 3 chars + *** + domain)
  const [localPart, domain] = contact.split('@');
  if (localPart.length <= 3) {
    return `${localPart[0]}***@${domain}`;
  }
  return `${localPart.substring(0, 3)}***@${domain}`;
};

// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

module.exports = {
  // Core functions
  sendOTP,
  validateContact,
  formatContact,
  generateOTP,
  
  // Direct service access
  emailService: emailSvc,
  
  // Service info
  getServiceInfo: () => ({
    emailMode: EMAIL_SERVICE_MODE,
    emailServiceType: emailSvc === emailService ? 'real' : 'mock'
  })
};