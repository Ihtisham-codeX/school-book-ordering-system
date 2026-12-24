import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { CartProvider } from './context/CartContext';
import { BookDetailPage } from './features/book-details/BookDetailPage';
import { CataloguePage } from './features/catalogue/CataloguePage';
import { ContactPage } from './features/contact/ContactPage';

function NotFoundPage() {
  return (
    <section className="scaffold-banner">
      <h1>Page Not Found</h1>
      <p className="meta">The requested page does not exist.</p>
      <Link to="/">Back to Catalogue</Link>
    </section>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<CataloguePage />} />
            <Route path="/books/:id" element={<BookDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
