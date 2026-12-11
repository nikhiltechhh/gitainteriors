"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navLinks, services, site } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import SocialLinks from "@/components/SocialLinks";
import { ArrowIcon, CalendarIcon } from "@/components/ui/Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  const isHome = usePathname() === "/";
  const hrefFor = (h: string) => (h.startsWith("#") && !isHome ? `/${h}` : h);
  const onNav = (e: React.MouseEvent, h: string) => {
    if (!isHome || !h.startsWith("#")) return;
    e.preventDefault();
    scrollToId(h);
  };

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer__cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="footer__cta-eyebrow">
              Planning a new home or office?
            </p>
            <p className="footer__cta-title">
              Let&apos;s talk about your space.
            </p>
          </div>

          <div className="footer__cta-actions">
            <a
              href={hrefFor("#contact")}
              onClick={(e) => onNav(e, "#contact")}
              className="btn btn--white"
            >
              Consult Now <CalendarIcon />
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              WhatsApp us
            </a>
          </div>
        </motion.div>

        <div className="footer__top">
          <div className="footer__brand">
            <Link href="/" aria-label="Gita Interiors home">
              <Image
                src="/logo-dark.png"
                alt="Gita Interiors logo"
                width={200}
                height={100}
              />
            </Link>
            <p className="body">{site.tagline}</p>
            <SocialLinks className="socials--footer" />
          </div>

          <nav className="footer__col" aria-label="Footer">
            <p className="footer__heading">Explore</p>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={hrefFor(l.href)}
                onClick={(e) => onNav(e, l.href)}
              >
                {l.label}
              </a>
            ))}
            <Link href="/gallery">Full gallery</Link>
          </nav>

          <div className="footer__col">
            <p className="footer__heading">Services</p>
            {services.map((s) => (
              <a
                key={s.no}
                href={hrefFor("#services")}
                onClick={(e) => onNav(e, "#services")}
              >
                {s.title}
              </a>
            ))}
          </div>

          <address className="footer__col">
            <p className="footer__heading">Contact</p>
            <span>{site.region}</span>
            <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p className="footer__heading footer__heading--gap">Founder</p>
            <Link href={site.founderSlug} className="footer__founder">
              {site.founder} <ArrowIcon size={14} />
            </Link>
          </address>
        </div>

        <p className="footer__giant script" aria-hidden="true">
          Gita interiors
        </p>

        <div className="footer__bottom">
          <span>
            © {year} {site.name}, Hyderabad. All rights reserved.
          </span>
          <span>{site.specialty}</span>
          <button
            className="footer__top-btn"
            onClick={() =>
              isHome
                ? scrollToId("#top")
                : window.scrollTo({ top: 0, behavior: "smooth" })
            }
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
