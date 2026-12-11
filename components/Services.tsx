"use client";

import { services } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import { ArrowIcon } from "@/components/ui/Icons";
import { scrollToId } from "@/lib/scroll";

export default function Services() {
  return (
    <section id="services" className="section services" aria-label="Interior design services in Hyderabad">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">What we do</p>
          </Reveal>
          <SplitHeading className="display" text="Interior services for homes and businesses." />
          <Reveal delay={0.15}>
            <p className="body section-head__text">
              One room or a whole building, the same team designs it, prices it and builds it. Pick
              a single service or let us handle the full project.
            </p>
          </Reveal>
        </div>

        <ul className="services__list">
          {services.map((s, i) => (
            <li key={s.no}>
              <Reveal delay={i * 0.05}>
                <a
                  href="#contact"
                  className="service"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("#contact");
                  }}
                >
                  <span className="service__no">{s.no}</span>
                  <h3 className="service__title">{s.title}</h3>
                  <p className="service__text">{s.text}</p>
                  <span className="service__arrow" aria-hidden="true">
                    <ArrowIcon size={20} />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
