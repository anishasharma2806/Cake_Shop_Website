// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import ProductPage from "./components/ProductPage";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PlaceOrder from "./components/PlaceOrder";
import Confirmation from "./components/Confirmation";
import Payment from "./components/Payment";
import CartToast from "./components/CartToast";
import OrderTracking from "./components/OrderTracking";
import ThankYou from "./components/ThankYou";
import OrderHistory from "./components/OrderHistory";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/cart-toast" element={<CartToast />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/order-history" element={<OrderHistory />} />
        <Route path="/order-tracking/:id" element={<OrderTracking />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
