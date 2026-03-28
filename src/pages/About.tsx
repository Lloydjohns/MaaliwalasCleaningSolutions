import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Heart, Target, Users, Award } from "lucide-react";
import FinalCTA from "@/components/home/FinalCTA";

const values = [
  { icon: Heart, title: "Care", desc: "We treat every home like our own, with attention and respect." },
  { icon: Target, title: "Reliability", desc: "On time, every time. You can count on us." },
  { icon: Users, title: "Trust", desc: "Background-checked, insured professionals you can trust." },
  { icon: Award, title: "Excellence", desc: "We don't cut corners — we clean them." },
];

const team = [
  { name: "Maria Santos", role: "Founder & CEO", bio: "15+ years in the cleaning industry. Maria started Maaliwalas Cleaning Solutions with a vision to bring exceptional service to Austin." },
  { name: "David Chen", role: "Operations Manager", bio: "Ensures every cleaning meets our high standards. David manages scheduling and quality assurance." },
  { name: "Ashley Williams", role: "Lead Cleaning Specialist", bio: "Our most experienced cleaner with a passion for making homes sparkle." },
];

const About = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 text-center" style={{ background: "var(--hero-gradient)" }}>
          <div className="container-narrow">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">About Mc Solutions</h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Austin's most trusted home cleaning service since 2018.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding">
          <div className="container-narrow max-w-3xl text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Maaliwalas Cleaning Solutions was founded with a simple belief: everyone deserves to come home to a clean, healthy space. What started as a one-person operation has grown into Austin's most trusted cleaning service, serving over 500 happy customers.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We combine professional-grade cleaning with a personal touch. Every member of our team is background-checked, trained, and passionate about what they do. We use eco-friendly products and bring all our own supplies — you just sit back and enjoy the results.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section className="section-padding bg-section-soft">
          <div className="container-narrow max-w-3xl text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To provide exceptional, reliable cleaning services that give people back their most precious resource — time. We aim to be the standard for quality and trust in the cleaning industry.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding">
          <div className="container-narrow">
            <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <v.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading font-bold mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section-padding bg-section-soft">
          <div className="container-narrow">
            <h2 className="text-3xl font-bold text-center mb-12">Meet the Team</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {team.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-card rounded-xl border border-border p-6 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary font-heading font-bold text-xl">{t.name[0]}</span>
                  </div>
                  <h3 className="font-heading font-bold">{t.name}</h3>
                  <p className="text-secondary text-sm font-medium mb-3">{t.role}</p>
                  <p className="text-muted-foreground text-sm">{t.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="section-padding">
          <div className="container-narrow max-w-3xl text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Award size={48} className="text-secondary mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Our 100% Satisfaction Guarantee</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                If you're not completely satisfied with our cleaning, we'll come back and re-clean at no additional charge. That's our promise to you.
              </p>
            </motion.div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
      <div className="h-20 md:hidden" />
    </>
  );
};

export default About;
