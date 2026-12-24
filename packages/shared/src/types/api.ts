export interface ContactConfig {
  storeName: string;
  whatsapp: string;
  phone: string;
  email: string;
  city: string;
}

export interface HealthResponse {
  status: 'ok' | 'degraded';
  database: 'connected' | 'error';
  bookCount: number;
  timestamp: string;
}

export interface ApiErrorDetail {
  field: string;
  message: string;
}

export interface ApiErrorResponse {
  error: string;
  code: string;
  details?: ApiErrorDetail[];
}
