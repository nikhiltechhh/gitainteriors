"use client";

import { motion } from "framer-motion";
import { commitments } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import LineIcon from "@/components/ui/LineIcon";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Commitment() {
  return (
    <section className="section commit" aria-labelledby="commit-title">
      <div className="container">
        <div className="commit__head">
          <Reveal>
            <p className="eyebrow-line eyebrow-line--center">Our commitment</p>
          </Reveal>
          <h2 id="commit-title" className="commit__title">
            <Reveal>
              <span className="commit__l1">Promises that build</span>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="commit__l2">better spaces</span>
            </Reveal>
          </h2>
          <Reveal delay={0.2}>
            <p className="commit__sub">Clear pricing, honest materials and work that finishes when we say it will.</p>
          </Reveal>
        </div>

        <div className="commit__grid">
          {commitments.map((c, i) => (
            <motion.article
              key={c.title}
              className="commit__card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease, delay: i * 0.12 }}
            >
              <span className="commit__icon">
                <LineIcon name={c.icon} size={22} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
