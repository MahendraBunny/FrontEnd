// Test Google AI Service directly
require('dotenv').config({ path: './backend/.env' });

async function testGoogleAI() {
  console.log('🤖 Testing Google AI Service...\n');
  
  try {
    // Import the service
    const GoogleAIService = require('./backend/services/googleAI.service');
    
    console.log('📍 API Key configured:', !!process.env.GOOGLE_API_KEY);
    console.log('📍 API Key length:', process.env.GOOGLE_API_KEY?.length || 0);
    
    // Test simple content generation
    console.log('\n1️⃣ Testing simple content generation...');
    const simplePrompt = "What is 2 + 2? Answer in one sentence.";
    const simpleResponse = await GoogleAIService.generateContent(simplePrompt);
    console.log('✅ Simple response:', simpleResponse);
    
    // Test quiz generation
    console.log('\n2️⃣ Testing quiz generation...');
    const quizPrompt = `Generate 2 multiple choice questions for the subject "Mathematics" and topic "Basic Arithmetic". 
    
    Requirements:
    - Each question should have 4 options (A, B, C, D)
    - Only one correct answer per question
    - Questions should be relevant to Basic Arithmetic in Mathematics
    
    Format the response as a JSON array with this exact structure:
    [
      {
        "id": 1,
        "question": "Question text here?",
        "options": [
          {"id": "A", "text": "Option A text"},
          {"id": "B", "text": "Option B text"},
          {"id": "C", "text": "Option C text"},
          {"id": "D", "text": "Option D text"}
        ],
        "correctAnswer": "A",
        "explanation": "Brief explanation of why this is correct"
      }
    ]
    
    Return only the JSON array, no additional text.`;
    
    const quizResponse = await GoogleAIService.generateContent(quizPrompt);
    console.log('✅ Quiz response:', quizResponse);
    
    // Try to parse the response
    try {
      const cleanResponse = quizResponse.replace(/```json\n?|\n?```/g, '').trim();
      const parsedQuiz = JSON.parse(cleanResponse);
      console.log('✅ Successfully parsed quiz JSON:', parsedQuiz.length, 'questions');
    } catch (parseError) {
      console.log('⚠️ Failed to parse quiz JSON:', parseError.message);
      console.log('Raw response:', quizResponse);
    }
    
    console.log('\n🎉 Google AI Service test completed successfully!');
    
  } catch (error) {
    console.error('❌ Google AI test failed:', error.message);
    console.error('📍 Full error:', error);
    
    // Check if it's an API key issue
    if (error.message.includes('API key') || error.message.includes('authentication')) {
      console.log('\n💡 This might be an API key issue. Please check:');
      console.log('   1. API key is correct');
      console.log('   2. API key has proper permissions');
      console.log('   3. Gemini API is enabled in Google Cloud Console');
    }
  }
}

testGoogleAI();