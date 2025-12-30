// Mock Email Service - Works without real SendGrid API key
console.log('📧 Mock Email Service Initialized');

// Mock SendGrid functionality for development
const sendEmail = async (to, subject, htmlContent, textContent = null) => {
  try {
    console.log('📧 MOCK EMAIL SENT:');
    console.log('   To:', to);
    console.log('   Subject:', subject);
    console.log('   Content:', textContent || htmlContent.substring(0, 100) + '...');
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      messageId: `mock-${Date.now()}`,
      statusCode: 202
    };

  } catch (error) {
    console.error('❌ Mock email error:', error);
    throw new Error(`Mock email sending failed: ${error.message}`);
  }
};

// Send OTP email with beautiful template
const sendOTPEmail = async (email, otp, userName) => {
  const subject = 'Password Reset OTP - Agentic AI LMS';
  
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px;">🔐 Password Reset</h1>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 10px; margin-top: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <h2 style="color: #333; margin-top: 0;">Hello ${userName}!</h2>
        
        <p style="color: #666; font-size: 16px; line-height: 1.6;">
          You requested to reset your password for your Agentic AI LMS account. 
          Use the OTP below to proceed with password reset:
        </p>
        
        <div style="background: #f8f9fa; border: 2px dashed #667eea; border-radius: 10px; padding: 20px; text-align: center; margin: 30px 0;">
          <h1 style="color: #667eea; font-size: 36px; margin: 0; letter-spacing: 8px; font-family: 'Courier New', monospace;">
            ${otp}
          </h1>
          <p style="color: #666; margin: 10px 0 0 0; font-size: 14px;">
            This OTP is valid for 1 minute only
          </p>
        </div>
        
        <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 5px; padding: 15px; margin: 20px 0;">
          <p style="color: #856404; margin: 0; font-size: 14px;">
            <strong>⚠️ Security Notice:</strong> If you didn't request this password reset, please ignore this email. 
            Your account remains secure.
          </p>
        </div>
        
        <p style="color: #666; font-size: 14px; margin-top: 30px;">
          Best regards,<br>
          <strong>Agentic AI LMS Team</strong>
        </p>
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
        <p>This is an automated email. Please do not reply to this message.</p>
      </div>
    </div>
  `;

  console.log('🎯 SENDING OTP EMAIL:');
  console.log(`   📧 To: ${email}`);
  console.log(`   👤 User: ${userName}`);
  console.log(`   🔢 OTP: ${otp}`);
  console.log(`   ⏰ Valid for: 5 minutes`);

  return await sendEmail(email, subject, htmlContent);
};

// Send welcome email
const sendWelcomeEmail = async (email, userName) => {
  const subject = 'Welcome to Agentic AI LMS! 🎉';
  
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #667eea;">🎉 Welcome ${userName}!</h1>
      <p>Welcome to Agentic AI Learning Management System!</p>
      <p>You can now:</p>
      <ul>
        <li>📚 Upload and analyze PDF documents</li>
        <li>🤖 Get personalized AI tutoring</li>
        <li>📝 Generate intelligent quizzes</li>
        <li>📊 Track your learning progress</li>
      </ul>
    </div>
  `;

  console.log('🎉 SENDING WELCOME EMAIL:');
  console.log(`   📧 To: ${email}`);
  console.log(`   👤 User: ${userName}`);

  return await sendEmail(email, subject, htmlContent);
};

// Send test email
const sendTestEmail = async (email, message) => {
  const subject = 'Test Email from Agentic AI LMS';
  
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h1 style="color: #667eea;">📧 Test Email</h1>
      <p>This is a test email from Agentic AI LMS backend.</p>
      <p><strong>Message:</strong> ${message}</p>
      <p>✅ Email system is working correctly!</p>
      <hr>
      <p style="font-size: 12px; color: #666;">
        Sent at: ${new Date().toISOString()}<br>
        From: Agentic AI LMS Backend
      </p>
    </div>
  `;

  console.log('🧪 SENDING TEST EMAIL:');
  console.log(`   📧 To: ${email}`);
  console.log(`   💬 Message: ${message}`);

  return await sendEmail(email, subject, htmlContent);
};

module.exports = {
  sendEmail,
  sendOTPEmail,
  sendWelcomeEmail,
  sendTestEmail
};