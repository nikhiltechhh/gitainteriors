"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { images, site } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import { ArrowIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import SocialLinks from "@/components/SocialLinks";

type Form = { name: string; phone: string; email: string; type: string; message: string };
const empty: Form = { name: "", phone: "", email: "", type: "Apartment", message: "" };

export default function Contact() {
  const [form, setForm] = useState<Form>(empty);
  const [sent, setSent] = useState(false);

  const update = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // No backend needed: opens WhatsApp with the enquiry pre-filled.
  // Swap this for an API route or form service (Formspree, Resend, etc.) if you prefer.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Gita Interiors,\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nProperty: ${form.type}\n\n${form.message}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
    setForm(empty);
  };

  return (
    <section id="contact" className="section contact" aria-label="Contact Gita Interiors">
      <div className="container contact__grid">
        <div className="contact__info">
          <Reveal>
            <p className="eyebrow">Start a project</p>
          </Reveal>
          <SplitHeading className="display" text="Tell us about your space." />
          <Reveal delay={0.1}>
            <p className="body">
              Send a few details and we will call you back to fix a site visit. You can also call
              or WhatsApp us directly.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="contact__list">
              <li>
                <PinIcon /> {site.region}
              </li>
              <li>
                <PhoneIcon /> <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
              </li>
              <li>
                <PhoneIcon />{" "}
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp {site.phone}
                </a>
              </li>
              <li>
                <MailIcon /> <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
            <SocialLinks className="socials--contact" />
          </Reveal>

          <Reveal delay={0.3}>
            <div className="contact__img">
              <Image src={images.contact} alt="Contemporary lounge corner with armchair and floor lamp" fill sizes="(max-width: 900px) 100vw, 40vw" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="contact__form-wrap">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="thanks"
                className="contact__thanks"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <p className="script">thank you</p>
                <p className="body">Your message is ready in WhatsApp. Press send and we will get back to you soon.</p>
                <button className="btn btn--dark" onClick={() => setSent(false)}>
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="contact__form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="field">
                  <input id="name" required value={form.name} onChange={update("name")} placeholder=" " />
                  <label htmlFor="name">Your name</label>
                </div>
                <div className="field-row">
                  <div className="field">
                    <input id="phone" type="tel" required value={form.phone} onChange={update("phone")} placeholder=" " />
                    <label htmlFor="phone">Phone</label>
                  </div>
                  <div className="field">
                    <input id="email" type="email" value={form.email} onChange={update("email")} placeholder=" " />
                    <label htmlFor="email">Email</label>
                  </div>
                </div>
                <div className="field field--select">
                  <select id="type" value={form.type} onChange={update("type")}>
                    <option>Apartment</option>
                    <option>Villa / Independent house</option>
                    <option>Office / Commercial</option>
                    <option>Shop / Showroom</option>
                    <option>Modular kitchen / Wardrobes only</option>
                    <option>Renovation</option>
                  </select>
                  <label htmlFor="type">Property type</label>
                </div>
                <div className="field">
                  <textarea id="message" rows={4} value={form.message} onChange={update("message")} placeholder=" " />
                  <label htmlFor="message">Tell us about your project</label>
                </div>
                <button type="submit" className="btn btn--dark btn--lg">
                  Send enquiry <ArrowIcon />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
