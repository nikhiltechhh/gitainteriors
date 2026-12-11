"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { CalendarIcon } from "@/components/ui/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Always visible; becomes a little more solid once you scroll
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));
  const enterDelay = isHome ? 1.5 : 0.1;

  // Highlight the section currently in view
  useEffect(() => {
    if (!isHome) return;
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  // Lock scroll while the mobile menu is open
  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // On the home page "#section" links scroll smoothly; on other pages they go to "/#section".
  const hrefFor = (href: string) => (href.startsWith("#") && !isHome ? `/${href}` : href);
  const onNav = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#") || !isHome) {
      setOpen(false);
      return;
    }
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => scrollToId(href), wasOpen ? 350 : 0);
  };

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "nav--scrolled" : ""}`}
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease, delay: enterDelay }}
      >
        <div className="nav__pill">
          <Link
            href="/"
            className="nav__logo"
            aria-label="Gita Interiors home"
            onClick={(e) => {
              if (isHome) onNav(e, "#top");
            }}
          >
            <Image src="/logo-dark.png" alt="Gita Interiors logo" width={120} height={60} priority />
          </Link>

          <nav className="nav__links" aria-label="Main">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={hrefFor(l.href)}
                className={`nav__link ${isHome && active === l.href ? "is-active" : ""}`}
                onClick={(e) => onNav(e, l.href)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              href={hrefFor("#contact")}
              className="nav__cta"
              aria-label="Book a consultation"
              title="Book a consultation"
              data-tip="Book a consultation"
              onClick={(e) => onNav(e, "#contact")}
            >
              <CalendarIcon size={18} />
            </a>

            <button
              className={`nav__burger ${open ? "is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.8, ease }}
          >
            <motion.ul
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
              }}
            >
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  variants={{
                    hidden: { y: 60, opacity: 0 },
                    show: { y: 0, opacity: 1, transition: { duration: 0.7, ease } },
                  }}
                >
                  <a href={hrefFor(l.href)} onClick={(e) => onNav(e, l.href)}>
                    <span className="mobile-menu__no">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <motion.p
              className="mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.7 } }}
              exit={{ opacity: 0 }}
            >
              Commercial &amp; Residential Interiors · Hyderabad
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
