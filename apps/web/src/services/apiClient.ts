import type { BooksResponse, ContactConfig, HealthResponse } from '@the-providers/shared';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = (await response.json()) as { error?: string };
      if (data.error) message = data.error;
    } catch {
      // Ignore JSON parse failures on non-JSON error payloads
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export const apiClient = {
  getHealth: () => fetchJson<HealthResponse>('/health'),
  getBooks: () => fetchJson<BooksResponse>('/books'),
  getContactConfig: () => fetchJson<ContactConfig>('/config/contact'),
};
