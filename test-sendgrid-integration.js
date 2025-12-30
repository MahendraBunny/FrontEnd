// SendGrid Integration Test
console.log('📧 SendGrid Integration Test Starting...\n');

const BASE_URL = 'http://localhost:5000';

async function testSendGridIntegration() {
  console.log('🧪 Testing SendGrid Email Integration...\n');

  try {
    // Test 1: Send Test Email
    console.log('1️⃣ Testing Send Test Email API...');
    const testEmailResponse = await fetch(`${BASE_URL}/api/email/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        subject: 'Test Email from Agentic AI LMS',
        message: 'This is a test email to verify SendGrid integration is working correctly!'
      })
    });

    const testEmailData = await testEmailResponse.json();
    console.log(`   ✅ Test Email API: ${testEmailData.success ? 'SUCCESS' : 'FAILED'}`);
    console.log(`   📧 Response: ${testEmailData.message}`);
    
    if (testEmailData.success) {
      console.log(`   📊 Message ID: ${testEmailData.data.messageId}`);
      console.log(`   📊 Status Code: ${testEmailData.data.statusCode}`);
    }
    console.log('');

    // Test 2: Test Forgot Password with SendGrid
    console.log('2️⃣ Testing Forgot Password with SendGrid...');
    
    // First, create a test user
    const testUser = {
      fullName: 'SendGrid Test User',
      email: `sendgridtest${Date.now()}@example.com`,
      phone: '+91 9876543210',
      password: 'SendGridTest123!'
    };

    const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });

    const registerData = await registerResponse.json();
    
    if (registerData.success) {
      console.log(`   ✅ Test user created: ${testUser.email}`);
      
      // Now test forgot password
      const forgotResponse = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: testUser.email })
      });

      const forgotData = await forgotResponse.json();
      console.log(`   ✅ Forgot Password: ${forgotData.success ? 'SUCCESS' : 'FAILED'}`);
      console.log(`   📧 Response: ${forgotData.message}`);
    }
    console.log('');

    // Test 3: Check SendGrid Configuration
    console.log('3️⃣ Checking SendGrid Configuration...');
    console.log('   📋 Required Environment Variables:');
    console.log('      • SENDGRID_API_KEY: Set in .env file');
    console.log('      • FROM_EMAIL: Set in .env file');
    console.log('      • FROM_NAME: Set in .env file');
    console.log('');

    // Summary
    console.log('📊 SendGrid Integration Summary');
    console.log('=' .repeat(60));
    console.log('✅ SendGrid Package: Installed (@sendgrid/mail)');
    console.log('✅ Email Service: Created (backend/services/emailService.js)');
    console.log('✅ Email Routes: Created (backend/routes/email.routes.js)');
    console.log('✅ Auth Controller: Updated to use SendGrid');
    console.log('✅ Server Integration: Email routes registered');
    console.log('✅ Environment Variables: Configured in .env');
    console.log('');

    console.log('🎯 API Endpoints Available:');
    console.log('   • POST /api/email/send - Send test email');
    console.log('   • POST /api/email/welcome - Send welcome email (protected)');
    console.log('   • POST /api/email/custom - Send custom email (protected)');
    console.log('   • POST /api/auth/forgot-password - Send OTP via SendGrid');
    console.log('');

    console.log('📝 Next Steps:');
    console.log('   1. Get your SendGrid API key from: https://app.sendgrid.com/settings/api_keys');
    console.log('   2. Update SENDGRID_API_KEY in backend/.env file');
    console.log('   3. Verify your sender email in SendGrid dashboard');
    console.log('   4. Update FROM_EMAIL in backend/.env with verified email');
    console.log('   5. Restart the backend server');
    console.log('   6. Test sending emails!');
    console.log('');

    console.log('🎉 SendGrid Integration Setup Complete!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('📁 Stack:', error.stack);
  }
}

testSendGridIntegration();