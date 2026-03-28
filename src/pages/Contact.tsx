import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import BookingForm from "@/components/forms/BookingForm";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+63 917 123 4567", href: "tel:+15551234567" },
  { icon: Mail, label: "Email", value: "mcsolutions@gmail.com", href: "mailto:hello@Maaliwalas Cleaning Solutions.com" },
  { icon: MapPin, label: "Location", value: "Marikina", href: undefined },
  { icon: Clock, label: "Hours", value: "Mon–Sat: 7am – 7pm", href: undefined },
];

const Contact = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 text-center" style={{ background: "var(--hero-gradient)" }}>
          <div className="container-narrow">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">Get in Touch</h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Ready for a cleaner home? Fill out the form or reach out directly.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow">
            <div className="grid lg:grid-cols-5 gap-10">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-3"
              >
                <h2 className="text-2xl font-bold mb-6">Book Your Cleaning</h2>
                <div className="bg-card rounded-xl border border-border p-6 md:p-8">
                  <BookingForm />
                </div>
              </motion.div>

              {/* Contact info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2 space-y-6"
              >
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-4">
                  {contactInfo.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-section-soft rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="font-medium text-foreground hover:text-primary transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="font-medium text-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div className="rounded-xl overflow-hidden border border-border h-64">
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
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <div className="h-20 md:hidden" />
    </>
  );
};

export default Contact;
