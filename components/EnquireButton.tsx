"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { scrollToId } from "@/lib/scroll";

/** Floating "Enquire" button that appears after the hero. */
export default function EnquireButton() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const contact = document.getElementById("contact");
    const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
    setShow(y > window.innerHeight * 0.8 && !nearContact);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="enquire"
          onClick={() => scrollToId("#contact")}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          Enquire
        </motion.button>
      )}
    </AnimatePresence>
  );
}
