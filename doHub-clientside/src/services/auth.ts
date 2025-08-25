import { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  ProfileUpdateRequest, 
  User 
} from '@/types/auth';
import apiClient from './api';

class AuthService {
  private static readonly AUTH_STORAGE_KEY = 'auth';

  // Store auth data in localStorage
  private static setAuthData(user: User, token: string): void {
    const authData = {
      user,
      token,
      timestamp: Date.now()
    };
    localStorage.setItem(this.AUTH_STORAGE_KEY, JSON.stringify(authData));
  }

  // Get auth data from localStorage
  private static getAuthData(): { user: User; token: string; timestamp: number } | null {
    try {
      const authData = localStorage.getItem(this.AUTH_STORAGE_KEY);
      return authData ? JSON.parse(authData) : null;
    } catch {
      return null;
    }
  }

  // Clear auth data from localStorage
  private static clearAuthData(): void {
    localStorage.removeItem(this.AUTH_STORAGE_KEY);
  }

  // Check if token is expired (valid for 7 days)
  private static isTokenValid(timestamp: number): boolean {
    const tokenLifetime = 7 * 24 * 60 * 60 * 1000; // 7 days
    return Date.now() - timestamp < tokenLifetime;
  }

  // Get current authentication state
  static getAuthState(): { user: User | null; token: string | null; isAuthenticated: boolean } {
    const authData = this.getAuthData();
    
    if (authData && this.isTokenValid(authData.timestamp)) {
      return {
        user: authData.user,
        token: authData.token,
        isAuthenticated: true
      };
    }

    // Clear expired token
    if (authData) {
      this.clearAuthData();
    }

    return {
      user: null,
      token: null,
      isAuthenticated: false
    };
  }

  // Register new user
  static async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    
    if (response.success) {
      this.setAuthData(response.data.user, response.data.token);
    }
    
    return response;
  }

  // Login user
  static async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    
    if (response.success) {
      this.setAuthData(response.data.user, response.data.token);
    }
    
    return response;
  }

  // Logout user
  static async logout(): Promise<{ success: boolean; message: string }> {
    const authState = this.getAuthState();
    
    if (authState.isAuthenticated) {
      try {
        await apiClient.post('/auth/logout');
      } catch (error) {
        // Silently handle logout errors, but still clear local storage
        console.warn('Logout API call failed, but clearing local storage anyway:', error);
      }
    }
    
    this.clearAuthData();
    return { success: true, message: 'Logged out successfully' };
  }

  // Get user profile
  static async getProfile(): Promise<{ success: boolean; data?: { user: User }; message?: string }> {
    try {
      const response = await apiClient.get<{ success: boolean; data: { user: User } }>('/auth/profile');
      return response;
    } catch (error: any) {
      if (error.status === 401) {
        this.clearAuthData();
        return { success: false, message: 'Session expired. Please log in again.' };
      }
      return { success: false, message: 'Failed to fetch profile' };
    }
  }

  // Update user profile
  static async updateProfile(data: ProfileUpdateRequest): Promise<{ success: boolean; data?: { user: User }; message?: string }> {
    try {
      const response = await apiClient.put<{ success: boolean; data: { user: User } }>('/auth/profile', data);
      
      if (response.success && response.data) {
        // Update stored user data
        const authData = this.getAuthData();
        if (authData) {
          const updatedUser = { ...authData.user, ...response.data.user };
          this.setAuthData(updatedUser, authData.token);
        }
      }
      
      return response;
    } catch (error: any) {
      if (error.status === 401) {
        this.clearAuthData();
        return { success: false, message: 'Session expired. Please log in again.' };
      }
      return { success: false, message: 'Failed to update profile' };
    }
  }

  // Get auth headers for API requests
  static getAuthHeaders(): Record<string, string> {
    const authState = this.getAuthState();
    return authState.isAuthenticated ? { Authorization: `Bearer ${authState.token}` } : {};
  }

  // Check if user is authenticated
  static isAuthenticated(): boolean {
    return this.getAuthState().isAuthenticated;
  }

  // Get current user
  static getCurrentUser(): User | null {
    return this.getAuthState().user;
  }

  // Get current token
  static getToken(): string | null {
    return this.getAuthState().token;
  }
}

export default AuthService;