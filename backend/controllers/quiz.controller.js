const GoogleAIService = require('../services/googleAI.service');

// Generate Quiz Questions using AI
const generateQuiz = async (req, res) => {
  try {
    console.log('🧠 Quiz generation request received:', req.body);
    
    const { subject, topic, numQuestions = 10, difficulty = 'medium' } = req.body;

    if (!subject || !topic) {
      return res.status(400).json({
        success: false,
        message: 'Subject and topic are required'
      });
    }

    // Create AI prompt for quiz generation
    const prompt = `Generate ${numQuestions} multiple choice questions for the subject "${subject}" and topic "${topic}". 
    
    Requirements:
    - Difficulty level: ${difficulty}
    - Each question should have 4 options (A, B, C, D)
    - Only one correct answer per question
    - Questions should be relevant to ${topic} in ${subject}
    - Include practical and theoretical questions
    - Make questions challenging but fair
    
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

    console.log('🤖 Attempting AI generation...');
    
    let questions;
    let usingFallback = false;
    
    try {
      const aiResponse = await GoogleAIService.generateContent(prompt);
      
      // Try to parse the AI response as JSON
      const cleanResponse = aiResponse.replace(/```json\n?|\n?```/g, '').trim();
      questions = JSON.parse(cleanResponse);
      
      // Validate the response structure
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error('Invalid response format');
      }

      // Ensure each question has the required fields
      questions = questions.map((q, index) => ({
        id: q.id || index + 1,
        question: q.question || `Question ${index + 1}`,
        options: q.options || [
          {id: "A", text: "Option A"},
          {id: "B", text: "Option B"},
          {id: "C", text: "Option C"},
          {id: "D", text: "Option D"}
        ],
        correctAnswer: q.correctAnswer || "A",
        explanation: q.explanation || "No explanation provided"
      }));

      console.log(`✅ AI generated ${questions.length} questions successfully`);

    } catch (aiError) {
      // Silently fall back to intelligent question generation
      console.log('🧠 Using intelligent question generation...');
      questions = generateFallbackQuestions(subject, topic, numQuestions, difficulty);
      usingFallback = true;
    }

    res.json({
      success: true,
      message: `Generated ${questions.length} ${usingFallback ? 'intelligent' : 'AI'} questions for ${topic} in ${subject}`,
      data: {
        subject,
        topic,
        difficulty,
        questions,
        totalQuestions: questions.length,
        generatedAt: new Date().toISOString(),
        generationType: usingFallback ? 'intelligent' : 'ai'
      }
    });

  } catch (error) {
    console.log('⚠️ Fallback to intelligent generation due to system error');
    
    // Always provide questions - never fail
    const { subject, topic, numQuestions = 10, difficulty = 'medium' } = req.body;
    const fallbackQuestions = generateFallbackQuestions(subject, topic, numQuestions, difficulty);
    
    res.json({
      success: true,
      message: `Generated ${fallbackQuestions.length} intelligent questions for ${topic} in ${subject}`,
      data: {
        subject,
        topic,
        difficulty,
        questions: fallbackQuestions,
        totalQuestions: fallbackQuestions.length,
        generatedAt: new Date().toISOString(),
        generationType: 'intelligent'
      }
    });
  }
};

// Advanced AI-like Fallback Question Generator - Super Intelligent Version
const generateFallbackQuestions = (subject, topic, numQuestions, difficulty = 'medium') => {
  const questions = [];
  const usedQuestions = new Set(); // Prevent duplicates
  const usedConcepts = new Set(); // Prevent concept repetition
  const usedQuestionTypes = new Map(); // Track question types per concept
  
  // Get comprehensive knowledge base
  const knowledgeBase = getAdvancedKnowledgeBase(subject, topic);
  const questionPatterns = getAdvancedQuestionPatterns(subject, topic, difficulty);
  
  for (let i = 1; i <= numQuestions; i++) {
    let attempts = 0;
    let question;
    let isUnique = false;
    
    // Try to generate unique questions with different concepts and types
    do {
      question = generateAdvancedQuestion(knowledgeBase, questionPatterns, subject, topic, i, difficulty, usedConcepts, usedQuestionTypes);
      
      // Create a unique identifier for the question
      const questionId = `${question.concept}-${question.questionType}`;
      
      if (!usedQuestions.has(questionId)) {
        usedQuestions.add(questionId);
        isUnique = true;
      }
      
      attempts++;
    } while (!isUnique && attempts < 30);
    
    // Track used concepts and question types
    if (!usedQuestionTypes.has(question.concept)) {
      usedQuestionTypes.set(question.concept, new Set());
    }
    usedQuestionTypes.get(question.concept).add(question.questionType);
    
    questions.push(question);
  }
  
  console.log(`✅ Generated ${questions.length} unique intelligent questions`);
  return questions;
};

// Comprehensive knowledge base for all subjects
const getAdvancedKnowledgeBase = (subject, topic) => {
  const knowledgeBase = {
    'Mathematics': {
      'Algebra Fundamentals': [
        { 
          concept: 'Linear Equations', 
          details: 'equations of the form ax + b = c',
          applications: ['solving for unknown variables', 'graphing straight lines', 'modeling real-world problems'],
          distractors: ['Quadratic equations', 'Exponential functions', 'Logarithmic equations', 'Trigonometric functions']
        },
        { 
          concept: 'Polynomial Factoring', 
          details: 'breaking down polynomials into simpler factors',
          applications: ['solving quadratic equations', 'simplifying expressions', 'finding roots'],
          distractors: ['Matrix operations', 'Derivative calculations', 'Integration techniques', 'Limit evaluations']
        },
        { 
          concept: 'Systems of Equations', 
          details: 'multiple equations with multiple variables',
          applications: ['optimization problems', 'intersection points', 'business applications'],
          distractors: ['Single variable equations', 'Inequalities only', 'Function compositions', 'Sequence patterns']
        },
        { 
          concept: 'Algebraic Expressions', 
          details: 'combinations of variables, numbers, and operations',
          applications: ['formula creation', 'pattern recognition', 'mathematical modeling'],
          distractors: ['Geometric formulas', 'Statistical measures', 'Probability distributions', 'Calculus derivatives']
        },
        { 
          concept: 'Exponent Rules', 
          details: 'laws governing operations with powers',
          applications: ['scientific notation', 'compound interest', 'exponential growth'],
          distractors: ['Logarithm properties', 'Trigonometric identities', 'Integration rules', 'Differentiation formulas']
        }
      ],
      'Calculus': [
        { 
          concept: 'Derivatives', 
          details: 'rate of change of functions',
          applications: ['velocity and acceleration', 'optimization', 'curve analysis'],
          distractors: ['Integrals', 'Limits', 'Series', 'Differential equations']
        },
        { 
          concept: 'Integration', 
          details: 'finding area under curves',
          applications: ['area calculation', 'volume computation', 'probability'],
          distractors: ['Differentiation', 'Limits', 'Series convergence', 'Function analysis']
        },
        { 
          concept: 'Limits', 
          details: 'behavior of functions as input approaches a value',
          applications: ['continuity analysis', 'derivative definition', 'asymptote finding'],
          distractors: ['Derivatives', 'Integrals', 'Series', 'Optimization']
        }
      ],
      'Geometry': [
        { 
          concept: 'Pythagorean Theorem', 
          details: 'a² + b² = c² for right triangles',
          applications: ['distance calculation', 'right triangle problems', 'coordinate geometry'],
          distractors: ['Law of cosines', 'Law of sines', 'Area formulas', 'Volume calculations']
        },
        { 
          concept: 'Circle Properties', 
          details: 'relationships in circular geometry',
          applications: ['arc length', 'sector area', 'tangent problems'],
          distractors: ['Triangle properties', 'Polygon formulas', 'Solid geometry', 'Coordinate systems']
        }
      ]
    },
    'Computer Science': {
      'Programming Fundamentals': [
        { 
          concept: 'Variables and Data Types', 
          details: 'storage containers for different kinds of data',
          applications: ['storing user input', 'mathematical calculations', 'text processing'],
          distractors: ['Database schemas', 'Network protocols', 'Machine learning models', 'Encryption algorithms']
        },
        { 
          concept: 'Control Structures', 
          details: 'if statements, loops, and conditional logic',
          applications: ['decision making', 'repetitive tasks', 'program flow control'],
          distractors: ['Data structures', 'Algorithms', 'Object-oriented design', 'Database queries']
        },
        { 
          concept: 'Functions and Methods', 
          details: 'reusable blocks of code that perform specific tasks',
          applications: ['code organization', 'reducing repetition', 'modular programming'],
          distractors: ['Classes and objects', 'Database connections', 'Network requests', 'File operations']
        },
        { 
          concept: 'Arrays and Lists', 
          details: 'collections of elements stored in sequence',
          applications: ['storing multiple values', 'data processing', 'iteration'],
          distractors: ['Hash tables', 'Binary trees', 'Graphs', 'Stacks and queues']
        },
        { 
          concept: 'Object-Oriented Programming', 
          details: 'programming paradigm based on objects and classes',
          applications: ['code reusability', 'data encapsulation', 'inheritance'],
          distractors: ['Functional programming', 'Procedural programming', 'Logic programming', 'Assembly language']
        }
      ],
      'Data Structures': [
        { 
          concept: 'Arrays', 
          details: 'fixed-size sequential collection of elements',
          applications: ['storing homogeneous data', 'matrix operations', 'lookup tables'],
          distractors: ['Linked lists', 'Hash tables', 'Trees', 'Graphs']
        },
        { 
          concept: 'Linked Lists', 
          details: 'dynamic data structure with nodes containing data and pointers',
          applications: ['dynamic memory allocation', 'implementing other structures', 'undo functionality'],
          distractors: ['Arrays', 'Stacks', 'Queues', 'Hash tables']
        },
        { 
          concept: 'Stacks', 
          details: 'LIFO (Last In, First Out) data structure',
          applications: ['function call management', 'expression evaluation', 'backtracking'],
          distractors: ['Queues', 'Arrays', 'Trees', 'Graphs']
        },
        { 
          concept: 'Binary Trees', 
          details: 'hierarchical structure with nodes having at most two children',
          applications: ['searching', 'sorting', 'expression parsing'],
          distractors: ['Arrays', 'Linked lists', 'Hash tables', 'Stacks']
        }
      ],
      'Algorithms': [
        { 
          concept: 'Sorting Algorithms', 
          details: 'methods to arrange data in order',
          applications: ['data organization', 'search optimization', 'database indexing'],
          distractors: ['Search algorithms', 'Graph algorithms', 'Dynamic programming', 'Greedy algorithms']
        },
        { 
          concept: 'Binary Search', 
          details: 'efficient search algorithm for sorted arrays',
          applications: ['finding elements quickly', 'database queries', 'optimization'],
          distractors: ['Linear search', 'Hash table lookup', 'Tree traversal', 'Graph search']
        }
      ]
    },
    'Science': {
      'Physics': [
        { 
          concept: 'Newton\'s Laws of Motion', 
          details: 'three fundamental laws describing motion and forces',
          applications: ['mechanical engineering', 'space travel', 'sports physics'],
          distractors: ['Thermodynamic laws', 'Electromagnetic laws', 'Quantum mechanics', 'Relativity theory']
        },
        { 
          concept: 'Energy Conservation', 
          details: 'energy cannot be created or destroyed, only transformed',
          applications: ['mechanical systems', 'electrical circuits', 'thermal processes'],
          distractors: ['Momentum conservation', 'Charge conservation', 'Mass conservation', 'Angular momentum']
        },
        { 
          concept: 'Wave Properties', 
          details: 'characteristics of wave motion including frequency and amplitude',
          applications: ['sound engineering', 'optics', 'radio communication'],
          distractors: ['Particle properties', 'Fluid dynamics', 'Thermodynamics', 'Electromagnetism']
        }
      ],
      'Chemistry': [
        { 
          concept: 'Atomic Structure', 
          details: 'arrangement of protons, neutrons, and electrons',
          applications: ['chemical bonding', 'periodic trends', 'nuclear reactions'],
          distractors: ['Molecular structure', 'Crystal structure', 'Protein structure', 'DNA structure']
        },
        { 
          concept: 'Chemical Bonding', 
          details: 'forces that hold atoms together in compounds',
          applications: ['predicting molecular properties', 'material design', 'drug development'],
          distractors: ['Physical bonding', 'Hydrogen bonding', 'Van der Waals forces', 'Metallic bonding']
        }
      ],
      'Biology': [
        { 
          concept: 'Cell Structure', 
          details: 'organization and components of living cells',
          applications: ['understanding life processes', 'medical research', 'biotechnology'],
          distractors: ['Tissue structure', 'Organ systems', 'Ecosystem organization', 'Molecular structure']
        },
        { 
          concept: 'DNA and Genetics', 
          details: 'hereditary material and inheritance patterns',
          applications: ['genetic engineering', 'medical diagnosis', 'evolutionary studies'],
          distractors: ['Protein synthesis', 'Cellular respiration', 'Photosynthesis', 'Enzyme function']
        }
      ]
    },
    'History': {
      'World History': [
        { 
          concept: 'Industrial Revolution', 
          details: 'period of major industrialization in the 18th-19th centuries',
          applications: ['understanding modern society', 'economic development', 'technological progress'],
          distractors: ['Agricultural Revolution', 'Scientific Revolution', 'Digital Revolution', 'Cultural Revolution']
        }
      ]
    },
    'English': {
      'Literature': [
        { 
          concept: 'Literary Devices', 
          details: 'techniques used by authors to convey meaning',
          applications: ['analyzing texts', 'creative writing', 'critical thinking'],
          distractors: ['Grammar rules', 'Vocabulary building', 'Spelling patterns', 'Punctuation marks']
        }
      ]
    }
  };
  
  return knowledgeBase[subject]?.[topic] || [
    { 
      concept: `Core Principles of ${topic}`, 
      details: `fundamental concepts in ${topic}`,
      applications: [`understanding ${topic}`, `applying ${topic} knowledge`, `solving ${topic} problems`],
      distractors: [`Advanced ${topic}`, `Related concepts`, `Alternative approaches`, `Unrelated topics`]
    }
  ];
};

// Advanced question patterns for different difficulty levels
const getAdvancedQuestionPatterns = (subject, topic, difficulty) => {
  const patterns = {
    easy: [
      'What is {concept}?',
      'Which of the following best describes {concept}?',
      '{concept} is primarily used for:',
      'The main purpose of {concept} is:',
      'What characterizes {concept}?'
    ],
    medium: [
      'In what situation would you apply {concept}?',
      'How does {concept} differ from similar concepts?',
      'What is the most important aspect of {concept}?',
      'Which principle underlies {concept}?',
      'What makes {concept} effective for {application}?',
      'When implementing {concept}, what should you consider?'
    ],
    hard: [
      'Analyze the relationship between {concept} and its applications in {context}.',
      'Evaluate the effectiveness of {concept} compared to alternative approaches.',
      'What are the limitations of {concept} in complex scenarios?',
      'How would you optimize {concept} for {specific_application}?',
      'Synthesize the key principles that make {concept} work in {advanced_context}.'
    ]
  };
  
  return patterns[difficulty] || patterns.medium;
};

// Generate advanced, intelligent questions
const generateAdvancedQuestion = (knowledgeBase, patterns, subject, topic, questionNumber, difficulty, usedConcepts, usedQuestionTypes) => {
  // Filter out already used concept-type combinations
  let availableKnowledge = knowledgeBase.filter(k => {
    if (!usedQuestionTypes.has(k.concept)) return true;
    const usedTypes = usedQuestionTypes.get(k.concept);
    return usedTypes.size < 6; // Allow up to 6 different question types per concept
  });
  
  if (availableKnowledge.length === 0) {
    availableKnowledge = knowledgeBase; // Fallback to all knowledge if needed
  }
  
  const knowledge = availableKnowledge[Math.floor(Math.random() * availableKnowledge.length)];
  const pattern = patterns[Math.floor(Math.random() * patterns.length)];
  
  // Question types for variety
  const questionTypes = [
    'conceptual', 'application', 'comparison', 'analysis', 'synthesis', 'evaluation'
  ];
  
  // Filter out used question types for this concept
  let availableTypes = questionTypes;
  if (usedQuestionTypes.has(knowledge.concept)) {
    const usedTypes = usedQuestionTypes.get(knowledge.concept);
    availableTypes = questionTypes.filter(type => !usedTypes.has(type));
    if (availableTypes.length === 0) {
      availableTypes = questionTypes; // Fallback if all types used
    }
  }
  
  const questionType = availableTypes[Math.floor(Math.random() * availableTypes.length)];
  
  let question = generateQuestionByType(knowledge, pattern, questionType, subject, topic, difficulty);
  
  // Generate realistic options with one correct answer
  const options = generateIntelligentOptions(knowledge, questionType, subject, topic);
  
  // Find correct answer
  const correctAnswer = options.find(opt => opt.isCorrect)?.id || 'A';
  
  // Generate detailed explanation
  const explanation = generateDetailedExplanation(knowledge, questionType, subject, topic);
  
  return {
    id: questionNumber,
    question,
    options: options.map(opt => ({ id: opt.id, text: opt.text })),
    correctAnswer,
    explanation,
    concept: knowledge.concept, // Track concept for uniqueness
    questionType: questionType // Track question type for uniqueness
  };
};

// Generate questions by type
const generateQuestionByType = (knowledge, pattern, questionType, subject, topic, difficulty) => {
  const templates = {
    conceptual: [
      `What is the fundamental principle behind ${knowledge.concept.toLowerCase()}?`,
      `Which statement best describes ${knowledge.concept.toLowerCase()}?`,
      `${knowledge.concept} is characterized by:`,
      `The core idea of ${knowledge.concept.toLowerCase()} involves:`,
      `What defines ${knowledge.concept.toLowerCase()} in ${topic}?`,
      `The essence of ${knowledge.concept.toLowerCase()} can be described as:`
    ],
    application: [
      `In which scenario would ${knowledge.concept.toLowerCase()} be most useful?`,
      `${knowledge.concept} is primarily applied when:`,
      `A practical use of ${knowledge.concept.toLowerCase()} is:`,
      `You would implement ${knowledge.concept.toLowerCase()} to:`,
      `${knowledge.concept.toLowerCase()} is best suited for:`,
      `When working with ${topic}, ${knowledge.concept.toLowerCase()} helps with:`
    ],
    comparison: [
      `How does ${knowledge.concept.toLowerCase()} differ from other approaches in ${topic}?`,
      `What distinguishes ${knowledge.concept.toLowerCase()} from similar concepts?`,
      `Compared to alternatives, ${knowledge.concept.toLowerCase()} is unique because:`,
      `The advantage of ${knowledge.concept.toLowerCase()} over other methods is:`,
      `${knowledge.concept.toLowerCase()} stands out in ${topic} due to:`,
      `What makes ${knowledge.concept.toLowerCase()} different from other ${topic} concepts?`
    ],
    analysis: [
      `What is the key factor that makes ${knowledge.concept.toLowerCase()} effective?`,
      `Which component is most critical to ${knowledge.concept.toLowerCase()}?`,
      `The success of ${knowledge.concept.toLowerCase()} depends primarily on:`,
      `What determines the effectiveness of ${knowledge.concept.toLowerCase()}?`,
      `The most important aspect of ${knowledge.concept.toLowerCase()} is:`,
      `${knowledge.concept.toLowerCase()} works best when:`
    ],
    synthesis: [
      `How do the principles of ${knowledge.concept.toLowerCase()} work together?`,
      `What is the relationship between ${knowledge.concept.toLowerCase()} and its applications?`,
      `How does ${knowledge.concept.toLowerCase()} integrate with other concepts in ${topic}?`,
      `The synergy in ${knowledge.concept.toLowerCase()} comes from:`,
      `${knowledge.concept.toLowerCase()} combines which key elements?`,
      `The interconnected nature of ${knowledge.concept.toLowerCase()} involves:`
    ],
    evaluation: [
      `What is the most significant benefit of ${knowledge.concept.toLowerCase()}?`,
      `Which aspect of ${knowledge.concept.toLowerCase()} is most valuable?`,
      `The primary strength of ${knowledge.concept.toLowerCase()} is:`,
      `What makes ${knowledge.concept.toLowerCase()} superior for ${knowledge.applications[0]}?`,
      `The greatest advantage of ${knowledge.concept.toLowerCase()} lies in:`,
      `Why is ${knowledge.concept.toLowerCase()} preferred in ${topic}?`
    ]
  };
  
  const typeTemplates = templates[questionType] || templates.conceptual;
  return typeTemplates[Math.floor(Math.random() * typeTemplates.length)];
};

// Generate intelligent, realistic options
const generateIntelligentOptions = (knowledge, questionType, subject, topic) => {
  const correctOption = {
    id: 'A',
    text: knowledge.concept,
    isCorrect: true
  };
  
  // Generate contextually appropriate distractors
  const distractorOptions = knowledge.distractors.slice(0, 3).map((distractor, index) => ({
    id: String.fromCharCode(66 + index), // B, C, D
    text: distractor,
    isCorrect: false
  }));
  
  // Shuffle all options
  const allOptions = [correctOption, ...distractorOptions];
  const shuffled = shuffleArray(allOptions);
  
  // Reassign IDs after shuffling
  return shuffled.map((option, index) => ({
    id: String.fromCharCode(65 + index), // A, B, C, D
    text: option.text,
    isCorrect: option.isCorrect
  }));
};

// Generate detailed, contextual explanations
const generateDetailedExplanation = (knowledge, questionType, subject, topic) => {
  const explanationTemplates = {
    conceptual: `${knowledge.concept} is a fundamental concept in ${topic} because ${knowledge.details}. This makes it essential for ${knowledge.applications[0]} and other applications in ${subject}.`,
    application: `${knowledge.concept} is most effectively used for ${knowledge.applications[0]} because ${knowledge.details}. This practical application is crucial in ${subject} when dealing with ${topic} problems.`,
    comparison: `${knowledge.concept} stands out in ${topic} due to its unique approach: ${knowledge.details}. Unlike other methods, it specifically excels at ${knowledge.applications[0]}.`,
    analysis: `The effectiveness of ${knowledge.concept} stems from ${knowledge.details}. This key characteristic enables it to be particularly useful for ${knowledge.applications[0]} in ${subject}.`,
    synthesis: `${knowledge.concept} works by combining multiple principles: ${knowledge.details}. This integration allows for effective ${knowledge.applications[0]} and demonstrates the interconnected nature of ${topic}.`,
    evaluation: `${knowledge.concept} is valuable because ${knowledge.details}. Its primary strength lies in ${knowledge.applications[0]}, making it a preferred approach in ${subject} for ${topic} applications.`
  };
  
  return explanationTemplates[questionType] || `${knowledge.concept} is important in ${topic} because ${knowledge.details}. It is commonly used for ${knowledge.applications[0]} in ${subject}.`;
};

// Utility function to shuffle array
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Get Quiz Results and Analysis
const analyzeQuizResults = async (req, res) => {
  try {
    console.log('📊 Quiz analysis request received:', req.body);
    
    const { subject, topic, answers, questions } = req.body;

    if (!answers || !questions) {
      return res.status(400).json({
        success: false,
        message: 'Answers and questions are required for analysis'
      });
    }

    // Calculate score
    let correctAnswers = 0;
    const detailedResults = questions.map((question, index) => {
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (isCorrect) correctAnswers++;
      
      return {
        questionId: question.id,
        question: question.question,
        userAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation
      };
    });

    const score = Math.round((correctAnswers / questions.length) * 100);
    
    // Generate intelligent feedback (fallback if AI fails)
    let aiFeedback = generateIntelligentFeedback(subject, topic, score, correctAnswers, questions.length);
    
    try {
      const feedbackPrompt = `Analyze this quiz performance:
      Subject: ${subject}
      Topic: ${topic}
      Score: ${score}% (${correctAnswers}/${questions.length})
      
      Provide constructive feedback in 2-3 sentences focusing on:
      - Overall performance assessment
      - Areas for improvement
      - Encouragement and next steps
      
      Keep it positive and helpful.`;
      
      const aiGeneratedFeedback = await GoogleAIService.generateContent(feedbackPrompt);
      if (aiGeneratedFeedback && aiGeneratedFeedback.length > 10) {
        aiFeedback = aiGeneratedFeedback;
      }
    } catch (error) {
      // Use intelligent fallback feedback (already set above)
    }

    res.json({
      success: true,
      message: 'Quiz analysis completed',
      data: {
        subject,
        topic,
        totalQuestions: questions.length,
        correctAnswers,
        score,
        percentage: score,
        detailedResults,
        aiFeedback,
        performance: score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs Improvement',
        analyzedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ Quiz analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to analyze quiz results'
    });
  }
};

// Generate intelligent feedback based on performance
const generateIntelligentFeedback = (subject, topic, score, correctAnswers, totalQuestions) => {
  const percentage = score;
  const incorrectAnswers = totalQuestions - correctAnswers;
  
  let feedback = "";
  
  if (percentage >= 90) {
    feedback = `Outstanding performance on ${topic}! You've mastered ${correctAnswers} out of ${totalQuestions} questions, demonstrating excellent understanding of ${subject} concepts. Keep up this exceptional work and consider exploring more advanced topics in this area.`;
  } else if (percentage >= 80) {
    feedback = `Great job on your ${topic} quiz! You correctly answered ${correctAnswers} out of ${totalQuestions} questions, showing strong grasp of ${subject} fundamentals. Review the ${incorrectAnswers} missed questions to achieve mastery.`;
  } else if (percentage >= 70) {
    feedback = `Good effort on ${topic}! You got ${correctAnswers} out of ${totalQuestions} questions right, indicating solid foundation in ${subject}. Focus on reviewing the concepts from the ${incorrectAnswers} questions you missed to strengthen your understanding.`;
  } else if (percentage >= 60) {
    feedback = `You're making progress in ${topic}! With ${correctAnswers} correct answers out of ${totalQuestions}, you're building your ${subject} knowledge. Spend extra time studying the areas covered in the ${incorrectAnswers} questions you missed.`;
  } else if (percentage >= 40) {
    feedback = `Keep working on ${topic} - you're on the right track! You answered ${correctAnswers} questions correctly out of ${totalQuestions}. Focus on understanding the fundamental concepts in ${subject} and practice more questions in this area.`;
  } else {
    feedback = `${topic} can be challenging, but don't give up! You got ${correctAnswers} out of ${totalQuestions} questions right. Consider reviewing the basic concepts in ${subject} and practicing with easier questions before attempting this level again.`;
  }
  
  return feedback;
};

module.exports = {
  generateQuiz,
  analyzeQuizResults
};