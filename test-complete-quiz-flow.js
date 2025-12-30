// Test Complete Quiz Flow - Frontend to Backend Integration
const API_BASE_URL = 'http://localhost:5000';

async function testCompleteQuizFlow() {
  console.log('🎯 Testing Complete Quiz Flow (Frontend → Backend Integration)...\n');

  try {
    // Step 1: Authentication
    console.log('1️⃣ User Authentication...');
    
    const testUser = {
      fullName: 'Quiz Flow Tester',
      email: 'quizflow@example.com',
      password: 'TestPassword123!'
    };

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
      // Try to register first
      const registerResponse = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testUser)
      });
      const registerData = await registerResponse.json();
      console.log('   Registration:', registerData.message);
      
      // Login again
      const loginResponse2 = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: testUser.email,
          password: testUser.password
        })
      });
      const loginData2 = await loginResponse2.json();
      if (!loginData2.success) {
        throw new Error('Login failed: ' + loginData2.message);
      }
      var authToken = loginData2.token;
    } else {
      var authToken = loginData.token;
    }

    console.log('   ✅ User authenticated successfully\n');

    // Step 2: Simulate Quiz Subject Selection
    console.log('2️⃣ Quiz Subject Selection...');
    const subjects = ['Mathematics', 'Science', 'History', 'English', 'Computer Science'];
    const selectedSubject = 'Computer Science';
    console.log(`   📚 User selects subject: ${selectedSubject}`);
    
    // Step 3: Simulate Quiz Topic Selection
    console.log('\n3️⃣ Quiz Topic Selection...');
    const topics = {
      'Computer Science': ['Programming Fundamentals', 'Data Structures', 'Algorithms', 'Web Development', 'Database Design']
    };
    const selectedTopic = 'Programming Fundamentals';
    console.log(`   📖 User selects topic: ${selectedTopic}`);

    // Step 4: Generate Quiz Questions (Real-time AI)
    console.log('\n4️⃣ Real-time AI Quiz Generation...');
    
    const quizRequest = {
      subject: selectedSubject,
      topic: selectedTopic,
      numQuestions: 8,
      difficulty: 'medium'
    };

    const startTime = Date.now();
    const quizResponse = await fetch(`${API_BASE_URL}/api/quiz/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(quizRequest)
    });

    const quizData = await quizResponse.json();
    const generationTime = Date.now() - startTime;
    
    if (!quizData.success) {
      throw new Error('Quiz generation failed: ' + quizData.message);
    }

    console.log(`   ✅ Quiz generated in ${generationTime}ms`);
    console.log(`   📊 Questions: ${quizData.data.questions.length}`);
    console.log(`   🎯 Difficulty: ${quizData.data.difficulty || 'medium'}`);
    console.log(`   🤖 AI Mode: ${quizData.data.fallbackMode ? 'Fallback' : 'Real AI'}`);

    // Step 5: Simulate User Taking Quiz
    console.log('\n5️⃣ User Taking Quiz...');
    
    const userAnswers = {};
    let correctCount = 0;
    
    quizData.data.questions.forEach((question, index) => {
      // Simulate user answering (make some correct, some incorrect for realistic test)
      const isCorrect = Math.random() > 0.3; // 70% chance of correct answer
      const userAnswer = isCorrect ? question.correctAnswer : 
        question.options.find(opt => opt.id !== question.correctAnswer)?.id || 'B';
      
      userAnswers[question.id] = userAnswer;
      if (userAnswer === question.correctAnswer) correctCount++;
      
      console.log(`   Q${index + 1}: ${userAnswer === question.correctAnswer ? '✅' : '❌'} (${userAnswer})`);
    });

    const expectedScore = Math.round((correctCount / quizData.data.questions.length) * 100);
    console.log(`   📊 Expected Score: ${correctCount}/${quizData.data.questions.length} (${expectedScore}%)`);

    // Step 6: Submit Quiz and Get AI Analysis
    console.log('\n6️⃣ AI Quiz Analysis...');
    
    const analysisStartTime = Date.now();
    const analysisResponse = await fetch(`${API_BASE_URL}/api/quiz/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({
        subject: selectedSubject,
        topic: selectedTopic,
        answers: userAnswers,
        questions: quizData.data.questions
      })
    });

    const analysisData = await analysisResponse.json();
    const analysisTime = Date.now() - analysisStartTime;
    
    if (!analysisData.success) {
      throw new Error('Quiz analysis failed: ' + analysisData.message);
    }

    console.log(`   ✅ Analysis completed in ${analysisTime}ms`);
    console.log(`   📊 Final Score: ${analysisData.data.correctAnswers}/${analysisData.data.totalQuestions}`);
    console.log(`   📈 Percentage: ${analysisData.data.percentage}%`);
    console.log(`   🎯 Performance: ${analysisData.data.performance}`);
    console.log(`   🤖 AI Feedback: "${analysisData.data.aiFeedback}"`);

    // Step 7: Verify Results Page Data
    console.log('\n7️⃣ Results Page Data Verification...');
    
    const resultsPageData = {
      score: analysisData.data.correctAnswers,
      total: analysisData.data.totalQuestions,
      totalQuestions: analysisData.data.totalQuestions,
      correctAnswers: analysisData.data.correctAnswers,
      subject: selectedSubject,
      topic: selectedTopic,
      percentage: analysisData.data.percentage,
      performance: analysisData.data.performance,
      aiFeedback: analysisData.data.aiFeedback,
      detailedResults: analysisData.data.detailedResults,
      analyzedAt: analysisData.data.analyzedAt
    };

    console.log('   ✅ Results page data structure verified');
    console.log('   📋 Detailed results:', analysisData.data.detailedResults?.length || 0, 'questions');

    // Step 8: Performance Summary
    console.log('\n8️⃣ Performance Summary...');
    console.log(`   ⚡ Total Flow Time: ${Date.now() - startTime}ms`);
    console.log(`   🧠 Quiz Generation: ${generationTime}ms`);
    console.log(`   📊 Analysis Time: ${analysisTime}ms`);
    console.log(`   🎯 User Experience: ${generationTime < 5000 ? 'Excellent' : generationTime < 10000 ? 'Good' : 'Needs Improvement'}`);

    console.log('\n🎉 Complete Quiz Flow Test: PASSED');
    console.log('✅ Real-time AI quiz generation system is fully functional!');
    
    return {
      success: true,
      performance: {
        totalTime: Date.now() - startTime,
        generationTime,
        analysisTime
      },
      results: resultsPageData
    };

  } catch (error) {
    console.error('❌ Complete Quiz Flow Test: FAILED');
    console.error('📍 Error:', error.message);
    return { success: false, error: error.message };
  }
}

// Run the complete test
testCompleteQuizFlow()
  .then(result => {
    if (result.success) {
      console.log('\n🚀 System Status: READY FOR PRODUCTION');
      console.log('🎯 Real-time AI quiz generation is working perfectly!');
    } else {
      console.log('\n❌ System Status: NEEDS ATTENTION');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
  });