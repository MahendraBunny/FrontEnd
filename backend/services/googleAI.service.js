const { GoogleGenerativeAI } = require('@google/generative-ai');

class GoogleAIService {
  constructor() {
    this.apiKey = process.env.GOOGLE_API_KEY;
    if (!this.apiKey) {
      console.warn('⚠️ Google API Key not found in environment variables');
      return;
    }
    
    try {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-pro-latest' }); // Try latest model
      console.log('✅ Google AI Service initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize Google AI Service:', error.message);
    }
  }

  async generateContent(prompt) {
    if (!this.model) {
      throw new Error('Google AI Service not properly initialized');
    }

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return text;
    } catch (error) {
      // Silently fail - let the controller handle fallback
      throw new Error('AI generation unavailable');
    }
  }

  async generateQuiz(content, options = {}) {
    const { numQuestions = 5, difficulty = 'medium' } = options;
    
    const prompt = `
    Based on the following content, generate ${numQuestions} multiple-choice quiz questions with ${difficulty} difficulty level.
    
    Content: ${content}
    
    Format the response as JSON with this structure:
    {
      "questions": [
        {
          "question": "Question text",
          "options": ["A", "B", "C", "D"],
          "correct": 0,
          "explanation": "Why this answer is correct"
        }
      ]
    }
    `;

    try {
      const response = await this.generateContent(prompt);
      return JSON.parse(response);
    } catch (error) {
      console.error('❌ Quiz generation failed:', error.message);
      throw new Error('Failed to generate quiz');
    }
  }

  async tutorChat(question, context = '') {
    const prompt = `
    You are an AI tutor. Answer the following question in a helpful, educational way.
    ${context ? `Context: ${context}` : ''}
    
    Question: ${question}
    
    Provide a clear, concise answer that helps the student understand the concept.
    `;

    try {
      return await this.generateContent(prompt);
    } catch (error) {
      console.error('❌ Tutor chat failed:', error.message);
      throw new Error('Failed to get tutor response');
    }
  }
}

module.exports = new GoogleAIService();