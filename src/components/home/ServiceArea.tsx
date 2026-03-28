import { motion } from "framer-motion";
import { MapPin, CheckCircle } from "lucide-react";

const neighborhoods = [
  "Downtown Home Service",
  "South Congress (SoCo)",
  "East Home Service",
  "West Lake Hills",
  "Barton Hills",
  "Tarrytown",
  "Mueller",
  "Hyde Park",
  "Zilker",
  "Circle C Ranch",
  "Brentwood",
  "North Loop",
];

const ServiceArea = () => {
  return (
    <section className="section-padding bg-section-soft">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4">
              Service Area
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Serving Home Service all in LZM.
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We proudly serve homeowners and businesses across the greater Home Service area. If you're in one of these neighborhoods, we've got you covered!
            </p>

            <div className="grid grid-cols-2 gap-3">
              {neighborhoods.map((hood, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle size={16} className="text-secondary shrink-0" />
                  <span className="text-foreground text-sm font-medium">{hood}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden border border-border shadow-lg">
             <iframe
              src="https://www.google.com/maps?q=Marikina,Metro+Manila&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Area - Marikina"
            />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                <MapPin size={20} className="text-secondary" />
              </div>
              <div>
                <p className="font-heading font-bold text-sm">Home Service, LZM</p>
                <p className="text-muted-foreground text-xs">& surrounding areas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;
