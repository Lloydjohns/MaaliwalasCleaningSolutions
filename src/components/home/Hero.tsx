import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, Shield, Award } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-clean-home.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Spotless modern living room" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
      </div>

      <div className="container-narrow relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-semibold mb-6 border border-secondary/30">
              Home Service's #1 Rated Cleaning Service
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-background leading-tight mb-6">
              Professional Home Cleaning in{" "}
              <span className="text-secondary">VisMiLuzn</span>
            </h1>
            <p className="text-lg text-background/80 mb-8 max-w-lg leading-relaxed">
              Reliable, affordable, and trusted by 500+ happy customers. Let us handle the mess while you enjoy life.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="rounded-full px-8 text-base font-semibold shadow-lg bg-secondary text-background hover:bg-secondary/90 transition-colors duration-300"
                >
                  Book Your Cleaning
                </Button>
              </Link>

              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 text-base font-semibold border-secondary text-secondary
                            bg-background/5 hover:bg-secondary/20 hover:border-secondary/80 transition-all duration-300"
                >
                  Get Free Quote
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 text-background/80 text-sm">
              <div className="flex items-center gap-2">
                <Star size={18} className="text-yellow-400 fill-yellow-400" />
                <span className="font-medium">4.9 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-secondary" />
                <span className="font-medium">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={18} className="text-secondary" />
                <span className="font-medium">Satisfaction Guarantee</span>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-sm font-medium text-orange-600 tracking-wide uppercase">
              Limited slots available this week
            </span>
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
