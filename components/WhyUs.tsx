"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { images, values, whyEyebrow, whyHeading, whyIntro } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import LineIcon from "@/components/ui/LineIcon";
import { ArrowIcon } from "@/components/ui/Icons";
import { scrollToId } from "@/lib/scroll";

const ease = [0.22, 1, 0.36, 1] as const;

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.12, 1]);

  return (
    <section ref={ref} className="whyx" aria-labelledby="why-title">
      <div className="whyx__content">
        <Reveal>
          <p className="eyebrow-line">{whyEyebrow}</p>
        </Reveal>

        <h2 id="why-title" className="whyx__title">
          <span className="whyx__line">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease }}
            >
              {whyHeading.line1}
            </motion.span>
          </span>

          <span className="whyx__line whyx__line--accent">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease, delay: 0.12 }}
            >
              {whyHeading.line2}
            </motion.span>
          </span>
        </h2>

        <Reveal delay={0.15}>
          <p className="whyx__intro">{whyIntro}</p>
        </Reveal>

        <ul className="whyx__grid">
          {values.map((v, i) => (
            <motion.li
              key={v.title}
              className="whyx__item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.1 }}
            >
              <span className="whyx__icon">
                <LineIcon name={v.icon} />
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </motion.li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <a
            href="#contact"
            className="btn btn--dark btn--lg"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("#contact");
            }}
          >
            Start your project <ArrowIcon size={16} />
          </a>
        </Reveal>
      </div>

      {/* <motion.div
        className="whyx__media"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.div
          className="whyx__reveal"
          variants={{
            hidden: { clipPath: "inset(0 0 0 100%)" },
            show: {
              clipPath: "inset(0 0 0 0%)",
              transition: { duration: 1.4, ease },
            },
          }}
        >
          <motion.div
            className="whyx__media-inner"
            style={{ y: imgY, scale: imgScale }}
          >
            <img
              src="https://i.pinimg.com/736x/cf/9f/7b/cf9f7b83dacded0f00d55805f7b67125.jpg"
              alt="Bright living room interior by Gita Interiors, Hyderabad"
              sizes="(max-width: 1000px) 100vw, 45vw"
            />
          </motion.div>
          <p className="whyx__tag">Spaces that feel like you</p>
        </motion.div>
      </motion.div> */}
    </section>
  );
}
