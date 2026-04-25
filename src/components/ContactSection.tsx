import { motion } from "framer-motion";
import { Mail, MapPin, Globe, Instagram } from "lucide-react";
import logoTransparent from "@/assets/logo_transparent.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15 },
  }),
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-warm overflow-hidden">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          <motion.p variants={fadeUp} custom={0} className="divider-om text-lg font-display mb-4" />
          <img
            src={logoTransparent}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-[-8rem] sm:right-[-10rem] md:right-[-15rem] top-[5%] sm:top-[20%] -translate-y-1/2 w-[58vw] sm:w-[26rem] md:w-[34rem] h-auto object-contain opacity-35"
          />
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">
            <span className="text-gradient-gold italic font-semibold">Connect</span>{" "}
            <span className="text-gradient-gold italic font-semibold">With Me</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-[26px] font-display font-bold text-primary/95 mb-2 whitespace-nowrap">
            <span className="inline-block border-b-2 border-primary">Aditi Pandey</span>
          </motion.p>
          <motion.p variants={fadeUp} custom={3} className="text-sm tracking-widest uppercase text-primary font-body mb-12">
            Healing & Inner Guidance
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 mb-12"
          >
            <motion.div variants={fadeUp} custom={4} className="flex items-center justify-center gap-3 text-muted-foreground font-body">
              <Instagram size={18} className="text-primary" />
              <a
                href="https://www.intagram.com/_yourinnerlight_"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                @_yourinnerlight_
              </a>
            </motion.div>
            <motion.div variants={fadeUp} custom={5} className="flex items-center justify-center gap-3 text-muted-foreground font-body">
              <Mail size={18} className="text-primary" />
              <a href="mailto:care@yourinnerlight.in" className="hover:text-primary transition-colors">
                care@yourinnerlight.in
              </a>
            </motion.div>
            <motion.div variants={fadeUp} custom={6} className="flex items-center justify-center gap-3 text-muted-foreground font-body">
              <MapPin size={18} className="text-primary" />
              <span>Bangalore, Karnataka</span>
            </motion.div>
            <motion.div variants={fadeUp} custom={7} className="flex items-center justify-center gap-3 text-muted-foreground font-body">
              <Globe size={18} className="text-primary" />
              <span>Online & In-person (by prior appointment)</span>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} custom={8} className="bg-card rounded-2xl p-8 border border-golden text-left space-y-4">
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              If you feel drawn to this space, you're welcome to reach out with openness and honesty.
              Every interaction here is approached with care, respect, and intention.
            </p>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Please allow 24–48 hours for a response, as each session is handled mindfully.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
