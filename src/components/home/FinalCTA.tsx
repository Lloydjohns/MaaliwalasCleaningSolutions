import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      <div className="container-narrow relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary-foreground mb-6">
            Ready for a Cleaner Home?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8">
            Book your professional cleaning today and enjoy a spotless home tomorrow. 100% satisfaction guaranteed.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="rounded-full px-10 text-base font-semibold bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg gap-2"
            >
              Schedule Your Cleaning Today <ArrowRight size={18} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
