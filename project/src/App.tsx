import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Login from "./pages/Login";
import Index from "./pages/Index";
import Destinations from "./pages/Destinations";
import Gallery from "./pages/Gallery";
import Reviews from "./pages/Reviews";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import { useState, useEffect } from "react";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("auth-change", syncAuth);
    return () => window.removeEventListener("auth-change", syncAuth);
  }, []);

  return (
    <BrowserRouter>
      {/* ✅ Toast must be here */}
      <Toaster richColors position="top-right" />

      {/* Navbar only after login */}
      {isLoggedIn && <Navbar />}

      <Routes>
        {/* ROOT → LOGIN */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* LOGIN */}
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/home" /> : <Login />}
        />

        {/* HOME */}
        <Route
          path="/home"
          element={isLoggedIn ? <Index /> : <Navigate to="/login" />}
        />

        {/* PROTECTED ROUTES */}
        <Route
          path="/destinations"
          element={
            isLoggedIn ? <Destinations /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/gallery"
          element={isLoggedIn ? <Gallery /> : <Navigate to="/login" />}
        />

        <Route
          path="/reviews"
          element={isLoggedIn ? <Reviews /> : <Navigate to="/login" />}
        />

        <Route
          path="/booking"
          element={isLoggedIn ? <Booking /> : <Navigate to="/login" />}
        />

        <Route
          path="/contact"
          element={isLoggedIn ? <Contact /> : <Navigate to="/login" />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {isLoggedIn && <Footer />}
    </BrowserRouter>
  );
}