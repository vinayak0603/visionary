import { Link } from "react-router-dom";
import { Eye, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/assets/images/visionaryLogo.png"
                alt="Visionary Health Hub Logo"
                className="w-12 h-12 object-contain rounded-full"
              />
              <div className="flex flex-col">
                <span className="text-xl font-heading font-extrabold text-white tracking-tight">Visionary</span>
                <span className="text-[10px] font-body font-bold text-primary uppercase tracking-[0.2em] -mt-1">Health Hub</span>
              </div>
            </div>
            <p className="text-sm font-body text-primary-foreground/70 leading-relaxed mb-5">
              Providing advanced, compassionate eye care with cutting-edge technology and 15+ years of clinical excellence.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary transition-colors flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2.5 font-body text-sm text-primary-foreground/70">
              {[
                { label: "About Dr. Mehta", path: "/about" },
                { label: "Our Services", path: "/services" },
                { label: "Patient Reviews", path: "/testimonials" },
                { label: "Book Appointment", path: "/appointment" },
                { label: "Gallery", path: "/gallery" },
                { label: "FAQs", path: "/faq" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-primary-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3 font-body text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span>42, MG Road, Near City Mall, Pune, Maharashtra 411001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-primary" />
                <a href="tel:+919876543210" className="hover:text-primary-foreground">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0 text-primary" />
                <a href="mailto:info@visionaryhealth.hub" className="hover:text-primary-foreground">info@visionaryhealth.hub</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <div>
                  <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                  <p>Sunday: 10:00 AM – 2:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Emergency */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Emergency Care</h4>
            <p className="text-sm font-body text-primary-foreground/70 mb-4">
              Experiencing sudden vision loss, eye injury, or severe pain? Our emergency team is ready.
            </p>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-5 py-2.5 text-sm font-body font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" /> Emergency Helpline
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-xs font-body text-primary-foreground/50">
          © 2026 Visionary Health Hub. All rights reserved. Providing Excellence in Ophthalmic Care.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
