const googleAI = require('../services/googleAI.service');

// Mock responses for common questions
const mockResponses = {
  "upload": "To upload a PDF in Smart LMS:\n\n1. Go to your Dashboard\n2. Click on 'Upload PDF' card\n3. Select your PDF file (max 10MB)\n4. Wait for AI analysis to complete\n5. Your document will be processed and ready for AI tutoring and quiz generation!\n\nSupported formats: PDF files up to 10MB in size.",
  
  "tutor": "The AI Tutor in Smart LMS works by:\n\n1. Analyzing your uploaded documents\n2. Understanding the content and context\n3. Providing personalized explanations based on your questions\n4. Adapting to your learning style and pace\n\nYou can ask questions about any topic from your uploaded materials, and the AI will provide detailed, educational responses to help you learn better!",
  
  "quiz": "Quiz generation in Smart LMS:\n\n1. Upload your study materials (PDFs)\n2. Go to 'Generate Quiz' from your dashboard\n3. Select the document you want to create a quiz from\n4. Choose difficulty level and number of questions\n5. AI will generate multiple-choice questions with explanations\n\nThe AI analyzes your content and creates relevant, challenging questions to test your understanding!",
  
  "password": "To reset your password:\n\n1. Go to the login page\n2. Click 'Forgot Password?'\n3. Enter your email address\n4. Check your email for reset instructions\n5. Follow the link to create a new password\n\nIf you don't receive the email, check your spam folder or contact support at support@smartlms.com",
  
  "default": "I'm here to help you with Smart LMS! I can assist you with:\n\n• PDF upload and document analysis\n• Using the AI tutor for personalized learning\n• Generating quizzes from your materials\n• Account and profile management\n• Technical support questions\n\nWhat specific question do you have about Smart LMS?"
};

// Chat with AI Support Bot
const chatWithBot = async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    console.log('🤖 Processing chat message:', message);

    let response;
    
    try {
      // Try Google AI first
      const context = conversationHistory.length > 0 
        ? 'Previous conversation:\n' + conversationHistory.slice(-5).map(msg => `${msg.sender}: ${msg.text}`).join('\n') + '\n\n'
        : '';

      const supportPrompt = `
      You are a helpful AI support assistant for "Smart LMS" - an AI-powered Learning Management System. 
      
      Your role:
      - Help users with questions about the platform
      - Provide guidance on using features like PDF upload, AI tutor, quiz generation
      - Assist with account and technical issues
      - Be friendly, professional, and concise
      - If you don't know something specific about the platform, suggest contacting human support
      
      Platform features you can help with:
      - PDF Upload & Analysis
      - AI Tutor for personalized learning
      - Quiz Generation from documents
      - Profile and account management
      - Settings and preferences
      - General learning questions
      
      ${context}
      
      User: ${message}
      
      Assistant: `;

      response = await googleAI.generateContent(supportPrompt);
      console.log('✅ AI response generated successfully');
      
    } catch (error) {
      console.log('⚠️ Google AI failed, using mock response');
      
      // Use mock responses as fallback
      const lowerMessage = message.toLowerCase();
      if (lowerMessage.includes('upload') || lowerMessage.includes('pdf')) {
        response = mockResponses.upload;
      } else if (lowerMessage.includes('tutor') || lowerMessage.includes('ai')) {
        response = mockResponses.tutor;
      } else if (lowerMessage.includes('quiz') || lowerMessage.includes('test')) {
        response = mockResponses.quiz;
      } else if (lowerMessage.includes('password') || lowerMessage.includes('reset')) {
        response = mockResponses.password;
      } else {
        response = mockResponses.default;
      }
    }

    res.json({
      success: true,
      response: response,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Chat error:', error);
    
    // Final fallback response
    const fallbackResponse = "I'm sorry, I'm having trouble processing your request right now. Please try again in a moment, or contact our human support team at support@smartlms.com for immediate assistance.";
    
    res.json({
      success: true,
      response: fallbackResponse,
      timestamp: new Date().toISOString(),
      fallback: true
    });
  }
};

// Get chat suggestions/quick replies
const getChatSuggestions = async (req, res) => {
  try {
    const suggestions = [
      "How do I upload a PDF?",
      "How does the AI tutor work?",
      "Can I generate quizzes from my documents?",
      "How do I reset my password?",
      "How do I change my profile settings?",
      "What file formats are supported?",
      "How accurate are the AI-generated quizzes?",
      "Can I download my quiz results?"
    ];

    res.json({
      success: true,
      suggestions
    });
  } catch (error) {
    console.error('❌ Error getting suggestions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get suggestions'
    });
  }
};

module.exports = {
  chatWithBot,
  getChatSuggestions
};