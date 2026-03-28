import { motion } from "framer-motion";
import { Shield, UserCheck, Leaf, Headphones } from "lucide-react";

const items = [
  { icon: Shield, title: "Fully Insured", desc: "Complete coverage for your peace of mind." },
  { icon: UserCheck, title: "Background Checked", desc: "Every team member is thoroughly vetted." },
  { icon: Leaf, title: "Eco-Friendly Products", desc: "Safe for your family, pets, and the planet." },
  { icon: Headphones, title: "24/7 Support", desc: "Reach us anytime with questions or changes." },
];

const TrustSection = () => {
  return (
    <section className="section-padding bg-section-soft">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Trust Maaliwalas Cleaning Solutions?</h2>
          <p className="text-muted-foreground text-lg">We go above and beyond to earn your confidence.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon size={28} className="text-primary" />
              </div>
              <h3 className="font-heading font-bold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
