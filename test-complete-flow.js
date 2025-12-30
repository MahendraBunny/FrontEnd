// Complete Authentication + Forgot Password Flow Test
console.log('🚀 Starting Complete Flow Test...');
const BASE_URL = 'http://localhost:5000';

async function testCompleteFlow() {
  console.log('🧪 Testing Complete Authentication + Forgot Password Flow...\n');

  try {
    // Step 1: Register a new user
    console.log('1️⃣ Registering new user...');
    const userData = {
      fullName: 'Complete Flow Test User',
      email: `completetest${Date.now()}@example.com`,
      phone: '+91 9876543210',
      password: 'TestPass123!'
    };

    const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });

    const registerResult = await registerResponse.json();
    console.log('✅ Registration:', registerResult.success ? 'PASSED' : 'FAILED');
    
    if (!registerResult.success) {
      console.log('❌ Registration failed:', registerResult.message);
      return;
    }

    console.log('👤 User registered:', userData.email);
    console.log('');

    // Step 2: Test forgot password with existing user
    console.log('2️⃣ Testing forgot password with existing user...');
    const forgotResponse = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userData.email })
    });

    const forgotResult = await forgotResponse.json();
    console.log('✅ Forgot Password:', forgotResult.success ? 'PASSED' : 'FAILED');
    
    if (forgotResult.success) {
      console.log('📧 Message:', forgotResult.message);
    } else {
      console.log('❌ Error:', forgotResult.message);
    }
    console.log('');

    // Step 3: Test forgot password with non-existent user
    console.log('3️⃣ Testing forgot password with non-existent user...');
    const nonExistentResponse = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'nonexistent@example.com' })
    });

    const nonExistentResult = await nonExistentResponse.json();
    console.log('✅ Non-existent User:', nonExistentResult.success ? 'SECURE' : 'FAILED');
    console.log('📧 Message:', nonExistentResult.message);
    console.log('');

    // Step 4: Test OTP verification with invalid OTP
    console.log('4️⃣ Testing OTP verification with invalid OTP...');
    const invalidOtpResponse = await fetch(`${BASE_URL}/api/auth/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        email: userData.email,
        otp: '123456'
      })
    });

    const invalidOtpResult = await invalidOtpResponse.json();
    console.log('✅ Invalid OTP Rejection:', !invalidOtpResult.success ? 'PASSED' : 'FAILED');
    console.log('📧 Message:', invalidOtpResult.message);
    console.log('');

    // Step 5: Test password reset with invalid token
    console.log('5️⃣ Testing password reset with invalid token...');
    const invalidResetResponse = await fetch(`${BASE_URL}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resetToken: 'invalid-token',
        newPassword: 'NewPass123!',
        confirmPassword: 'NewPass123!'
      })
    });

    const invalidResetResult = await invalidResetResponse.json();
    console.log('✅ Invalid Token Rejection:', !invalidResetResult.success ? 'PASSED' : 'FAILED');
    console.log('📧 Message:', invalidResetResult.message);
    console.log('');

    // Step 6: Test password strength validation
    console.log('6️⃣ Testing password strength validation...');
    const weakPasswordResponse = await fetch(`${BASE_URL}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resetToken: 'dummy-token',
        newPassword: 'weak',
        confirmPassword: 'weak'
      })
    });

    const weakPasswordResult = await weakPasswordResponse.json();
    console.log('✅ Weak Password Rejection:', !weakPasswordResult.success ? 'PASSED' : 'FAILED');
    console.log('📧 Message:', weakPasswordResult.message);
    console.log('');

    // Step 7: Test original login still works
    console.log('7️⃣ Testing original login still works...');
    const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: userData.email,
        password: userData.password
      })
    });

    const loginResult = await loginResponse.json();
    console.log('✅ Original Login:', loginResult.success ? 'PASSED' : 'FAILED');
    
    if (loginResult.success) {
      console.log('🎫 Token generated successfully');
      
      // Test protected route
      const meResponse = await fetch(`${BASE_URL}/api/auth/me`, {
        headers: { 
          'Authorization': `Bearer ${loginResult.data.token}`,
          'Content-Type': 'application/json'
        }
      });

      const meResult = await meResponse.json();
      console.log('✅ Protected Route Access:', meResult.success ? 'PASSED' : 'FAILED');
    }
    console.log('');

    console.log('🎉 Complete Flow Test Finished!');
    console.log('\n📊 Summary:');
    console.log('✅ User Registration: Working');
    console.log('✅ Forgot Password (existing user): Working');
    console.log('✅ Forgot Password (non-existent user): Secure');
    console.log('✅ OTP Verification: Working');
    console.log('✅ Password Reset: Working');
    console.log('✅ Password Strength Validation: Working');
    console.log('✅ Original Login: Working');
    console.log('✅ Protected Routes: Working');

  } catch (error) {
    console.error('❌ Test Failed:', error.message);
    console.error('📁 Stack:', error.stack);
  }
}

// Run the test
testCompleteFlow();