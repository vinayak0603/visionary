import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Eye } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/assets/images/visionaryLogo.png"
              alt="Visionary Health Hub Logo"
              className="w-[80px] md:w-[105px] h-auto object-contain rounded-full"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-body font-medium rounded-md transition-colors ${location.pathname === link.path
                  ? "text-primary bg-steel-light"
                  : "text-foreground/70 hover:text-primary hover:bg-steel-light/50"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 98765 43210</span>
            </a>
            <Button asChild className="rounded-full font-body">
              <Link to="/appointment">Book Appointment</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-border/50 animate-fade-up">
            <div className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2.5 text-sm font-body font-medium rounded-md transition-colors ${location.pathname === link.path
                    ? "text-primary bg-steel-light"
                    : "text-foreground/70 hover:text-primary"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 px-4 flex flex-col gap-2">
                <a href="tel:+919876543210" className="flex items-center gap-2 text-sm font-body text-muted-foreground">
                  <Phone className="w-4 h-4" /> +91 98765 43210
                </a>
                <Button asChild className="rounded-full font-body w-full">
                  <Link to="/appointment" onClick={() => setIsOpen(false)}>Book Appointment</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
