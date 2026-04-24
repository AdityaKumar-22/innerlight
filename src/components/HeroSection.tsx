import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Serene lotus pond at sunrise" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-sm tracking-[0.3em] uppercase text-primary font-body mb-6"
        >
          Healing & Inner Guidance
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-light leading-tight text-foreground mb-8"
        >
          A Thoughtful Space for{" "}
          <span className="text-gradient-gold font-semibold italic">Clarity and Direction</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed max-w-xl mx-auto mb-10"
        >
          Life can feel uncertain at times. This is a calm and reflective space where your
          concerns are heard with care, so you can step back, see clearly, and move forward
          with steadiness.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <a
            href="#about"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase rounded-full shadow-golden hover:brightness-110 transition-all duration-300"
          >
            Begin Your Journey
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
