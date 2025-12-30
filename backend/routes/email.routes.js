const express = require('express');
const { sendEmail, sendTestEmail, sendWelcomeEmail } = require('../services/mockEmailService');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Test email endpoint
router.post('/send', async (req, res) => {
  try {
    console.log('📧 Test email request received:', req.body);
    
    const { email, subject, message } = req.body;

    // Validate input
    if (!email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Email, subject, and message are required'
      });
    }

    // Validate email format
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address'
      });
    }

    // Send test email
    const result = await sendTestEmail(email, message);

    console.log('✅ Test email sent successfully');

    res.json({
      success: true,
      message: 'Email sent successfully',
      data: {
        messageId: result.messageId,
        statusCode: result.statusCode
      }
    });

  } catch (error) {
    console.error('❌ Test email error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to send email'
    });
  }
});

// Send welcome email (protected route)
router.post('/welcome', authMiddleware, async (req, res) => {
  try {
    console.log('📧 Welcome email request received');
    
    const { email, userName } = req.body;

    if (!email || !userName) {
      return res.status(400).json({
        success: false,
        message: 'Email and userName are required'
      });
    }

    const result = await sendWelcomeEmail(email, userName);

    console.log('✅ Welcome email sent successfully');

    res.json({
      success: true,
      message: 'Welcome email sent successfully',
      data: {
        messageId: result.messageId,
        statusCode: result.statusCode
      }
    });

  } catch (error) {
    console.error('❌ Welcome email error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to send welcome email'
    });
  }
});

// Send custom email (protected route)
router.post('/custom', authMiddleware, async (req, res) => {
  try {
    console.log('📧 Custom email request received');
    
    const { to, subject, htmlContent, textContent } = req.body;

    if (!to || !subject || !htmlContent) {
      return res.status(400).json({
        success: false,
        message: 'To, subject, and htmlContent are required'
      });
    }

    const result = await sendEmail(to, subject, htmlContent, textContent);

    console.log('✅ Custom email sent successfully');

    res.json({
      success: true,
      message: 'Email sent successfully',
      data: {
        messageId: result.messageId,
        statusCode: result.statusCode
      }
    });

  } catch (error) {
    console.error('❌ Custom email error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to send email'
    });
  }
});

module.exports = router;