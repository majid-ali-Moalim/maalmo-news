/**
 * Centralized API configuration and utilities
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = {
  baseUrl: API_URL,
  
  /**
   * Make a fetch request with proper error handling
   */
  async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${API_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          message: `HTTP ${response.status}: ${response.statusText}`,
        }));
        throw new Error(error.message || 'Request failed');
      }

      // Handle empty responses
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      
      return response as unknown as T;
    } catch (error: any) {
      // Network errors
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error(
          `Unable to connect to the server. Please ensure the backend is running on ${API_URL}`
        );
      }
      throw error;
    }
  },

  /**
   * Make an authenticated request
   */
  async authenticatedRequest<T>(
    endpoint: string,
    token: string,
    options?: RequestInit
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      headers: {
        ...options?.headers,
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

// Export commonly used endpoints
export const endpoints = {
  auth: {
    login: '/auth/login',
    profile: '/auth/profile',
  },
  articles: {
    list: '/articles',
    get: (id: string) => `/articles/${id}`,
    create: '/articles',
    update: (id: string) => `/articles/${id}`,
    delete: (id: string) => `/articles/${id}`,
    publish: (id: string) => `/articles/${id}/publish`,
    status: (id: string) => `/articles/${id}/status`,
    audit: (id: string) => `/articles/${id}/audit`,
    revisions: (id: string) => `/articles/${id}/revisions`,
    search: '/articles/search',
    highlights: '/articles/highlights',
    view: (id: string) => `/articles/${id}/view`,
  },
  categories: {
    list: '/categories',
    get: (id: string) => `/categories/${id}`,
  },
  authors: {
    get: (id: string) => `/authors/${id}`,
  },
  media: {
    list: '/media',
  },
};

