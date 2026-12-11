"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { images, processSteps } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";

export default function Turnkey() {
  const stepsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start 70%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bannerProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const bannerY = useTransform(bannerProgress, [0, 1], ["-15%", "15%"]);
  const bannerWidth = useTransform(bannerProgress, [0, 0.45], ["82%", "100%"]);
  const bannerRadius = useTransform(bannerProgress, [0, 0.45], [32, 0]);

  return (
    <section
      id="turnkey"
      className="section turnkey"
      aria-label="Turnkey interior solutions process"
    >
      <div className="container turnkey__grid">
        <div className="turnkey__sticky">
          <Reveal>
            <p className="eyebrow eyebrow--light">How we work</p>
          </Reveal>
          <SplitHeading
            className="display display--light"
            text="Six clear steps, from site visit to handover."
          />
          <Reveal delay={0.15}>
            <p className="body body--light">
              You make the important choices: the layout, the look and the
              materials. We take care of the drawings, the workers, the
              deliveries and the daily site work.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="script turnkey__script">one team, start to finish</p>
          </Reveal>
        </div>

        <ol className="steps" ref={stepsRef}>
          <span className="steps__track" aria-hidden="true">
            <motion.span
              className="steps__fill"
              style={{ scaleY: lineScale }}
            />
          </span>
          {processSteps.map((p, i) => (
            <li key={p.no} className="step">
              <Reveal delay={0.05 * i}>
                <span className="step__dot" />
                <span className="step__no">{p.no}</span>
                <h3 className="step__title">{p.title}</h3>
                <p className="step__text">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div ref={bannerRef} className="turnkey__banner-wrap">
        {/* <motion.div className="turnkey__banner" style={{ width: bannerWidth, borderRadius: bannerRadius }}>
          <motion.div className="turnkey__banner-inner" style={{ y: bannerY }}>
            <Image src={images.turnkey} alt="Completed turnkey interior project with arched windows and fireplace" fill sizes="100vw" />
          </motion.div>
          <div className="turnkey__banner-caption">
            <span className="serif-italic">Design · Build · Style · Handover</span>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}
