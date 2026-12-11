"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToId } from "@/lib/scroll";

const ease = [0.76, 0, 0.24, 1] as const;

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    // Coming from another page with a section link (e.g. /#contact): skip the intro
    if (hash && document.querySelector(hash)) {
      setDone(true);
      setTimeout(() => scrollToId(hash), 100);
      return;
    }
    window.scrollTo(0, 0);
    const t = setTimeout(() => setDone(true), 1300);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src="/logo-dark.png" alt="Gita Interiors" width={260} height={130} priority />
          </motion.div>
          <motion.span
            className="preloader__line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
