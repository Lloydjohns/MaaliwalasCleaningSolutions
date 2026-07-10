import { motion } from "framer-motion";
import { useState } from "react";

const comparisons = [
  {
    title: "Kitchen Deep Clean",
    description: "Grease buildup, stained counters, and dirty appliances transformed into a spotless cooking space.",
    beforeImg: "https://i.pinimg.com/736x/47/91/86/479186dbabee3fff55f1d055f7a0acac.jpg", // Representative messy kitchen
    afterImg: "https://github.com/Lloydjohns/MaaliwalasCleaningSolutions/blob/main/src/assets/kitchen-clean.png?raw=true",  // Representative clean kitchen
  },
  {
    title: "Bathroom Refresh",
    description: "Soap scum, mildew, and grime removed for a sparkling, sanitized bathroom.",
    beforeImg: "https://github.com/Lloydjohns/MaaliwalasCleaningSolutions/blob/main/src/assets/bathroom-dirt.png?raw=true",
    afterImg: "https://i.pinimg.com/736x/88/07/b1/8807b1ab377c1cdf5765e0d70d784baf.jpg",
  },
  {
    title: "Living Room Revival",
    description: "Dust, pet hair, and clutter cleared for a fresh, inviting living space.",
    beforeImg: "https://github.com/Lloydjohns/MaaliwalasCleaningSolutions/blob/main/src/assets/living-room-dirt.png?raw=true",
    afterImg: "https://i.pinimg.com/1200x/d4/4a/8f/d44a8fff0bc6404f74afa160760c71c7.jpg",
  },
];

const BeforeAfter = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Real Results
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            See the Difference We Make
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our professional cleaning delivers visible, dramatic results every time.
          </p>
        </motion.div>

        {/* Tab selector */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {comparisons.map((item, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeIndex === i
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {/* Before Image */}
          <div className="rounded-2xl border border-border overflow-hidden relative group">
            <div className="aspect-[4/3] w-full bg-muted">
                <img 
                    src={comparisons[activeIndex].beforeImg} 
                    alt="Before cleaning" 
                    className="w-full h-full object-cover grayscale-[30%]"
                />
            </div>
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-destructive/90 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              Before
            </span>
          </div>

          {/* After Image */}
          <div className="rounded-2xl border border-border overflow-hidden relative group">
            <div className="aspect-[4/3] w-full bg-muted">
                <img 
                    src={comparisons[activeIndex].afterImg} 
                    alt="After cleaning" 
                    className="w-full h-full object-cover"
                />
            </div>
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-secondary/90 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              After
            </span>
            <div className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full shadow-lg">
                <span className="text-xl">✨</span>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-muted-foreground max-w-xl mx-auto"
        >
          <strong className="text-foreground">{comparisons[activeIndex].title}:</strong>{" "}
          {comparisons[activeIndex].description}
        </motion.p>
      </div>
    </section>
  );
};

export default BeforeAfter;
