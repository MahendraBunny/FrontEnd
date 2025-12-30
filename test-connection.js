// Test backend connection
async function testConnection() {
  try {
    console.log('🔗 Testing backend connection...');
    
    const response = await fetch('http://localhost:5000/api/auth/service-status');
    const data = await response.json();
    
    console.log('✅ Backend is responding!');
    console.log('Status:', data.success ? 'SUCCESS' : 'FAILED');
    console.log('Services:', data.services);
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testConnection();