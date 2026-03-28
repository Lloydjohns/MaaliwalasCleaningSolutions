import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Basic",
    price: "₱1,499",
    duration: "2-3 hours",
    popular: false,
    features: ["Kitchen & bathroom clean", "Vacuuming & mopping", "Dusting surfaces", "Trash removal"],
  },
  {
    name: "Standard",
    price: "₱2,499",
    duration: "3-4 hours",
    popular: true,
    features: ["Everything in Basic", "Deep scrub kitchen", "Interior windows", "Baseboard cleaning", "Appliance exteriors"],
  },
  {
    name: "Premium",
    price: "₱4,499",
    duration: "5-6 hours",
    popular: false,
    features: ["Everything in Standard", "Inside oven & fridge", "Cabinet interiors", "Wall spot cleaning", "Garage sweep", "Laundry service"],
  },
];

const Pricing = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground text-lg">No hidden fees. No surprises. Just a clean home.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-xl border p-6 flex flex-col ${
                plan.popular
                  ? "border-primary bg-primary/[0.03] shadow-xl scale-[1.02]"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-heading font-bold text-lg mb-1">{plan.name}</h3>
              <div className="mb-1">
                <span className="text-3xl font-extrabold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground text-sm"> / session</span>
              </div>
              <p className="text-muted-foreground text-sm mb-6">{plan.duration}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="text-secondary shrink-0 mt-0.5" />
                    <span className="text-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <Link to="/multi-step-booking" className="w-full">
                <Button
                  className={`w-full rounded-full font-semibold ${
                    plan.popular ? "" : "bg-card text-primary border border-primary hover:bg-primary/5"
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  Book Now
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
