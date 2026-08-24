import { ApiError } from '../error/ApiError';

const API_BASE_URL ='https://mpsbkmtzjwpzbgzordak.supabase.co/rest/v1';

export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, options);

  if (!response.ok) {
    const errorData = await response.json();
    throw new ApiError(response.status, errorData.message || 'API request failed');
  }

  return response.json() as Promise<T>;
}
