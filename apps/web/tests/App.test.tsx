import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../src/App';

describe('@the-providers/web App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.endsWith('/books/filters')) {
          return Response.json({
            publishers: ['Aquiline Publications'],
            classes: ['1'],
            categories: ['Computer'],
          });
        }
        if (url.endsWith('/config/contact')) {
          return Response.json({ whatsapp: '923000000000' });
        }
        return new Response(
          JSON.stringify({
            count: 1,
            books: [
              {
                id: 'aq-hc-01',
                title: 'Hello Computer! Book 1',
                author: 'Editorial Board',
                publisher: 'Aquiline Publications',
                edition: 'SNC',
                class: '1',
                category: 'Computer',
                price: 400,
                coverUrl: null,
              },
            ],
          }),
          { status: 200 }
        );
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders brand header and loads catalogue books from API', async () => {
    render(<App />);
    expect(screen.getByText('The Providers')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('Hello Computer! Book 1')).toBeInTheDocument();
    });
  });
});
