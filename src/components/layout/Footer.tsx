import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/McSolutions-Logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-narrow section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            {/* ✅ CLICKABLE LOGO */}
            <Link to="/" className="inline-block mb-4">
              <img
                src={logo}
                alt="Maaliwalas Cleaning Solutions logo"
                className="h-14 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </Link>

            <p className="text-background/70 text-sm leading-relaxed">
              Professional home cleaning services in LZM. Trusted by 500+ happy customers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-background/90">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", to: "/" },
                { label: "Services", to: "/services" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-background/60 hover:text-secondary text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-background/90">
              Services
            </h4>
            <div className="flex flex-col gap-2 text-sm text-background/60">
              <span>Regular Cleaning</span>
              <span>Deep Cleaning</span>
              <span>Move In/Out Cleaning</span>
              <span>Office Cleaning</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-background/90">
              Contact Us
            </h4>
            <div className="flex flex-col gap-3 text-sm text-background/60">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-2 hover:text-secondary transition-colors"
              >
                <Phone size={14} /> +63 917 123 4567
              </a>

              <a
                href="mailto:mcsolutions@gmail.com"
                className="flex items-center gap-2 hover:text-secondary transition-colors"
              >
                <Mail size={14} /> mcsolutions@gmail.com
              </a>

              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" /> Marikina, LZM.
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 text-center text-sm text-background/40">
          © {new Date().getFullYear()} Maaliwalas Cleaning Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;