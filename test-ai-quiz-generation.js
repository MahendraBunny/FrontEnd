// Test AI Quiz Generation System
const API_BASE_URL = 'http://localhost:5000';

async function testAIQuizGeneration() {
  console.log('🧪 Testing AI Quiz Generation System...\n');

  try {
    // Step 1: Test user registration/login (get auth token)
    console.log('1️⃣ Testing user authentication...');
    
    const testUser = {
      fullName: 'Quiz Tester',
      email: 'quiztester@example.com',
      password: 'TestPassword123!'
    };

    // Try to register (might fail if user exists)
    try {
      const registerResponse = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testUser)
      });
      const registerData = await registerResponse.json();
      console.log('   Registration:', registerData.message);
    } catch (error) {
      console.log('   Registration skipped (user might exist)');
    }

    // Login to get token
    const loginResponse = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testUser.email,
        password: testUser.password
      })
    });

    const loginData = await loginResponse.json();
    if (!loginData.success) {
      throw new Error('Login failed: ' + loginData.message);
    }

    const authToken = loginData.token;
    console.log('   ✅ Authentication successful\n');

    // Step 2: Test AI Quiz Generation
    console.log('2️⃣ Testing AI Quiz Generation...');
    
    const quizRequest = {
      subject: 'Mathematics',
      topic: 'Algebra Fundamentals',
      numQuestions: 5,
      difficulty: 'medium'
    };

    const quizResponse = await fetch(`${API_BASE_URL}/api/quiz/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(quizRequest)
    });

    const quizData = await quizResponse.json();
    
    if (!quizData.success) {
      throw new Error('Quiz generation failed: ' + quizData.message);
    }

    console.log('   ✅ Quiz generated successfully!');
    console.log('   📊 Questions generated:', quizData.data.questions.length);
    console.log('   📚 Subject:', quizData.data.subject);
    console.log('   📖 Topic:', quizData.data.topic);
    console.log('   🎯 Difficulty:', quizData.data.difficulty);
    
    // Display first question as example
    if (quizData.data.questions.length > 0) {
      const firstQuestion = quizData.data.questions[0];
      console.log('\n   📝 Sample Question:');
      console.log('   Q:', firstQuestion.question);
      console.log('   Options:');
      firstQuestion.options.forEach(option => {
        console.log(`     ${option.id}. ${option.text}`);
      });
      console.log('   Correct Answer:', firstQuestion.correctAnswer);
      if (firstQuestion.explanation) {
        console.log('   Explanation:', firstQuestion.explanation);
      }
    }

    // Step 3: Test Quiz Analysis
    console.log('\n3️⃣ Testing AI Quiz Analysis...');
    
    // Simulate user answers (mix of correct and incorrect)
    const mockAnswers = {};
    quizData.data.questions.forEach((question, index) => {
      // Make first 3 correct, rest incorrect for testing
      mockAnswers[question.id] = index < 3 ? question.correctAnswer : 'B';
    });

    const analysisResponse = await fetch(`${API_BASE_URL}/api/quiz/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({
        subject: quizData.data.subject,
        topic: quizData.data.topic,
        answers: mockAnswers,
        questions: quizData.data.questions
      })
    });

    const analysisData = await analysisResponse.json();
    
    if (!analysisData.success) {
      throw new Error('Quiz analysis failed: ' + analysisData.message);
    }

    console.log('   ✅ Quiz analysis completed!');
    console.log('   📊 Score:', `${analysisData.data.correctAnswers}/${analysisData.data.totalQuestions}`);
    console.log('   📈 Percentage:', `${analysisData.data.percentage}%`);
    console.log('   🎯 Performance:', analysisData.data.performance);
    console.log('   🤖 AI Feedback:', analysisData.data.aiFeedback);

    console.log('\n🎉 All tests passed! AI Quiz Generation System is working correctly.');
    
    return {
      success: true,
      quizData: quizData.data,
      analysisData: analysisData.data
    };

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('📍 Full error:', error);
    return { success: false, error: error.message };
  }
}

// Run the test
testAIQuizGeneration()
  .then(result => {
    if (result.success) {
      console.log('\n✅ AI Quiz Generation System Test: PASSED');
    } else {
      console.log('\n❌ AI Quiz Generation System Test: FAILED');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
  });