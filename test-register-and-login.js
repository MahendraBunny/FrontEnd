// Test register and login flow
async function testRegisterAndLogin() {
  try {
    const testEmail = 'tenneti.shivani@gmail.com';
    const testPassword = 'TestPassword123';
    const testName = 'Tenneti Shivani';

    console.log('🧪 Testing Register and Login Flow...');
    console.log('=' .repeat(50));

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
    
    if (registerData.success) {
      console.log('✅ User registered successfully');
      console.log('Token:', registerData.token ? 'Present' : 'Missing');
    } else {
      console.log('Register message:', registerData.message);
      // If user already exists, that's okay, we can still test login
      if (!registerData.message.includes('already exists')) {
        return;
      }
    }

    // Test 2: Login with credentials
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
    
    if (loginData.success) {
      console.log('✅ Login successful!');
      console.log('Token structure:');
      console.log('  - response.token:', loginData.token ? 'Present' : 'Missing');
      console.log('  - response.user:', loginData.user ? 'Present' : 'Missing');
      console.log('  - response.data:', loginData.data ? 'Present (WRONG!)' : 'Not present (CORRECT!)');
      
      if (loginData.user) {
        console.log('User info:', {
          id: loginData.user.id,
          name: loginData.user.name,
          email: loginData.user.email
        });
      }
    } else {
      console.log('❌ Login failed:', loginData.message);
    }

    console.log('\n🎉 Test Complete!');
    
  } catch (error) {
    console.error('❌ Test Failed:', error.message);
  }
}

testRegisterAndLogin();