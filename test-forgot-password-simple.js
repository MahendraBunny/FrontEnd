// Simple test for forgot password

async function testForgotPassword() {
  try {
    console.log('🧪 Testing Forgot Password...');
    
    const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'jaswanthsarmab@gmail.com'
      })
    });

    const data = await response.json();
    console.log('Response:', data);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testForgotPassword();