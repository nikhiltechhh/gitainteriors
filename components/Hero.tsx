"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { images, site } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { CalendarIcon, PinIcon } from "@/components/ui/Icons";

const ease = [0.22, 1, 0.36, 1] as const;
const INTRO = 1.4; // waits for the preloader to lift

const headline = [
  "Commercial & Residential",
  "Interior Designers in",
  "Hyderabad.",
];

const facts = [
  { k: "Turnkey projects", v: "From empty site to handover" },
  {
    k: "Residential & Commercial",
    v: "Flats, villas, offices, showrooms, Hospitality",
  },
  // { k: "3D before we build", v: "See the design first" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="hero"
      aria-label="Gita Interiors, interior designers in Hyderabad"
    >
      <motion.div className="hero__media" style={{ y: imgY, scale: imgScale }}>
        <motion.div
          className="hero__media-inner"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease, delay: INTRO - 0.5 }}
        >
          <Image
            src={images.hero}
            alt="Luxury living room interior design in Hyderabad by Gita Interiors"
            fill
            priority
            sizes="100vw"
          />
        </motion.div>
      </motion.div>
      <div className="hero__shade" />

      <motion.div
        className="hero__content container"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* <motion.p
          className="hero__badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: INTRO + 0.2 }}
        >
          <PinIcon size={14} /> Turnkey interiors · {site.city}
        </motion.p> */}

        <h1 className="hero__title">
          {headline.map((line, i) => (
            <span key={i} className="hero__line">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1.1,
                  ease,
                  delay: INTRO + 0.3 + i * 0.12,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero__lead"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: INTRO + 0.75 }}
        >
          We design and build homes, offices, showrooms and hospitality spaces
          across Hyderabad. One team handles everything, from the first drawing
          to the day you move in.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: INTRO + 0.9 }}
        >
          <a
            href="#contact"
            className="btn btn--white"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("#contact");
            }}
          >
            Book consultation <CalendarIcon />
          </a>
          <a
            href="#gallery"
            className="btn btn--ghost"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("#gallery");
            }}
          >
            View our work
          </a>
          <a href={`tel:${site.phoneRaw}`} className="hero__phone">
            or call {site.phone}
          </a>
        </motion.div>
      </motion.div>

      <motion.ul
        className="hero__facts container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: INTRO + 1.1 }}
      >
        {facts.map((f) => (
          <li key={f.k}>
            <strong>{f.k}</strong>
            <span>{f.v}</span>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
