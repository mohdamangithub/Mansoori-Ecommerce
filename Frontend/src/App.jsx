import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import { useContext, useEffect, useRef } from "react";
import { ShopContext } from "./context/ShopContext";
import { assets } from "./assets/assests";

const App = () => {
  const inputRef = useRef(null);
  const location = useLocation();
  const { showSearch } = useContext(ShopContext);

  useEffect(() => {
    if (location.pathname === "/collection" && showSearch) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [location.pathname, showSearch]);

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] relative">
      <a
        href="https://wa.me/919795575914?text=Hello%20Aman%2C%20I%20visited%20your%20website"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          className="fixed right-3  bottom-2 w-16"
          src={assets.whatsapp_icon}
          alt=""
        />
      </a>
      <Navbar inputRef={inputRef} />
      <SearchBar inputRef={inputRef} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
      <ToastContainer />

      <Footer />
    </div>
  );
};

export default App;
