// Simplified API Service - Guaranteed to work
const API_BASE_URL = 'http://localhost:5000';

interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}

class SimpleApiService {
  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<ApiResponse> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    // Default headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>
    };

    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...options,
      headers
    };

    try {
      console.log(`🔗 Making API request to: ${url}`);
      const response = await fetch(url, config);
      
      console.log(`📊 Response status: ${response.status}`);
      
      const data = await response.json();
      console.log(`📦 Response data:`, data);
      
      return data;
    } catch (error) {
      console.error(`❌ API Error for ${endpoint}:`, error);
      throw new Error(`Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async post(endpoint: string, data: any): Promise<ApiResponse> {
    return this.makeRequest(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async get(endpoint: string): Promise<ApiResponse> {
    return this.makeRequest(endpoint, {
      method: 'GET'
    });
  }

  // Auth methods
  async register(userData: any): Promise<ApiResponse> {
    return this.post('/api/auth/register', userData);
  }

  async login(credentials: any): Promise<ApiResponse> {
    return this.post('/api/auth/login', credentials);
  }

  async getCurrentUser(): Promise<ApiResponse> {
    return this.get('/api/auth/me');
  }

  async forgotPassword(data: any): Promise<ApiResponse> {
    // Handle both old (email string) and new (object with email) formats
    if (typeof data === 'string') {
      // Legacy format: just email string
      return this.post('/api/auth/forgot-password', { email: data });
    } else {
      // New format: object with email
      return this.post('/api/auth/forgot-password', { email: data.email });
    }
  }

  async verifyOTP(data: any, otp?: string): Promise<ApiResponse> {
    // Handle both old (email, otp) and new (object) formats
    if (typeof data === 'string' && otp) {
      // Legacy format: verifyOTP(email, otp)
      return this.post('/api/auth/verify-otp', { email: data, otp });
    } else {
      // New format: verifyOTP(data object)
      return this.post('/api/auth/verify-otp', data);
    }
  }

  async resetPassword(resetToken: string, newPassword: string, confirmPassword: string): Promise<ApiResponse> {
    return this.post('/api/auth/reset-password', { resetToken, newPassword, confirmPassword });
  }

  // Email verification methods
  async sendEmailVerification(email: string): Promise<ApiResponse> {
    return this.post('/api/auth/send-email-verification', { email });
  }

  async verifyEmail(email: string, code: string): Promise<ApiResponse> {
    return this.post('/api/auth/verify-email', { email, code });
  }

  // Service status
  async getServiceStatus(): Promise<ApiResponse> {
    return this.get('/api/auth/service-status');
  }

  // Quiz methods
  async generateQuiz(subject: string, topic: string, numQuestions: number = 10, difficulty: string = 'medium'): Promise<ApiResponse> {
    return this.post('/api/quiz/generate', { subject, topic, numQuestions, difficulty });
  }

  async analyzeQuizResults(subject: string, topic: string, answers: Record<number, string>, questions: any[]): Promise<ApiResponse> {
    return this.post('/api/quiz/analyze', { subject, topic, answers, questions });
  }
}

export default new SimpleApiService();