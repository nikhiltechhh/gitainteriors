"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { gallery, galleryCategories } from "@/lib/data";

type Cat = (typeof galleryCategories)[number];

export default function GalleryGrid() {
  const params = useSearchParams();
  const [cat, setCat] = useState<Cat>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => (cat === "All" ? gallery : gallery.filter((g) => g.category === cat)), [cat]);

  // /gallery?photo=3 opens that photo straight away (used by the home page tiles)
  useEffect(() => {
    const p = params.get("photo");
    if (p !== null && !Number.isNaN(+p) && gallery[+p]) setOpen(+p);
  }, [params]);

  const current = open === null ? null : items[open] ?? gallery[open];
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open, step]);

  return (
    <>
      <div className="gfilter" role="tablist" aria-label="Filter gallery by room">
        {galleryCategories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            className={cat === c ? "is-active" : ""}
            onClick={() => {
              setCat(c);
              setOpen(null);
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="ggrid">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.button
              layout
              key={item.src}
              className={`ggrid__item ${item.tall ? "is-tall" : ""}`}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`View ${item.title}`}
            >
              <Image src={item.thumb} alt={`${item.alt}, interior design in Hyderabad by Gita Interiors`} fill sizes="(max-width: 700px) 50vw, 33vw" />
              <span className="ggrid__cap">
                <strong>{item.title}</strong>
                <em>{item.category}</em>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={current.src}
              className="lightbox__img"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={current.src} alt={current.alt} fill sizes="90vw" style={{ objectFit: "contain" }} />
            </motion.div>
            <p className="lightbox__cap">
              {current.title} · {current.category} <span>{(open % items.length) + 1} / {items.length}</span>
            </p>
            <button className="lightbox__btn lightbox__close" onClick={() => setOpen(null)} aria-label="Close">
              ✕
            </button>
            <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">
              ←
            </button>
            <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
