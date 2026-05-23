import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Index from "./pages/Index.tsx";
import Destinations from "./pages/Destinations.tsx";
import Gallery from "./pages/Gallery.tsx";
import Reviews from "./pages/Reviews.tsx";
import Booking from "./pages/Booking.tsx";
import Contact from "./pages/Contact.tsx";
import Login from "./pages/Login.tsx";
import NotFound from "./pages/NotFound.tsx";

import ProtectedRoute from "./ProtectedRoute.jsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>

      {/* ✅ ONLY ONE TOASTER (sonner) */}
      <Sonner richColors position="top-right" />

      <BrowserRouter>
        <Navbar />

        <main className="min-h-screen">
          <Routes>

            {/* LOGIN */}
            <Route
              path="/login"
              element={
                localStorage.getItem("isLoggedIn") === "true" ? (
                  <Navigate to="/" />
                ) : (
                  <Login />
                )
              }
            />

            {/* PROTECTED ROUTES */}
            <Route
              path="/destinations"
              element={
                <ProtectedRoute>
                  <Destinations />
                </ProtectedRoute>
              }
            />

            <Route
              path="/gallery"
              element={
                <ProtectedRoute>
                  <Gallery />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reviews"
              element={
                <ProtectedRoute>
                  <Reviews />
                </ProtectedRoute>
              }
            />

            <Route
              path="/booking"
              element={
                <ProtectedRoute>
                  <Booking />
                </ProtectedRoute>
              }
            />

            <Route
              path="/contact"
              element={
                <ProtectedRoute>
                  <Contact />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>

    </TooltipProvider>
  </QueryClientProvider>
);

export default App;