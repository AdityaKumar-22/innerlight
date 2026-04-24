import { motion } from "framer-motion";
import logoTransparent from "@/assets/logo_transparent.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15 },
  }),
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-warm overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative text-center mb-16"
        >
          <motion.p variants={fadeUp} custom={0} className="divider-om text-lg font-display mb-4" />
          <img
            src={logoTransparent}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-[-7rem] sm:right-[-5rem] md:right-[-15rem] top-[34%] -translate-y-1/2 w-[48vw] sm:w-[22rem] md:w-[28rem] h-auto object-contain opacity-35"
          />
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-display font-light text-foreground mb-6">
            Understanding the <span className="text-gradient-gold italic font-semibold">Purpose of This Work</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-lg font-body text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Life often presents moments when the path forward feels uncertain. What many people need in
            those moments is not immediate advice, but a thoughtful space where their situation can be
            understood with patience and care.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="bg-card rounded-2xl p-8 md:p-12 shadow-golden border border-golden"
        >
          <motion.h3 variants={fadeUp} custom={0} className="text-2xl md:text-3xl font-display text-foreground mb-6">
            What Makes This Approach <span className="text-primary italic">Different?</span>
          </motion.h3>
          <motion.p variants={fadeUp} custom={1} className="text-muted-foreground font-body leading-relaxed mb-4">
            This work is centered on helping individuals gain clarity across personal decisions,
            relationships, professional choices, and broader life directions.
          </motion.p>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground font-body leading-relaxed mb-6">
            Rather than relying on rigid formulas or predetermined answers, each session is shaped by the
            client's unique experiences and concerns. Through attentive dialogue and reflection, deeper
            patterns often become visible.
          </motion.p>
          <motion.p variants={fadeUp} custom={3} className="text-primary font-display text-xl italic">
            This clarity helps individuals move forward with greater awareness, steadiness, and confidence.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
