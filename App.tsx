
import React, { useState, useEffect } from 'react';
// Added Link to the imports from react-router-dom
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './pages/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import { Product, CartItem } from './types';

// Scroll to top on route change component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (product: Product | CartItem) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + ( (product as CartItem).quantity || 1) } 
            : item
        );
      }
      return [...prev, { ...product, quantity: (product as CartItem).quantity || 1 }];
    });
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeCartItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header cartCount={cartCount} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
            <Route 
              path="/cart" 
              element={
                <Cart 
                  items={cartItems} 
                  onUpdateQuantity={updateQuantity} 
                  onRemove={removeCartItem} 
                />
              } 
            />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/checkout" element={<CheckoutPlaceholder />} />
            <Route path="/contact" element={<ContactPlaceholder />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

// Simple placeholders to complete the route set without cluttering the main logic
const AboutPage = () => (
  <div className="max-w-4xl mx-auto py-32 px-6 text-center animate-in fade-in duration-700">
    <h1 className="text-5xl font-black font-serif mb-10">Về LUXE</h1>
    <p className="text-xl text-gray-500 leading-relaxed mb-10">
      Được thành lập vào năm 1994, LUXE mang sứ mệnh kiến tạo những không gian sống đẳng cấp thông qua nghệ thuật thiết kế nội thất đương đại và kỹ nghệ thủ công bậc thầy.
    </p>
    <img src="https://picsum.photos/1200/600?interior" className="rounded-3xl shadow-2xl mb-10" alt="Showroom" />
  </div>
);

const CheckoutPlaceholder = () => (
  <div className="max-w-4xl mx-auto py-40 px-6 text-center">
    <h1 className="text-4xl font-bold mb-4">Trang Thanh toán</h1>
    <p className="text-gray-500">Đây là trang giả lập thanh toán. Cảm ơn quý khách đã trải nghiệm demo.</p>
    <Link to="/" className="mt-8 inline-block bg-accent-gold text-white px-8 py-3 rounded-full font-bold">Về trang chủ</Link>
  </div>
);

const ContactPlaceholder = () => (
  <div className="max-w-4xl mx-auto py-40 px-6 text-center">
    <h1 className="text-4xl font-bold mb-4">Liên hệ với LUXE</h1>
    <p className="text-gray-500">Showroom: 123 Đường Nghệ Thuật, Quận 1, TP.HCM</p>
    <p className="text-gray-500">Hotline: 1800 6789</p>
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
       <input type="text" placeholder="Họ và tên" className="p-4 bg-gray-50 rounded-xl border-none" />
       <input type="email" placeholder="Email" className="p-4 bg-gray-50 rounded-xl border-none" />
       <textarea placeholder="Tin nhắn của bạn" className="p-4 bg-gray-50 rounded-xl border-none md:col-span-2 h-32" />
       <button className="bg-black text-white p-4 rounded-xl font-bold md:col-span-2">Gửi tin nhắn</button>
    </div>
  </div>
);

export default App;
