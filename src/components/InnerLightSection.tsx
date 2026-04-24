import { motion } from "framer-motion";
import innerLight from "@/assets/inner-light.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15 },
  }),
};

const InnerLightSection = () => {
  return (
    <section id="inner-light" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={innerLight} alt="Golden spiritual light" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-3xl text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-2xl md:text-4xl font-display font-light text-foreground leading-snug mb-8"
          >
            Why Clients Can <span className="text-gradient-gold italic font-semibold">Trust This Work</span>
          </motion.h2>

          <motion.p variants={fadeUp} custom={1} className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
            Trust is built through genuine attention, patience, and respect for each individual's circumstances.
            Every session is conducted with a calm and non-judgmental approach, and each conversation is treated
            with care and confidentiality.
          </motion.p>

          <motion.p variants={fadeUp} custom={2} className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
            The intention is not to impose answers, but to help you uncover your own clarity so you can move
            forward with steadiness and confidence.
          </motion.p>

          <motion.h3
            variants={fadeUp}
            custom={3}
            className="text-2xl md:text-3xl font-display font-light text-foreground leading-snug mb-6"
          >
            A Final <span className="text-gradient-gold italic font-semibold">Reflection</span>
          </motion.h3>

          <motion.p variants={fadeUp} custom={4} className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
            Clarity rarely arrives through urgency. It often emerges when we pause and examine our experiences
            with calm attention.
          </motion.p>

          <motion.p variants={fadeUp} custom={5} className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
            When we step back and look at life with greater awareness, the path forward becomes easier to recognize.
            Sometimes, a thoughtful conversation is all it takes for the next step to reveal itself.
          </motion.p>

          <motion.p
            variants={fadeUp}
            custom={6}
            className="text-primary font-display text-xl italic"
          >
            A space for clarity, balance, and direction.
          </motion.p>

        </motion.div>
      </div>
    </section>
  );
};

export default InnerLightSection;
