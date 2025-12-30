import apiService from './api';

interface User {
  id: string;
  name?: string;
  fullName?: string;
  email: string;
  createdAt: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: User;
  };
}

class AuthService {
  // Register user
  async registerUser(userData: any): Promise<AuthResponse> {
    try {
      const response = await apiService.post('/api/auth/register', userData);
      
      if (response.success && response.data.token) {
        this.setToken(response.data.token);
        this.setUser(response.data.user);
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Login user
  async loginUser(credentials: any): Promise<AuthResponse> {
    try {
      const response = await apiService.post('/api/auth/login', credentials);
      
      if (response.success && response.data.token) {
        this.setToken(response.data.token);
        this.setUser(response.data.user);
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get current user (protected)
  async getCurrentUser(): Promise<AuthResponse> {
    try {
      const response = await apiService.get('/api/auth/me');
      
      if (response.success) {
        this.setUser(response.data.user);
      }
      
      return response;
    } catch (error) {
      // If token is invalid, clear auth data
      if (error instanceof Error && (error.message.includes('token') || error.message.includes('expired'))) {
        this.logout();
      }
      throw error;
    }
  }

  // Set token in localStorage
  setToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  // Get token from localStorage
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  // Set user data in localStorage
  setUser(user: User): void {
    localStorage.setItem('user_data', JSON.stringify(user));
  }

  // Get user data from localStorage
  getUser(): User | null {
    const userData = localStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Logout user
  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
  }

  // Forgot password - send OTP
  async forgotPassword(email: string): Promise<AuthResponse> {
    try {
      const response = await apiService.post('/api/auth/forgot-password', { email });
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Verify OTP
  async verifyOTP(email: string, otp: string): Promise<AuthResponse> {
    try {
      const response = await apiService.post('/api/auth/verify-otp', { email, otp });
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Reset password
  async resetPassword(resetToken: string, newPassword: string, confirmPassword: string): Promise<AuthResponse> {
    try {
      const response = await apiService.post('/api/auth/reset-password', {
        resetToken,
        newPassword,
        confirmPassword
      });
      return response;
    } catch (error) {
      throw error;
    }
  }
}

export default new AuthService();