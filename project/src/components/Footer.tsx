import { Link } from "react-router-dom";
import { Mountain, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-earth text-earth-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Mountain className="h-6 w-6" />
              <span className="font-display text-lg font-bold">Sahyadri Fort Trails</span>
            </div>
            <p className="text-sm opacity-80">
              Your gateway to exploring the magnificent forts of Maharashtra. Adventure, heritage, and nature await.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <Link to="/" className="hover:opacity-100 transition-opacity">Home</Link>
              <Link to="/destinations" className="hover:opacity-100 transition-opacity">Destinations</Link>
              <Link to="/gallery" className="hover:opacity-100 transition-opacity">Gallery</Link>
              <Link to="/booking" className="hover:opacity-100 transition-opacity">Book Now</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Contact</h4>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <p>📞 +91 98765 43210</p>
              <p>✉️ info@sahyadriforttrails.com</p>
              <p>📍 Pune, Maharashtra, India</p>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="hover:opacity-70 transition-opacity"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-earth-foreground/20 mt-8 pt-6 text-center text-sm opacity-60">
          © 2026 Sahyadri Fort Trails. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
