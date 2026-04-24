import { motion } from "framer-motion";
import { Mail, MapPin, Globe, Instagram } from "lucide-react";
import logoTransparent from "@/assets/logo_transparent.png";

const WhatsAppLogo = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.5 2 2 6.49 2 12.03c0 1.77.46 3.5 1.34 5.03L2 22l5.08-1.33a10 10 0 0 0 4.95 1.27h.01c5.54 0 10.03-4.5 10.03-10.03A10 10 0 0 0 12.04 2Zm0 18.2a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.01.79.8-2.94-.2-.31a8.24 8.24 0 0 1-1.28-4.38c0-4.57 3.71-8.29 8.28-8.29 2.21 0 4.29.86 5.86 2.43a8.24 8.24 0 0 1 2.42 5.86c0 4.58-3.72 8.3-8.3 8.3Zm4.55-6.22c-.25-.12-1.47-.73-1.7-.81-.22-.08-.38-.12-.55.12-.16.25-.63.8-.77.97-.14.17-.29.19-.54.06-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.37-1.7-.14-.25-.01-.39.11-.52.11-.11.25-.29.37-.44.12-.14.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.37 1 2.54c.12.16 1.73 2.64 4.18 3.7.58.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.47-.29Z" />
  </svg>
);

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
              <WhatsAppLogo className="h-[18px] w-[18px] text-primary" />
              <a
                href="https://wa.me/917411663031"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                WhatsApp: +91 7411663031
              </a>
            </motion.div>
            <motion.div variants={fadeUp} custom={6} className="flex items-center justify-center gap-3 text-muted-foreground font-body">
              <Mail size={18} className="text-primary" />
              <a href="mailto:care@yourinnerlight.in" className="hover:text-primary transition-colors">
                care@yourinnerlight.in
              </a>
            </motion.div>
            <motion.div variants={fadeUp} custom={7} className="flex items-center justify-center gap-3 text-muted-foreground font-body">
              <MapPin size={18} className="text-primary" />
              <span>Bangalore, Karnataka</span>
            </motion.div>
            <motion.div variants={fadeUp} custom={8} className="flex items-center justify-center gap-3 text-muted-foreground font-body">
              <Globe size={18} className="text-primary" />
              <span>Online & In-person (by prior appointment)</span>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} custom={9} className="bg-card rounded-2xl p-8 border border-golden text-left space-y-4">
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
