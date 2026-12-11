"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { images, pricingPopup as P, site } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { ArrowIcon } from "@/components/ui/Icons";

const KEY = "gi-pricing-popup-seen";
const ease = [0.22, 1, 0.36, 1] as const;

/** "Transparent pricing" popup: appears 10s after opening, once per visit, closable with ✕ / Esc / backdrop. */
export default function PricingPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => {
      // Don't interrupt someone who is already filling in the contact form
      const active = document.activeElement;
      if (active && active.closest && active.closest("#contact")) return;
      setOpen(true);
    }, P.delayMs);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    const prev = document.activeElement as HTMLElement | null;
    setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      prev?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="promo"
          role="dialog"
          aria-modal="true"
          aria-labelledby="promo-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={close}
        >
          <motion.div
            className="promo__card"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.6, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} className="promo__close" onClick={close} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="promo__media">
              <Image src={images.popup} alt="Modular kitchen interior by Gita Interiors" fill sizes="(max-width: 760px) 100vw, 50vw" />
            </div>

            <div className="promo__body">
              <p className="eyebrow-line">{P.eyebrow}</p>
              <h2 id="promo-title" className="promo__title">
                {P.line1}
                <span>{P.line2}</span>
              </h2>
              <p className="promo__text">{P.text}</p>
              <div className="promo__actions">
                <a
                  href="#contact"
                  className="btn btn--dark btn--lg"
                  onClick={(e) => {
                    e.preventDefault();
                    close();
                    setTimeout(() => scrollToId("#contact"), 300);
                  }}
                >
                  {P.cta} <ArrowIcon size={16} />
                </a>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="promo__wa" onClick={close}>
                  or WhatsApp {site.phone}
                </a>
              </div>
              <div className="promo__badge" aria-hidden="true">
                <span>{P.badge[0]}</span>
                <span>{P.badge[1]}</span>
                <i />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
