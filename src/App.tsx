import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { Home } from './pages/Home';
import { ProductsByCategory } from './pages/ProductsByCategory';
import { CartPage } from './pages/CartPage';
import './App.css';

const CartIcon = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <Link to="/carrito" className="cart-icon">
      🛒
      {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
    </Link>
  );
};

function AppContent() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="header-title">
          <h1>🛍️ Mi Tienda Online</h1>
        </Link>
        <CartIcon />
      </header>
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos/categoria/:slug" element={<ProductsByCategory />} />
          <Route path="/carrito" element={<CartPage />} />
        </Routes>
      </main>
      
      <footer className="app-footer">
        <p>© 2024 Proyecto Final - React con TypeScript</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;