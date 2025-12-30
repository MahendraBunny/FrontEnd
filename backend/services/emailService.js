const sgMail = require('@sendgrid/mail');

// Initialize SendGrid with API key
const initializeSendGrid = () => {
  const apiKey = process.env.SENDGRID_API_KEY;
  
  if (!apiKey) {
    throw new Error('SENDGRID_API_KEY is not defined in environment variables');
  }
  
  if (apiKey === 'your-sendgrid-api-key-here') {
    throw new Error('Please set a real SendGrid API key in .env file');
  }
  
  sgMail.setApiKey(apiKey);
  console.log('✅ SendGrid initialized successfully');
};

// Send email function with anti-spam optimizations
const sendEmail = async (to, subject, htmlContent, textContent = null, customHeaders = {}) => {
  try {
    // Initialize SendGrid if not already done
    if (!sgMail.apiKey) {
      initializeSendGrid();
    }

    const fromEmail = process.env.FROM_EMAIL || 'no-reply@agenticai-lms.com';
    const fromName = process.env.FROM_NAME || 'Agentic AI LMS';

    const msg = {
      to: to,
      from: {
        email: fromEmail,
        name: fromName
      },
      subject: subject,
      html: htmlContent,
      text: textContent || htmlContent.replace(/<[^>]*>/g, ''), // Strip HTML for text version
      // Categories for better deliverability
      categories: ['transactional']
    };

    console.log(`📧 Sending email to: ${to}`);
    console.log(`📧 Subject: ${subject}`);
    
    const response = await sgMail.send(msg);
    
    console.log('✅ Email sent successfully via SendGrid');
    console.log(`📊 Response status: ${response[0].statusCode}`);
    
    return {
      success: true,
      messageId: response[0].headers['x-message-id'],
      statusCode: response[0].statusCode
    };

  } catch (error) {
    console.error('❌ SendGrid email error:', error);
    
    // Handle SendGrid specific errors
    if (error.response) {
      console.error('📊 SendGrid error details:', error.response.body);
      throw new Error(`SendGrid error: ${error.response.body.errors?.[0]?.message || error.message}`);
    }
    
    throw new Error(`Email sending failed: ${error.message}`);
  }
};

// Send OTP email with simple, spam-resistant format
const sendOTPEmail = async (email, otp, userName) => {
  const subject = 'Your Agentic AI LMS Password Reset Code';
  
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset Code</title>
    </head>
    <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f8f9fa;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; padding: 30px;">
            <h1 style="color: #333333; text-align: center; margin-bottom: 30px;">Password Reset Request</h1>
            
            <p style="color: #333333; font-size: 16px;">Hello ${userName},</p>
            
            <p style="color: #555555; font-size: 16px; line-height: 1.6;">
                We received a request to reset your password for your Agentic AI Learning Management System account. 
                Please use the verification code below:
            </p>
            
            <div style="background: #f8f9fa; border: 2px solid #667eea; border-radius: 8px; padding: 20px; text-align: center; margin: 25px 0;">
                <div style="font-size: 28px; font-weight: bold; color: #667eea; letter-spacing: 3px; font-family: monospace;">
                    ${otp}
                </div>
                <p style="color: #666666; margin: 10px 0 0 0; font-size: 14px;">
                    This code expires in 1 minute
                </p>
            </div>
            
            <p style="color: #666666; font-size: 14px; background: #fff3cd; padding: 15px; border-radius: 6px;">
                <strong>Security Notice:</strong> If you did not request this password reset, please ignore this email. Your account remains secure.
            </p>
            
            <p style="color: #333333; font-size: 16px; margin-top: 30px;">
                Best regards,<br>
                <strong>Agentic AI LMS Support Team</strong>
            </p>
            
            <hr style="border: none; border-top: 1px solid #eeeeee; margin: 30px 0;">
            
            <p style="color: #999999; font-size: 12px; text-align: center;">
                This is an automated security email from Agentic AI LMS.<br>
                Please do not reply to this message.<br>
                © 2025 Agentic AI Learning Management System. All rights reserved.
            </p>
        </div>
    </body>
    </html>
  `;

  const textContent = `Hello ${userName},

We received a request to reset your password for your Agentic AI LMS account.

Your verification code is: ${otp}

This code expires in 1 minute.

If you did not request this password reset, please ignore this email.

Best regards,
Agentic AI LMS Support Team

© 2025 Agentic AI Learning Management System`;

  return await sendEmail(email, subject, htmlContent, textContent);
};

// Send welcome email
const sendWelcomeEmail = async (email, userName) => {
  const subject = 'Welcome to Agentic AI LMS! 🎉';
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Agentic AI LMS</title>
        <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
            .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center; }
            .header h1 { color: white; margin: 0; font-size: 28px; font-weight: 600; }
            .content { padding: 40px 30px; }
            .feature-box { background: #f8f9fa; border-radius: 8px; padding: 20px; margin: 20px 0; }
            .footer { background: #f8f9fa; padding: 20px; text-align: center; color: #666; font-size: 12px; }
            .button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎉 Welcome to Agentic AI LMS!</h1>
            </div>
            
            <div class="content">
                <h2 style="color: #333; margin-top: 0;">Hello ${userName}!</h2>
                
                <p style="color: #666; font-size: 16px; line-height: 1.6;">
                    Welcome to Agentic AI Learning Management System! We're excited to have you on board.
                </p>
                
                <div class="feature-box">
                    <h3 style="color: #333; margin-top: 0;">🚀 What you can do:</h3>
                    <ul style="color: #666; line-height: 1.8;">
                        <li>📚 Upload and analyze PDF documents</li>
                        <li>🤖 Get personalized AI tutoring</li>
                        <li>📝 Generate intelligent quizzes</li>
                        <li>📊 Track your learning progress</li>
                    </ul>
                </div>
                
                <p style="color: #666; font-size: 14px; margin-top: 30px;">
                    Best regards,<br>
                    <strong>Agentic AI LMS Team</strong>
                </p>
            </div>
            
            <div class="footer">
                <p>© 2025 Agentic AI LMS. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
  `;

  return await sendEmail(email, subject, htmlContent);
};

// Test email function
const sendTestEmail = async (email, message) => {
  const subject = 'Test Email from Agentic AI LMS';
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Test Email</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f4f4; }
            .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 8px; }
            .header { text-align: center; margin-bottom: 30px; }
            .content { color: #333; line-height: 1.6; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1 style="color: #667eea;">📧 Test Email</h1>
            </div>
            <div class="content">
                <p>This is a test email from Agentic AI LMS backend.</p>
                <p><strong>Message:</strong> ${message}</p>
                <p>If you received this email, the SendGrid integration is working correctly!</p>
                <hr>
                <p style="font-size: 12px; color: #666;">
                    Sent at: ${new Date().toISOString()}<br>
                    From: Agentic AI LMS Backend
                </p>
            </div>
        </div>
    </body>
    </html>
  `;

  return await sendEmail(email, subject, htmlContent);
};

module.exports = {
  sendEmail,
  sendOTPEmail,
  sendWelcomeEmail,
  sendTestEmail,
  initializeSendGrid
};