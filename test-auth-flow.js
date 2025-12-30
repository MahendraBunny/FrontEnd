// Test Authentication Flow
console.log('🚀 Starting test script...');
const BASE_URL = 'http://localhost:5000';

// Check if fetch is available, if not use a simple alternative
if (typeof fetch === 'undefined') {
  console.log('⚠️ Fetch not available in this Node.js version. Please run with Node.js 18+ or install node-fetch');
  process.exit(1);
}

console.log('✅ Fetch is available, proceeding with tests...');

async function testAuthFlow() {
  console.log('🧪 Testing Authentication Flow...\n');

  try {
    // Test 1: Health Check
    console.log('1️⃣ Testing Health Check...');
    const healthResponse = await fetch(`${BASE_URL}/api/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health Check:', healthData.success ? 'PASSED' : 'FAILED');
    console.log('📊 Database Connected:', healthData.database.connected);
    console.log('');

    // Test 2: Register New User
    console.log('2️⃣ Testing User Registration...');
    const registerData = {
      fullName: 'Test Dashboard User',
      email: `testdash${Date.now()}@example.com`,
      phone: '+91 9876543210',
      password: 'testpass123'
    };

    const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerData)
    });

    const registerResult = await registerResponse.json();
    console.log('✅ Registration:', registerResult.success ? 'PASSED' : 'FAILED');
    
    if (registerResult.success) {
      console.log('👤 User ID:', registerResult.data.user.id);
      console.log('🎫 Token Generated:', !!registerResult.data.token);
      console.log('');

      // Test 3: Login with Same User
      console.log('3️⃣ Testing User Login...');
      const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: registerData.email,
          password: registerData.password
        })
      });

      const loginResult = await loginResponse.json();
      console.log('✅ Login:', loginResult.success ? 'PASSED' : 'FAILED');
      
      if (loginResult.success) {
        const token = loginResult.data.token;
        console.log('🎫 Login Token Generated:', !!token);
        console.log('');

        // Test 4: Get Current User (Protected Route)
        console.log('4️⃣ Testing Protected Route (/api/auth/me)...');
        const meResponse = await fetch(`${BASE_URL}/api/auth/me`, {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        const meResult = await meResponse.json();
        console.log('✅ Protected Route:', meResult.success ? 'PASSED' : 'FAILED');
        
        if (meResult.success) {
          console.log('👤 Current User:', meResult.data.user.fullName);
          console.log('📧 Email:', meResult.data.user.email);
        } else {
          console.log('❌ Protected Route Error:', meResult.message);
        }
        console.log('');

        // Test 5: Test Invalid Token
        console.log('5️⃣ Testing Invalid Token...');
        const invalidResponse = await fetch(`${BASE_URL}/api/auth/me`, {
          headers: { 
            'Authorization': 'Bearer invalid-token',
            'Content-Type': 'application/json'
          }
        });

        const invalidResult = await invalidResponse.json();
        console.log('✅ Invalid Token Rejection:', !invalidResult.success ? 'PASSED' : 'FAILED');
        console.log('');

      } else {
        console.log('❌ Login Failed:', loginResult.message);
      }
    } else {
      console.log('❌ Registration Failed:', registerResult.message);
    }

    console.log('🎉 Authentication Flow Test Complete!');

  } catch (error) {
    console.error('❌ Test Failed:', error.message);
    console.error('📁 Stack:', error.stack);
  }
}

// Run the test
testAuthFlow();