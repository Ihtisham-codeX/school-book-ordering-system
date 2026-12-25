import type {
  Book,
  BooksResponse,
  FilterOptionsResponse,
  WhatsAppOrderRequest,
  WhatsAppOrderResponse,
  CartItemInput,
  CartSummaryResponse,
  ContactConfig,
  HealthResponse,
} from '@the-providers/shared';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';

export class ApiHttpError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiHttpError';
  }
}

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
    throw new ApiHttpError(response.status, message);
  }

  return (await response.json()) as T;
}

export const apiClient = {
  getHealth: () => fetchJson<HealthResponse>('/health'),
  getBooks: (search = '') => fetchJson<BooksResponse>('/books' + search),
  getBookById: (id: string) => fetchJson<Book>('/books/' + encodeURIComponent(id)),
  getFilters: () => fetchJson<FilterOptionsResponse>('/books/filters'),
  summarize: (items: CartItemInput[]) =>
    fetchJson<CartSummaryResponse>('/cart/summary', {
      method: 'POST',
      body: JSON.stringify({ items }),
    }),
  prepareOrder: (order: WhatsAppOrderRequest) =>
    fetchJson<WhatsAppOrderResponse>('/orders/whatsapp', {
      method: 'POST',
      body: JSON.stringify(order),
    }),
  getContactConfig: () => fetchJson<ContactConfig>('/config/contact'),
};
