import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Sparkles, Home, Truck, Building2, Paintbrush, Baby, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BookingForm from "@/components/forms/BookingForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const serviceDetails = [
  {
    icon: Sparkles,
    title: "Regular Cleaning",
    desc: "Keep your home consistently clean with our recurring cleaning service.",
    price: "From ₱1,299",
    includes: ["Kitchen & bathroom cleaning", "Vacuuming & mopping all floors", "Dusting all surfaces", "Trash removal", "Bed making"],
    idealFor: "Busy families and professionals who want a consistently clean home without the hassle.",
  },
  {
    icon: Home,
    title: "Deep Cleaning",
    desc: "A thorough, top-to-bottom cleaning for a truly spotless home.",
    price: "From ₱1,499",
    includes: ["Everything in Regular Cleaning", "Kitchen deep scrub", "Bathroom sanitation", "Baseboard cleaning", "Interior windows", "Appliance exteriors"],
    idealFor: "Seasonal cleaning, before hosting guests, or when your home needs extra attention.",
  },
  {
    icon: Truck,
    title: "Move In/Out Cleaning",
    desc: "Ensure your old or new home is move-in ready.",
    price: "From ₱1,999",
    includes: ["Complete deep clean", "Inside all cabinets & closets", "Inside oven & refrigerator", "All fixtures polished", "Garage sweep"],
    idealFor: "Anyone moving into a new home or leaving a rental and wanting their deposit back.",
  },
  {
    icon: Building2,
    title: "Office Cleaning",
    desc: "Professional workspace cleaning to keep your team productive.",
    price: "From ₱3,799",
    includes: ["Desk & workspace sanitization", "Kitchen/break room cleaning", "Restroom deep clean", "Floor care", "Trash & recycling removal"],
    idealFor: "Small to medium businesses wanting a clean, professional environment.",
  },
  {
    icon: Paintbrush,
    title: "Post-Renovation Cleaning",
    desc: "Remove construction dust, debris, and residue.",
    price: "From ₱5,499",
    includes: ["Dust removal from all surfaces", "Debris cleanup", "Window cleaning", "Floor scrubbing", "Paint spot removal", "Fixture polishing"],
    idealFor: "After any renovation, remodel, or construction project.",
  },
  {
    icon: Baby,
    title: "Eco-Friendly Cleaning",
    desc: "Green products safe for children, pets, and the environment.",
    price: "From ₱7,299",
    includes: ["Non-toxic product cleaning", "Allergen reduction", "All standard cleaning tasks", "HEPA filter vacuuming"],
    idealFor: "Families with young children, pets, or anyone with allergies or sensitivities.",
  },
];

const faqs = [
  { q: "How long does a cleaning session take?", a: "It depends on the service and home size. Regular cleanings typically take 2-3 hours, while deep cleanings can take 4-6 hours." },
  { q: "Do I need to be home during the cleaning?", a: "No! Many of our clients provide a key or access code. We're fully insured and background-checked." },
  { q: "Are cleaning supplies included?", a: "Yes, we bring all supplies and equipment. If you prefer specific products, just let us know." },
  { q: "Can I customize my cleaning plan?", a: "Absolutely. We tailor every service to your specific needs and preferences." },
  { q: "What's your cancellation policy?", a: "We ask for at least 24 hours notice for cancellations or reschedules at no charge." },
];

const Services = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero banner */}
        <section className="pt-32 pb-16 text-center" style={{ background: "var(--hero-gradient)" }}>
          <div className="container-narrow">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">
              Our Cleaning Services
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Professional cleaning solutions tailored to your needs in Austin, TX.
            </p>
          </div>
        </section>

        {/* Service details */}
        <section className="section-padding">
          <div className="container-narrow space-y-16">
            {serviceDetails.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-10 items-start ${i % 2 === 1 ? "md:direction-rtl" : ""}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <service.icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{service.title}</h2>
                      <span className="text-secondary font-bold text-sm">{service.price}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{service.desc}</p>
                  <p className="text-sm text-muted-foreground italic mb-4">
                    <strong className="text-foreground not-italic">Ideal for:</strong> {service.idealFor}
                  </p>
                  <Link to="/contact">
                    <Button className="rounded-full">Book This Service</Button>
                  </Link>
                </div>
                <div className="bg-section-soft rounded-xl p-6 border border-border">
                  <h3 className="font-heading font-bold mb-4">What's Included</h3>
                  <ul className="space-y-3">
                    {service.includes.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <Check size={16} className="text-secondary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-section-soft">
          <div className="container-narrow max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border px-5">
                  <AccordionTrigger className="text-left font-medium">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Booking form */}
        <section className="section-padding">
          <div className="container-narrow max-w-2xl">
            <h2 className="text-3xl font-bold text-center mb-10">Book a Cleaning</h2>
            <div className="bg-card rounded-xl border border-border p-6 md:p-8">
              <BookingForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <div className="h-20 md:hidden" />
    </>
  );
};

export default Services;
