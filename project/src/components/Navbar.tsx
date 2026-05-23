import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { path: "/home", label: "Home" },
  { path: "/destinations", label: "Destinations" },
  { path: "/gallery", label: "Gallery" },
  { path: "/reviews", label: "Reviews" },
  { path: "/booking", label: "Book Now" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // ✅ reactive login state
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // sync login state (important fix)
  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);

  // logout
const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  window.dispatchEvent(new Event("auth-change")); // 🔥 notify app
  navigate("/login", { replace: true });
};

  // ✅ HIDE NAVBAR if not logged in
  if (!isLoggedIn) return null;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-foreground/80 backdrop-blur-xl border-b border-background/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">

        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2">
          <Mountain className="h-7 w-7 text-accent" />
          <span className="font-display text-xl font-bold text-background">
            Sahyadri Fort Trails
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === link.path
                  ? "text-accent bg-accent/10"
                  : "text-background/70 hover:text-background hover:bg-background/10"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Button
            size="sm"
            onClick={handleLogout}
            className="ml-2 bg-red-500 text-white hover:bg-red-600"
          >
            Logout
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-background"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-foreground/90 backdrop-blur-xl border-b border-background/10"
          >
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    pathname === link.path
                      ? "text-accent bg-accent/10"
                      : "text-background/70"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <Button
                size="sm"
                onClick={handleLogout}
                className="w-full mt-2 bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}