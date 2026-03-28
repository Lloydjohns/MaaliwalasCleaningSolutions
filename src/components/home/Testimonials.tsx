import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Homeowner",
    text: "Maaliwalas Cleaning Solutions transformed my home! They were thorough, professional, and left everything sparkling. I've been using them weekly for 6 months now.",
    rating: 5,
  },
  {
    name: "James R.",
    role: "Business Owner",
    text: "Our office has never looked better. The team is reliable and always on time. Highly recommend for any commercial space.",
    rating: 5,
  },
  {
    name: "Emily T.",
    role: "New Homeowner",
    text: "Used their move-in cleaning service and wow! They made our new house feel truly ours. Incredible attention to detail.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-trust-bg">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg">Real reviews from real, happy customers.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl border border-border p-6 relative"
            >
              <Quote size={32} className="text-primary/10 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-foreground text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div>
                <p className="font-heading font-bold text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
