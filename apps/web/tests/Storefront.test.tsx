import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from '../src/App';
import { apiClient, ApiHttpError } from '../src/services/apiClient';

const book = {
  id: 'math-1',
  title: 'Math One',
  price: 450,
  publisher: 'School Press',
  class: '1',
  category: 'Math',
  author: 'Editor',
  edition: null,
  coverUrl: null,
};
const customer = { name: 'Test Customer', phone: '03001234567', address: 'Test Street 1' };
const order = {
  grandTotal: 450,
  whatsappNumber: '923000000000',
  message: 'Prepared order',
  whatsappUrl: 'https://wa.me/923000000000?text=Prepared%20order',
};

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
  vi.spyOn(apiClient, 'getBooks').mockResolvedValue({ books: [book], count: 1 });
  vi.spyOn(apiClient, 'getBookById').mockResolvedValue(book);
  vi.spyOn(apiClient, 'getFilters').mockResolvedValue({
    publishers: [book.publisher],
    classes: ['1'],
    categories: ['Math'],
  });
  vi.spyOn(apiClient, 'getContactConfig').mockResolvedValue({
    whatsapp: order.whatsappNumber,
    phone: '',
    email: '',
    city: 'Lahore',
    storeName: 'The Providers',
  });
  vi.spyOn(apiClient, 'summarize').mockImplementation(async ([item]) => ({
    items: [{ ...item, title: book.title, unitPrice: 450, lineTotal: item.quantity * 450 }],
    grandTotal: item.quantity * 450,
  }));
  vi.spyOn(apiClient, 'prepareOrder').mockResolvedValue(order);
  vi.spyOn(window, 'open').mockReturnValue(null);
});
afterEach(() => {
  vi.restoreAllMocks();
});

function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

it('combines title, filters and sort, shows empty results and clears the URL', async () => {
  render(<App />);
  await screen.findByText(book.title);
  vi.mocked(apiClient.getBooks).mockResolvedValueOnce({ books: [], count: 0 });
  change('Search by title', 'missing');
  change('Publisher', book.publisher);
  change('Class', '1');
  change('Category', 'Math');
  change('Sort by', 'price_desc');
  await screen.findByText('No books found.');
  expect(apiClient.getBooks).toHaveBeenLastCalledWith(
    '?q=missing&publisher=School+Press&class=1&category=Math&sort=price_desc'
  );
  fireEvent.click(screen.getByText('Clear all filters'));
  await screen.findByText(book.title);
  expect(location.search).toBe('');
});

it('keeps the selected class through book details and offers a separate enquiry link', async () => {
  window.history.replaceState({}, '', '/?class=1');
  render(<App />);
  fireEvent.click(await screen.findByText(book.title));
  expect(await screen.findByRole('link', { name: /question on WhatsApp/ })).toHaveAttribute(
    'href',
    'https://wa.me/' + order.whatsappNumber
  );
  fireEvent.click(await screen.findByText('Back to all books'));
  await screen.findByText(book.title);
  expect(screen.getByLabelText('Class')).toHaveValue('1');
});

it('fetches book details via GET /api/books/:id and renders not-found on 404', async () => {
  vi.mocked(apiClient.getBookById).mockRejectedValueOnce(new ApiHttpError(404, 'Book not found'));
  window.history.replaceState({}, '', '/books/missing-book');
  render(<App />);
  expect(await screen.findByText('We couldn’t find that book')).toBeInTheDocument();
  expect(apiClient.getBookById).toHaveBeenCalledWith('missing-book');
});

async function openCart() {
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: 'Add Math One to cart' }));
  fireEvent.click(screen.getByText('Cart (1)'));
  const submit = screen.getByText('Order on WhatsApp');
  await waitFor(() => expect(submit).toBeEnabled());
  return submit;
}

function fill() {
  change('Full name', customer.name);
  change('Phone number', customer.phone);
  change('Delivery address', customer.address);
}

it('validates details, opens a prepared order and stores only the cart', async () => {
  const submit = await openCart();
  fireEvent.click(submit);
  expect(screen.getAllByRole('alert')).toHaveLength(3);
  fill();
  change('Phone number', 'abcdefg');
  fireEvent.click(submit);
  expect(apiClient.prepareOrder).not.toHaveBeenCalled();
  change('Phone number', customer.phone);
  fireEvent.click(submit);
  await screen.findByText(/If WhatsApp/);
  const items = [{ bookId: book.id, quantity: 1 }];
  expect(apiClient.prepareOrder).toHaveBeenCalledWith({ customer, items });
  expect(window.open).toHaveBeenCalledWith(order.whatsappUrl, '_blank', 'noopener,noreferrer');
  expect(localStorage.getItem('providers-cart')).toBe(JSON.stringify(items));
  expect(localStorage.length).toBe(1);
  fireEvent.click(screen.getByLabelText('Close cart'));
  fireEvent.click(screen.getByText('Cart (1)'));
  expect(screen.getByLabelText('Full name')).toHaveValue('');
});

it('recalculates totals and removes the form with the last item', async () => {
  await openCart();
  fill();
  fireEvent.click(screen.getByLabelText('Increase quantity of Math One'));
  expect(await screen.findAllByText('Rs 900')).toHaveLength(2);
  expect(screen.getByLabelText('Full name')).toHaveValue(customer.name);
  fireEvent.click(screen.getByText('Remove'));
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  expect(screen.queryByText('Order on WhatsApp')).toBeNull();
});

it('supports retry and offers manual copying for oversized messages', async () => {
  vi.mocked(apiClient.prepareOrder)
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce({ ...order, whatsappUrl: order.whatsappUrl + 'x'.repeat(1800) });
  const submit = await openCart();
  fill();
  fireEvent.click(submit);
  await screen.findByRole('alert');
  fireEvent.click(submit);
  expect(await screen.findByLabelText('Order message')).toHaveValue(order.message);
  expect(window.open).not.toHaveBeenCalled();
  change('Full name', 'Another name');
  expect(screen.queryByLabelText('Order message')).toBeNull();
});

it('blocks checkout when a saved book is no longer available', async () => {
  localStorage.setItem('providers-cart', JSON.stringify([{ bookId: 'missing', quantity: 1 }]));
  vi.mocked(apiClient.summarize).mockResolvedValue({ items: [], grandTotal: 0 });
  render(<App />);
  fireEvent.click(screen.getByText('Cart (1)'));
  await screen.findByText('Unavailable book');
  expect(screen.getByText('Order on WhatsApp')).toBeDisabled();
  expect(apiClient.prepareOrder).not.toHaveBeenCalled();
});

it('asks for a fresh review when the server returns a changed total', async () => {
  vi.mocked(apiClient.prepareOrder).mockResolvedValue({ ...order, grandTotal: 500 });
  const submit = await openCart();
  fill();
  fireEvent.click(submit);
  expect(await screen.findByRole('alert')).toHaveTextContent('Prices changed');
  expect(window.open).not.toHaveBeenCalled();
});
