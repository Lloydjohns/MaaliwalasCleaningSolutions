import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import BookingForm from "@/components/forms/BookingForm";
import logo from "@/assets/McSolutions-Logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  const textColorClass = scrolled
    ? "text-muted-foreground hover:text-primary"
    : "text-white hover:text-white/80";

  const activeLinkClass = scrolled ? "text-primary" : "text-white";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/95 backdrop-blur-md shadow-lg border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container-narrow flex items-center justify-between h-16 md:h-20">
          {/* LOGO */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="McSolutions logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? activeLinkClass
                    : textColorClass
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Button
              size="sm"
              onClick={() => setBookingOpen(true)}
              className={`rounded-full px-6 font-semibold ${
                scrolled ? "" : "bg-white text-foreground hover:bg-white/90"
              }`}
            >
              Book Now
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className={`md:hidden p-2 ${
              scrolled ? "text-foreground" : "text-white"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-card border-b border-border overflow-hidden"
            >
              <div className="container-narrow py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-sm font-medium py-2 transition-colors ${
                      location.pathname === link.to
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                <Button
                  onClick={() => setBookingOpen(true)}
                  className="w-full rounded-full font-semibold mt-2"
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sticky mobile CTA */}
        <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-card/95 backdrop-blur-md border-t border-border p-3">
          <div className="flex gap-2">
            <a href="tel:+639171234567" className="flex-1">
              <Button variant="outline" className="w-full rounded-full gap-2">
                <Phone size={16} /> Call Now
              </Button>
            </a>

            <Button
              onClick={() => setBookingOpen(true)}
              className="flex-1 rounded-full"
            >
              Book Now
            </Button>
          </div>
        </div>
      </nav>

      {/* 🔥 BOOKING MODAL */}
      <AnimatePresence>
        {bookingOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBookingOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[90]"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: -40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="fixed inset-x-0 top-6 z-[100] mx-auto w-[95%] max-w-3xl"
            >
              <div className="bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-border">
                  <div>
                    <h2 className="text-xl font-bold">
                      Book Your Cleaning
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Choose date, time, and service details
                    </p>
                  </div>

                  <button
                    onClick={() => setBookingOpen(false)}
                    className="p-2 rounded-lg hover:bg-muted"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 max-h-[75vh] overflow-y-auto">
                  <BookingForm />
                </div>

                {/* Footer */}
                <div className="border-t border-border p-4 bg-muted/40 text-xs text-muted-foreground">
                  ✔ Transparent pricing • ✔ No hidden fees • ✔ Satisfaction guaranteed
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;