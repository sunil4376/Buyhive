import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartButton from "./components/CartButton"; // Floating cart button
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import PaymentSuccess from "./pages/PaymentSuccess";
import CartProvider from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
      <CartButton />
        {/* Navbar always visible */}
        <Navbar />

        {/* Floating Cart Button visible on all pages */}
        

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<PaymentSuccess />} />
        </Routes>

        {/* Footer always visible */}
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
