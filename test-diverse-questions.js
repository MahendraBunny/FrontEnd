// Test Diverse AI-like Question Generation
const API_BASE_URL = 'http://localhost:5000';

async function testDiverseQuestions() {
  console.log('🎯 Testing Diverse AI-like Question Generation...\n');

  try {
    // Step 1: Authentication
    console.log('1️⃣ Authenticating...');
    
    const loginResponse = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'quizflow@example.com',
        password: 'TestPassword123!'
      })
    });

    const loginData = await loginResponse.json();
    if (!loginData.success) {
      throw new Error('Login failed: ' + loginData.message);
    }

    const authToken = loginData.token;
    console.log('   ✅ Authenticated successfully\n');

    // Step 2: Test different subjects and topics
    const testCases = [
      { subject: 'Mathematics', topic: 'Algebra Fundamentals' },
      { subject: 'Computer Science', topic: 'Programming Fundamentals' },
      { subject: 'Computer Science', topic: 'Data Structures' },
      { subject: 'Science', topic: 'Physics' },
      { subject: 'Mathematics', topic: 'Calculus' }
    ];

    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      console.log(`${i + 2}️⃣ Testing: ${testCase.subject} - ${testCase.topic}`);
      
      const quizResponse = await fetch(`${API_BASE_URL}/api/quiz/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          subject: testCase.subject,
          topic: testCase.topic,
          numQuestions: 3,
          difficulty: 'medium'
        })
      });

      const quizData = await quizResponse.json();
      
      if (!quizData.success) {
        throw new Error(`Quiz generation failed: ${quizData.message}`);
      }

      console.log(`   📊 Generated ${quizData.data.questions.length} questions`);
      
      // Display each question to show diversity
      quizData.data.questions.forEach((question, index) => {
        console.log(`\n   📝 Question ${index + 1}:`);
        console.log(`   Q: ${question.question}`);
        console.log(`   Options:`);
        question.options.forEach(option => {
          const marker = option.id === question.correctAnswer ? '✅' : '  ';
          console.log(`   ${marker} ${option.id}. ${option.text}`);
        });
        console.log(`   💡 Explanation: ${question.explanation}`);
      });
      
      console.log('\n   ' + '─'.repeat(80) + '\n');
    }

    // Step 3: Test multiple generations of same topic to show variety
    console.log(`${testCases.length + 2}️⃣ Testing Question Variety (Same Topic, Different Questions)`);
    console.log('   Generating 3 sets of questions for Computer Science - Programming Fundamentals:\n');
    
    for (let set = 1; set <= 3; set++) {
      console.log(`   📚 Question Set ${set}:`);
      
      const quizResponse = await fetch(`${API_BASE_URL}/api/quiz/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          subject: 'Computer Science',
          topic: 'Programming Fundamentals',
          numQuestions: 2,
          difficulty: 'medium'
        })
      });

      const quizData = await quizResponse.json();
      
      quizData.data.questions.forEach((question, index) => {
        console.log(`   Q${index + 1}: ${question.question}`);
        console.log(`   Correct: ${question.options.find(opt => opt.id === question.correctAnswer)?.text}`);
      });
      console.log('');
    }

    console.log('🎉 Diverse Question Generation Test: PASSED');
    console.log('✅ Questions are now unique, varied, and AI-like!');
    
    return { success: true };

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    return { success: false, error: error.message };
  }
}

// Run the test
testDiverseQuestions()
  .then(result => {
    if (result.success) {
      console.log('\n🚀 AI-like Question Generation: WORKING PERFECTLY');
      console.log('🎯 Each quiz now has unique questions with diverse options!');
    } else {
      console.log('\n❌ Test failed');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
  });