"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { aboutIncludes, images, site } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import { ArrowIcon } from "@/components/ui/Icons";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bigY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const reveal = useTransform(
    scrollYProgress,
    [0.05, 0.35],
    ["inset(14% 0% 14% 0% round 22px)", "inset(0% 0% 0% 0% round 22px)"],
  );

  return (
    <section
      id="about"
      ref={ref}
      className="section about"
      aria-labelledby="about-heading"
    >
      <div className="container about__layout">
        <div className="about__visual">
          <motion.div className="about__img" style={{ clipPath: reveal }}>
            <motion.div className="about__img-inner" style={{ y: bigY }}>
              <img
                src="https://i.ibb.co/RTRX1XdM/gitainteriors.jpg"
                alt="Open-plan living room and kitchen interior in a Hyderabad home"
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </motion.div>
          </motion.div>
          <Reveal className="about__badge" delay={0.3}>
            <strong>Design + Build</strong>
            <span>under one roof</span>
          </Reveal>
        </div>

        <div className="about__text">
          <Reveal>
            <p className="eyebrow">About Gita Interiors</p>
          </Reveal>
          <SplitHeading
            className="display display--md"
            text="We design it, build it and hand you the keys."
          />
          <h2 id="about-heading" className="sr-only">
            About Gita Interiors, interior designers in Hyderabad
          </h2>
          <Reveal delay={0.1}>
            <p className="about__lead">
              Gita Interiors is an interior design company in {site.city}. We
              work residential, commercial, retail, hospitality, workspace
              projects and we take care of both the design and the site work.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="body">
              Most clients come to us because they do not have time to manage
              five different contractors. With us, you approve the design,
              choose the materials and then get on with your life. We run the
              site and keep you updated until handover.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="about__inc-title">
              Everything included in a turnkey project
            </p>
            <ul className="about__inc">
              {aboutIncludes.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="container">
        <Reveal>
          <article
            id="founder"
            className="founder-strip"
            itemScope
            itemType="https://schema.org/Person"
          >
            <div className="founder-strip__mono" aria-hidden="true">
              NK
            </div>
            <div className="founder-strip__body">
              <p className="eyebrow">Founder</p>
              <h3 className="founder__name" itemProp="name">
                {site.founder}
              </h3>
              <p className="founder__role" itemProp="jobTitle">
                {site.founderRole}
              </p>
            </div>
            <p className="founder-strip__text" itemProp="description">
              {site.founder} started Gita Interiors to give Hyderabad clients a
              simpler way to get their interiors done: one team, honest pricing
              and work finished on time. He is involved in every project, from
              the first site visit to the final handover.
            </p>
            <Link
              href={site.founderSlug}
              className="founder-strip__link"
              itemProp="url"
            >
              About the founder <ArrowIcon size={16} />
            </Link>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
