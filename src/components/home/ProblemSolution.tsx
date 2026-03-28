import { motion } from "framer-motion";
import { Clock, Home, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const problems = [
  { icon: Clock, text: "Busy schedule leaving no time to clean?" },
  { icon: Home, text: "Moving out and need the place spotless?" },
  { icon: Users, text: "Hosting guests and need a deep refresh?" },
];

const ProblemSolution = () => {
  return (
    <section className="section-padding bg-section-soft">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tired of Spending Your Weekends Cleaning?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We get it. Life is busy, and cleaning shouldn't eat up your free time.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {problems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-sm border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-primary" />
                </div>
                <p className="text-foreground font-medium">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-bold text-foreground">
              We handle the cleaning, <span className="text-secondary">you enjoy life</span>.
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Our professional team arrives on time, brings all supplies, and leaves your home sparkling. Flexible scheduling, transparent pricing, and 100% satisfaction guaranteed.
            </p>
            <Link to="/services">
              <Button variant="outline" className="rounded-full gap-2 mt-2">
                View Our Services <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
