// Test Email-Only Authentication Flow
// This script tests the complete email-only authentication system

const API_BASE = 'http://localhost:5000';

async function testEmailOnlyAuth() {
  console.log('🧪 Testing Email-Only Authentication System');
  console.log('=' .repeat(50));

  const testEmail = `test${Date.now()}@example.com`;
  const testPassword = 'TestPassword123';
  const testName = 'Test User';

  try {
    // Test 1: Register new user
    console.log('\n1️⃣ Testing User Registration...');
    const registerResponse = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: testName,
        email: testEmail,
        password: testPassword
      })
    });

    const registerData = await registerResponse.json();
    console.log('Register Response:', registerData.success ? '✅ SUCCESS' : '❌ FAILED');
    
    if (!registerData.success) {
      console.log('Error:', registerData.message);
      return;
    }

    const authToken = registerData.token;
    console.log('Auth Token:', authToken ? '✅ Generated' : '❌ Missing');

    // Test 2: Login with credentials
    console.log('\n2️⃣ Testing User Login...');
    const loginResponse = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testEmail,
        password: testPassword
      })
    });

    const loginData = await loginResponse.json();
    console.log('Login Response:', loginData.success ? '✅ SUCCESS' : '❌ FAILED');

    // Test 3: Get current user
    console.log('\n3️⃣ Testing Get Current User...');
    const userResponse = await fetch(`${API_BASE}/api/auth/me`, {
      headers: { 
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });

    const userData = await userResponse.json();
    console.log('Get User Response:', userData.success ? '✅ SUCCESS' : '❌ FAILED');
    
    if (userData.success) {
      console.log('User Data:', {
        email: userData.user.email,
        name: userData.user.name,
        emailVerified: userData.user.emailVerified
      });
    }

    // Test 4: Forgot Password (Email Only)
    console.log('\n4️⃣ Testing Forgot Password (Email Only)...');
    const forgotResponse = await fetch(`${API_BASE}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail })
    });

    const forgotData = await forgotResponse.json();
    console.log('Forgot Password Response:', forgotData.success ? '✅ SUCCESS' : '❌ FAILED');
    console.log('Message:', forgotData.message);

    // Test 5: Service Status (Should show email only)
    console.log('\n5️⃣ Testing Service Status...');
    const statusResponse = await fetch(`${API_BASE}/api/auth/service-status`);
    const statusData = await statusResponse.json();
    console.log('Service Status Response:', statusData.success ? '✅ SUCCESS' : '❌ FAILED');
    
    if (statusData.success) {
      console.log('Available Services:', statusData.services);
      console.log('Email Service:', statusData.services.email ? '✅ Available' : '❌ Not Available');
      console.log('SMS Service:', statusData.services.sms ? '❌ Still Present (ERROR!)' : '✅ Removed');
    }

    console.log('\n🎉 Email-Only Authentication Test Complete!');
    console.log('=' .repeat(50));

  } catch (error) {
    console.error('❌ Test Failed:', error.message);
  }
}

// Run the test
testEmailOnlyAuth();