import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { CartProvider } from './context/CartContext';
import { AboutPage } from './features/about/AboutPage';
import { BookDetailPage } from './features/book-details/BookDetailPage';
import { CataloguePage } from './features/catalogue/CataloguePage';
import { ContactPage } from './features/contact/ContactPage';
import { NotFoundPage } from './features/not-found/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<CataloguePage />} />
            <Route path="/books/:id" element={<BookDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;