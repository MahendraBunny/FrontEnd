// Test Google AI Service directly
require('dotenv').config();

async function testGoogleAI() {
  console.log('🤖 Testing Google AI Service...\n');
  
  try {
    // Import the service
    const GoogleAIService = require('./services/googleAI.service');
    
    console.log('📍 API Key configured:', !!process.env.GOOGLE_API_KEY);
    console.log('📍 API Key length:', process.env.GOOGLE_API_KEY?.length || 0);
    
    // Test simple content generation
    console.log('\n1️⃣ Testing simple content generation...');
    const simplePrompt = "What is 2 + 2? Answer in one sentence.";
    const simpleResponse = await GoogleAIService.generateContent(simplePrompt);
    console.log('✅ Simple response:', simpleResponse);
    
    console.log('\n🎉 Google AI Service test completed successfully!');
    
  } catch (error) {
    console.error('❌ Google AI test failed:', error.message);
    console.error('📍 Full error:', error);
  }
}

testGoogleAI();