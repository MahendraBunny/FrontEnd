// Test the new email and SMS verification system
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/auth';

// Test data
const testUser = {
  fullName: 'Test User',
  email: `test${Date.now()}@example.com`, // Unique email
  phone: '+1234567890',
  password: 'TestPass123!'
};

async function testNewVerificationSystem() {
  console.log('🧪 Testing New Email & SMS Verification System\n');

  try {
    // 1. Test service status
    console.log('1️⃣ Testing service status...');
    const statusResponse = await axios.get(`${BASE_URL}/service-status`);
    console.log('✅ Service Status:', statusResponse.data.data.services);
    console.log('');

    // 2. Register a test user
    console.log('2️⃣ Registering test user...');
    const registerResponse = await axios.post(`${BASE_URL}/register`, testUser);
    console.log('✅ User registered:', registerResponse.data.message);
    const token = registerResponse.data.data.token;
    console.log('');

    // 3. Test forgot password with email
    console.log('3️⃣ Testing forgot password with EMAIL...');
    const forgotEmailResponse = await axios.post(`${BASE_URL}/forgot-password`, {
      method: 'email',
      email: testUser.email
    });
    console.log('✅ Email OTP sent:', forgotEmailResponse.data.message);
    console.log('');

    // 4. Test forgot password with SMS
    console.log('4️⃣ Testing forgot password with SMS...');
    const forgotSmsResponse = await axios.post(`${BASE_URL}/forgot-password`, {
      method: 'sms',
      phone: testUser.phone
    });
    console.log('✅ SMS OTP sent:', forgotSmsResponse.data.message);
    console.log('');

    // 5. Test email verification
    console.log('5️⃣ Testing email verification...');
    const emailVerifyResponse = await axios.post(`${BASE_URL}/send-email-verification`, {
      email: testUser.email
    });
    console.log('✅ Email verification sent:', emailVerifyResponse.data.message);
    console.log('');

    // 6. Test phone verification
    console.log('6️⃣ Testing phone verification...');
    const phoneVerifyResponse = await axios.post(`${BASE_URL}/send-phone-verification`, {
      phone: testUser.phone
    });
    console.log('✅ Phone verification sent:', phoneVerifyResponse.data.message);
    console.log('');

    // 7. Test protected route
    console.log('7️⃣ Testing protected route...');
    const userResponse = await axios.get(`${BASE_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ User data retrieved:', userResponse.data.data.user.fullName);
    console.log('');

    console.log('🎉 All tests passed! New verification system is working perfectly!');
    console.log('');
    console.log('📋 Summary:');
    console.log('✅ Service status endpoint working');
    console.log('✅ User registration working');
    console.log('✅ Email OTP for password reset working');
    console.log('✅ SMS OTP for password reset working');
    console.log('✅ Email verification working');
    console.log('✅ Phone verification working');
    console.log('✅ Protected routes working');
    console.log('');
    console.log('💡 Check backend console for OTP codes (using mock services)');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data?.message || error.message);
    if (error.response?.data) {
      console.error('📊 Error details:', error.response.data);
    }
  }
}

// Run the test
testNewVerificationSystem();