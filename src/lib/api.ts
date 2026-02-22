import type { ApiResponse } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  setToken(token: string | null) {
    this.token = token;
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('auth_token', token);
      } else {
        localStorage.removeItem('auth_token');
      }
    }
  }

  getToken(): string | null {
    if (this.token) return this.token;
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const token = this.getToken();

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      // If the backend already wraps responses with { success, code, content }, use as-is
      if (typeof data === 'object' && data !== null && 'success' in data) {
        return data as ApiResponse<T>;
      }

      // Otherwise, build a standard envelope from the HTTP status
      if (response.ok) {
        return {
          success: true,
          code: response.status,
          content: data as T,
        };
      }

      return {
        success: false,
        code: response.status,
        content: {
          code: response.status,
          message: data?.message || data?.detail || response.statusText,
          errors: data?.errors,
        },
      };
    } catch (error) {
      return {
        success: false,
        code: 500,
        content: {
          code: 500,
          message:
            error instanceof Error ? error.message : 'Network error occurred',
        },
      };
    }
  }

  private get<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  private post<T>(endpoint: string, body?: unknown) {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  private put<T>(endpoint: string, body?: unknown) {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  private patch<T>(endpoint: string, body?: unknown) {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  private delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // ── Auth ──────────────────────────────────────────────────────────────────

  auth = {
    login: (email: string, password: string) =>
      this.post<{ token: string }>('/api/auth/login', { email, password }),

    register: (data: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
    }) => this.post<{ token: string }>('/api/auth/register', data),

    me: () =>
      this.get<{
        id: number;
        firstName: string;
        lastName: string;
        email: string;
        roles: string[];
        hasProfile: boolean;
      }>('/api/auth/me'),

    logout: () => {
      this.setToken(null);
      return Promise.resolve();
    },
  };

  // ── Profile ───────────────────────────────────────────────────────────────

  profile = {
    me: () => this.get<unknown>('/v1/api/profile/me'),
    create: (data: unknown) => this.post<unknown>('/v1/api/profile/create', data),
    update: (data: unknown) => this.put<unknown>('/v1/api/profile/update', data),
  };

  // ── Projects ──────────────────────────────────────────────────────────────

  projects = {
    list: (params?: Record<string, string>) => {
      const query = params ? '?' + new URLSearchParams(params).toString() : '';
      return this.get<unknown>(`/v1/api/project/list${query}`);
    },
    myProjects: () => this.get<unknown>('/v1/api/project/my-projects'),
    get: (id: number) => this.get<unknown>(`/v1/api/project/${id}`),
    create: (data: unknown) => this.post<unknown>('/v1/api/project/create', data),
    update: (id: number, data: unknown) =>
      this.put<unknown>(`/v1/api/project/${id}`, data),
    delete: (id: number) => this.delete<unknown>(`/v1/api/project/${id}`),
    toggleFeatured: (id: number) =>
      this.patch<unknown>(`/v1/api/project/${id}/toggle-featured`),
  };

  // ── Skills ────────────────────────────────────────────────────────────────

  skills = {
    list: () => this.get<unknown>('/v1/api/skill/list'),
    get: (id: number) => this.get<unknown>(`/v1/api/skill/${id}`),
    create: (data: unknown) => this.post<unknown>('/v1/api/skill/create', data),
    update: (id: number, data: unknown) =>
      this.put<unknown>(`/v1/api/skill/${id}`, data),
    delete: (id: number) => this.delete<unknown>(`/v1/api/skill/${id}`),
  };

  // ── Categories ────────────────────────────────────────────────────────────

  categories = {
    list: () => this.get<unknown>('/v1/api/category/list'),
    get: (id: number) => this.get<unknown>(`/v1/api/category/${id}`),
    create: (data: unknown) =>
      this.post<unknown>('/v1/api/category/create', data),
    update: (id: number, data: unknown) =>
      this.put<unknown>(`/v1/api/category/${id}`, data),
    delete: (id: number) => this.delete<unknown>(`/v1/api/category/${id}`),
  };

  // ── Certifications ────────────────────────────────────────────────────────

  certifications = {
    list: () => this.get<unknown>('/v1/api/certification/list'),
    get: (id: number) => this.get<unknown>(`/v1/api/certification/${id}`),
    create: (data: unknown) =>
      this.post<unknown>('/v1/api/certification/create', data),
    update: (id: number, data: unknown) =>
      this.put<unknown>(`/v1/api/certification/${id}`, data),
    delete: (id: number) =>
      this.delete<unknown>(`/v1/api/certification/${id}`),
  };

  // ── Companies ─────────────────────────────────────────────────────────────

  companies = {
    list: () => this.get<unknown>('/v1/api/company/list'),
    get: (id: number) => this.get<unknown>(`/v1/api/company/${id}`),
    create: (data: unknown) =>
      this.post<unknown>('/v1/api/company/create', data),
    update: (id: number, data: unknown) =>
      this.put<unknown>(`/v1/api/company/${id}`, data),
    delete: (id: number) => this.delete<unknown>(`/v1/api/company/${id}`),
  };

  // ── Clients ───────────────────────────────────────────────────────────────

  clients = {
    list: () => this.get<unknown>('/v1/api/client/list'),
    get: (id: number) => this.get<unknown>(`/v1/api/client/${id}`),
    create: (data: unknown) =>
      this.post<unknown>('/v1/api/client/create', data),
    update: (id: number, data: unknown) =>
      this.put<unknown>(`/v1/api/client/${id}`, data),
    delete: (id: number) => this.delete<unknown>(`/v1/api/client/${id}`),
  };

  // ── User ──────────────────────────────────────────────────────────────────

  user = {
    current: () => this.get<unknown>('/v1/api/user/current'),
  };
}

export const api = new ApiClient(API_BASE_URL);
export default api;
