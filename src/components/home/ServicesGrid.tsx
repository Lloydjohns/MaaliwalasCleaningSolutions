import { motion } from "framer-motion";
import { Sparkles, Home, Truck, Building2, Paintbrush, Baby } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const services = [
  { icon: Sparkles, title: "Regular Cleaning", price: "₱1,299", desc: "Recurring weekly or bi-weekly maintenance cleaning to keep your home fresh." },
  { icon: Home, title: "Deep Cleaning", price: "₱1,499", desc: "Full detailed home sanitation service, top to bottom." },
  { icon: Truck, title: "Move In/Out", price: "₱1,999", desc: "Complete cleaning for when you're moving into or out of a home." },
  { icon: Building2, title: "Office Cleaning", price: "₱3,799", desc: "Professional workspace cleaning to boost productivity." },
  { icon: Paintbrush, title: "Post-Renovation", price: " ₱5,499", desc: "Remove dust, debris and residue after any construction project." },
  { icon: Baby, title: "Eco-Friendly Clean", price: "₱7,299", desc: "Green products safe for children, pets, and the environment." },
];

const ServicesGrid = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Cleaning Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From regular upkeep to specialized deep cleans, we have a solution for every need.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl border border-border p-6 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-1">{service.title}</h3>
              <p className="text-secondary font-bold text-sm mb-3">From {service.price}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.desc}</p>
              <Link to="/services">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary font-semibold px-0">
                  Learn More →
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
