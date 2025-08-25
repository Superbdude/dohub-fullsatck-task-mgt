import { API_BASE_URL } from '@/config/environment';
import { Task, CreateTaskRequest, UpdateTaskRequest, TaskStats } from '@/types/task';
import AuthService from './auth';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(response.status, errorData.message || `HTTP error! status: ${response.status}`);
  }
  
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
};

const apiClient = {
  async get<T>(url: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        ...AuthService.getAuthHeaders(),
      },
    });
    return handleResponse(response);
  },

  async post<T>(url: string, data?: any): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...AuthService.getAuthHeaders(),
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    return handleResponse(response);
  },

  async put<T>(url: string, data?: any): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...AuthService.getAuthHeaders(),
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    return handleResponse(response);
  },

  async delete<T>(url: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'DELETE',
      headers: {
        ...AuthService.getAuthHeaders(),
      },
    });
    return handleResponse(response);
  },
};

export const taskService = {
  // Get all tasks with optional filters
  getTasks: (filters?: { search?: string; priority?: string; category?: string; status?: string; tags?: string[] }) => {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.tags?.length) filters.tags.forEach(tag => params.append('tags', tag));

    const queryString = params.toString();
    return apiClient.get<Task[]>(`/tasks${queryString ? `?${queryString}` : ''}`);
  },

  // Get single task
  getTask: (id: string) => apiClient.get<Task>(`/tasks/${id}`),

  // Create new task
  createTask: (taskData: CreateTaskRequest) => apiClient.post<Task>('/tasks', taskData),

  // Update task
  updateTask: (id: string, taskData: UpdateTaskRequest) => apiClient.put<Task>(`/tasks/${id}`, taskData),

  // Delete task
  deleteTask: (id: string) => apiClient.delete<{ success: boolean; message: string }>(`/tasks/${id}`),

  // Get task statistics
  getTaskStats: () => apiClient.get<TaskStats>('/tasks/stats'),

  // Start task timer
  startTimer: (id: string) => apiClient.post<Task>(`/tasks/${id}/timer/start`),

  // Stop task timer
  stopTimer: (id: string) => apiClient.post<Task>(`/tasks/${id}/timer/stop`),

  // Clear all tasks
  clearAllTasks: () => apiClient.delete<{ success: boolean; message: string }>('/tasks'),
};

export default apiClient;