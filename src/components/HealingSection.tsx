import { motion } from "framer-motion";
import healingBg from "@/assets/healing-bg.jpg";

const approaches = [
  {
    title: "Environmental Guidance",
    description:
      "Thoughtful suggestions for home and workspace arrangement to support focus, clarity, growth, prosperity, and confidence.",
    icon: "🏡",
  },
  {
    title: "Personal Energy & Aura Awareness",
    description:
      "Simple, practical guidance to stay grounded, maintain emotional steadiness, and protect personal energetic boundaries.",
    icon: "🌿",
  },
  {
    title: "Additional Session: Kundali Reading",
    description:
      "An optional birth chart session offering insight into personality, life phases, relationships, career tendencies, and growth.",
    icon: "✨",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.2 },
  }),
};

const HealingSection = () => {
  return (
    <section id="healing" className="py-24 md:py-32 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none hidden md:block">
        <img src={healingBg} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} custom={0} className="divider-om text-lg font-display mb-4" />
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-display font-light text-foreground mb-6">
            Additional <span className="text-gradient-gold italic font-semibold">Guidance Offered</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-lg text-muted-foreground font-body max-w-xl mx-auto">
            Support is tailored to each individual and offered as practical, reflective guidance rather than rigid rules.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {approaches.map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              custom={i}
              className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 text-center border border-golden hover:shadow-golden transition-shadow duration-500"
            >
              <div className="text-4xl mb-4 animate-float" style={{ animationDelay: `${i * 0.5}s` }}>
                {item.icon}
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HealingSection;
