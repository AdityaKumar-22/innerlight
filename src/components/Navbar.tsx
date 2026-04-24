import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoTransparent from "@/assets/logo_transparent.png";
import { Button } from "./ui/button";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "Purpose", id: "about" },
  { label: "Methodology", id: "methodology" },
  { label: "Session", id: "approach" },
  { label: "Guidance", id: "healing" },
  { label: "Trust", id: "inner-light" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const getSectionHref = (sectionId: string) => {
    const hashPath = `#${sectionId}`;
    return location.pathname === "/" ? hashPath : `/${hashPath}`;
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <a href={getSectionHref("home")} className="font-display text-2xl font-semibold text-primary tracking-wide">
          <span className="inline-flex items-center gap-3">
            <img src={logoTransparent} alt="Your Inner Light logo" className="h-8 w-8 object-contain" />
            <span>Your Inner Light</span>
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={getSectionHref(link.id)}
                className="text-sm font-body tracking-wide text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <Link to="/booking">
              <Button className="bg-primary hover:bg-primary/90 text-foreground font-semibold">
                Book Session
              </Button>
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-background/95 backdrop-blur-md border-b border-border"
        >
          <ul className="flex flex-col items-center gap-4 py-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={getSectionHref(link.id)}
                  onClick={() => setOpen(false)}
                  className="text-lg font-display text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/booking" onClick={() => setOpen(false)}>
                <Button className="bg-primary hover:bg-primary/90 text-foreground font-semibold">
                  Book Session
                </Button>
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
