import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15 },
  }),
};

const ApproachSection = () => {
  return (
    <section id="approach" className="py-24 md:py-32 bg-gradient-warm">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <motion.p variants={fadeUp} custom={0} className="divider-om text-lg font-display mb-4" />
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-display font-light text-foreground mb-10">
            How the <span className="text-gradient-gold italic font-semibold">Sessions Work</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          <motion.p variants={fadeUp} custom={0} className="text-lg text-muted-foreground font-body leading-relaxed">
            Each consultation begins by understanding your situation in depth. Instead of quick conclusions,
            the process focuses on carefully exploring the circumstances, influences, and concerns shaping
            the present moment.
          </motion.p>
          <motion.p variants={fadeUp} custom={1} className="text-lg text-muted-foreground font-body leading-relaxed">
            During the session, you are encouraged to openly share your experiences, questions, and
            challenges. Together, we examine the situation with patience and clarity, identifying patterns
            that may not be immediately visible.
          </motion.p>
          <motion.p variants={fadeUp} custom={2} className="text-lg text-muted-foreground font-body leading-relaxed">
            Through this reflective process, many clients find their thoughts becoming more organized and
            less overwhelming. With greater clarity, decisions can be approached with a calmer mindset,
            improved confidence, and a clearer sense of direction.
          </motion.p>
          <motion.p
            variants={fadeUp}
            custom={3}
            className="text-2xl font-display italic text-primary text-center pt-6"
          >
            Thoughtful reflection creates space for confident action.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default ApproachSection;
