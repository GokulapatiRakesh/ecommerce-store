import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import ProductDetails from "./pages/ProductDetails";

function App() {
  // 🔍 Search State
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>

      {/* ✅ Navbar */}
      <Navbar setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* 🔍 Products with search */}
        <Route path="/products" element={<Products search={search} />} />

        {/* 📄 Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />

        {/* 🛒 Cart Flow */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />

        {/* 🔥 Product Details (FIXED POSITION) */}
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;