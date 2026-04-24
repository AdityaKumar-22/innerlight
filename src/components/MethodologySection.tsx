import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15 },
  }),
};

const MethodologySection = () => {
  return (
    <section id="methodology" className="py-24 md:py-32 bg-gradient-warm">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <motion.p variants={fadeUp} custom={0} className="divider-om text-lg font-display mb-4" />
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-3xl md:text-5xl font-display font-light text-foreground mb-6"
          >
            Our <span className="text-gradient-gold italic font-semibold">Methodology</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-card rounded-2xl p-8 md:p-12 shadow-golden border border-golden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <motion.div
              variants={fadeUp}
              custom={0}
              className="flex h-full flex-col text-left rounded-xl border border-golden/50 bg-background/30 p-6"
            >
              <h3 className="text-2xl font-display text-gradient-gold">Psychotherapy</h3>
              <p className="mt-4 text-lg text-muted-foreground font-body leading-relaxed flex-1">
                For instance, if a client comes to us with any concerns, emotional challenges, or past trauma and
                feels the need to talk, we begin with personalized therapy sessions in a safe and supportive
                environment. These sessions are designed to help the client gain clarity, process their emotions,
                and move forward with greater confidence and ease.
              </p>
              <p className="mt-6 text-xl font-semibold text-gradient-gold">Price: ₹2,499</p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={1}
              className="flex h-full flex-col text-left rounded-xl border border-golden/50 bg-background/30 p-6"
            >
              <h3 className="text-2xl font-display text-gradient-gold">Vaastu and Astrology</h3>
              <p className="mt-4 text-lg text-muted-foreground font-body leading-relaxed flex-1">
                If the client seeks deeper insight or requests additional guidance, we may also incorporate
                supportive practices such as kundali analysis, Vastu recommendations, or aura cleansing. This
                allows us to offer a more holistic approach, supporting overall healing, balance, and well-being.
              </p>
              <p className="mt-6 text-xl font-semibold text-gradient-gold">Price: ₹3,999</p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={2}
              className="md:col-span-2 flex justify-center"
            >
              <div className="flex h-full w-full max-w-2xl flex-col text-left rounded-xl border border-golden/50 bg-background/30 p-6">
                <h3 className="text-2xl font-display text-gradient-gold">Combo</h3>
                <p className="mt-4 text-lg text-muted-foreground font-body leading-relaxed">
                  For instance, if a client comes to us with any concerns, emotional challenges, or past trauma and
                  feels the need to talk, we begin with personalized therapy sessions in a safe and supportive
                  environment. These sessions are designed to help the client gain clarity, process their emotions,
                  and move forward with greater confidence and ease.
                </p>
                <p className="mt-4 text-lg text-muted-foreground font-body leading-relaxed flex-1">
                  If the client seeks deeper insight or requests additional guidance, we may also incorporate
                  supportive practices such as kundali analysis, Vastu recommendations, or aura cleansing. This
                  allows us to offer a more holistic approach, supporting overall healing, balance, and well-being.
                </p>
                <p className="mt-6 text-xl font-semibold text-gradient-gold">Price: ₹5,599</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MethodologySection;
