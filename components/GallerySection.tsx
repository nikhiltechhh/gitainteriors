"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { gallery } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import { ArrowIcon } from "@/components/ui/Icons";

const preview = gallery.slice(0, 7);

export default function GallerySection() {
  return (
    <section id="gallery" className="section gallery-sec" aria-label="Interior design gallery">
      <div className="container">
        <div className="gallery-sec__head">
          <div>
            <Reveal>
              <p className="eyebrow">Gallery</p>
            </Reveal>
            <SplitHeading className="display display--md" text="A look at the spaces we create." />
          </div>
          <Reveal delay={0.1}>
            <Link href="/gallery" className="btn btn--dark">
              View full gallery <ArrowIcon size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="mosaic">
          {preview.map((item, i) => (
            <motion.div
              key={item.src}
              className={`mosaic__item mosaic__item--${i + 1}`}
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.08 }}
            >
              <Link href={`/gallery?photo=${i}`} aria-label={`Open ${item.title} in gallery`}>
                <Image src={item.thumb} alt={`${item.alt}, interior design by Gita Interiors Hyderabad`} fill sizes="(max-width: 700px) 50vw, 33vw" />
                <span className="mosaic__cap">
                  <strong>{item.title}</strong>
                  <em>{item.category}</em>
                </span>
              </Link>
            </motion.div>
          ))}
          <Link href="/gallery" className="mosaic__item mosaic__more">
            <span className="mosaic__more-count">{gallery.length}+</span>
            <span>photos</span>
            <span className="mosaic__more-cta">
              View all <ArrowIcon size={16} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
