// Test complete auth flow with new user
async function testCompleteAuthFlow() {
  try {
    const testEmail = `test${Date.now()}@example.com`;
    const testPassword = 'TestPassword123';
    const testName = 'Test User';

    console.log('🧪 Testing Complete Auth Flow...');
    console.log('=' .repeat(50));
    console.log('Test Email:', testEmail);

    // Test 1: Register new user
    console.log('\n1️⃣ Testing Registration...');
    const registerResponse = await fetch('http://localhost:5000/api/auth/register', {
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
      console.log('Register error:', registerData.message);
      return;
    }

    console.log('✅ Registration successful');
    console.log('Response structure:');
    console.log('  - token:', registerData.token ? 'Present' : 'Missing');
    console.log('  - user:', registerData.user ? 'Present' : 'Missing');

    // Test 2: Login with same credentials
    console.log('\n2️⃣ Testing Login...');
    const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testEmail,
        password: testPassword
      })
    });

    const loginData = await loginResponse.json();
    console.log('Login Response:', loginData.success ? '✅ SUCCESS' : '❌ FAILED');
    
    if (!loginData.success) {
      console.log('Login error:', loginData.message);
      return;
    }

    console.log('✅ Login successful');
    console.log('Response structure:');
    console.log('  - token:', loginData.token ? 'Present' : 'Missing');
    console.log('  - user:', loginData.user ? 'Present' : 'Missing');
    console.log('  - data (should not exist):', loginData.data ? 'Present (ERROR!)' : 'Not present (CORRECT!)');

    // Test 3: Use token to get current user
    console.log('\n3️⃣ Testing Get Current User...');
    const userResponse = await fetch('http://localhost:5000/api/auth/me', {
      headers: { 
        'Authorization': `Bearer ${loginData.token}`,
        'Content-Type': 'application/json'
      }
    });

    const userData = await userResponse.json();
    console.log('Get User Response:', userData.success ? '✅ SUCCESS' : '❌ FAILED');
    
    if (userData.success) {
      console.log('✅ Token validation successful');
      console.log('User data:', {
        email: userData.user.email,
        name: userData.user.name
      });
    } else {
      console.log('Get user error:', userData.message);
    }

    console.log('\n🎉 Complete Auth Flow Test Successful!');
    console.log('✅ Frontend login should now work correctly');
    
  } catch (error) {
    console.error('❌ Test Failed:', error.message);
  }
}

testCompleteAuthFlow();