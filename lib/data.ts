// ---------------------------------------------------------------------------
// Gita Interiors — all site content lives here so it is easy to edit.
// ---------------------------------------------------------------------------

export const site = {
  name: "Gita Interiors",
  url: "https://gitainteriors.in",
  founder: "Nikhil Kumar Akkenepally",
  founderSlug: "/nikhil-kumar-akkenepally",
  founderRole: "Founder, Gita Interiors",
  city: "Hyderabad",
  region: "Hyderabad, Telangana, India",
  specialty: "Commercial and Residential Interiors",
  tagline:
    "Interior design and turnkey execution for homes, offices and shops in Hyderabad.",
  description:
    "Gita Interiors is an interior design company in Hyderabad, founded by Nikhil Kumar Akkenepally. We design and build commercial and residential interiors on a turnkey basis: homes, villas, offices, shops, modular kitchens and wardrobes.",
  phone: "+91 99636 51515",
  phoneRaw: "+919963651515",
  whatsapp: "919963651515",
  email: "gitainteriordesign@gmail.com",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/gitainteriors/" },
  { label: "LinkedIn", href: "https://in.linkedin.com/company/gitainteriors" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Gita-Interiors/61587277656774/",
  },
  { label: "YouTube", href: "https://www.youtube.com/@Gitainteriorss" },
] as const;

/** Section links. `href` starting with "#" scrolls on the home page. */
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#turnkey" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

// Free Unsplash photos used until you add your own project photos.
// To use your own: put files in /public/images and use "/images/your-file.jpg".
const u = (id: string, w = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  why: u("photo-1616486338812-3dadae4b4ace", 1600),
  popup: u("photo-1556912173-3bb406ef7e77", 1200),
  hero: u("photo-1618221195710-dd6b41faaea6", 2400),
  about: u("photo-1600607687939-ce8a6c25118c", 1400),
  turnkey: u("photo-1600210491892-03d54c0aaf87", 2000),
  contact: u("photo-1586023492125-27b2c045efd7", 1400),
};

export const aboutIncludes = [
  "Space planning & 3D views",
  "False ceiling & lighting",
  "Electrical & plumbing changes",
  "Modular kitchen & wardrobes",
  "Furniture, décor & curtains",
  "Painting, polish & cleaning",
];

export const services = [
  {
    no: "01",
    title: "Turnkey Interiors",
    text: "You give us the empty flat or office, we hand it back ready to use. Design, materials, carpentry, ceiling, electricals, painting and final cleaning are all ours to manage.",
  },
  {
    no: "02",
    title: "Residential Interiors",
    text: "Apartments, villas and independent houses. We plan each room around how your family lives, how much storage you need and where the light comes in.",
  },
  {
    no: "03",
    title: "Commercial Interiors",
    text: "Offices, clinics, showrooms, cafés and retail stores. Layouts that work for staff and customers, finished on time so your business can open as planned.",
  },
  {
    no: "04",
    title: "Modular Kitchens & Wardrobes",
    text: "Factory-finished kitchens, wardrobes, TV units and loft storage, with good hardware and finishes that are easy to clean and built to last.",
  },
  {
    no: "05",
    title: "Space Planning & 3D Design",
    text: "Floor plans, ceiling and lighting layouts, elevations and realistic 3D views, so you know exactly what you are getting before any work starts.",
  },
  {
    no: "06",
    title: "Renovation & Makeovers",
    text: "Updating an older home or office with new flooring, ceilings, lighting, paint and furniture, without rebuilding the whole space.",
  },
];

export const processSteps = [
  {
    no: "01",
    title: "Site visit & discussion",
    text: "We visit the site, take measurements and understand your needs, budget and timeline.",
  },
  {
    no: "02",
    title: "Layout & 3D design",
    text: "You get a furniture layout and 3D views of each space. We revise until you are happy.",
  },
  {
    no: "03",
    title: "Drawings & quotation",
    text: "Detailed working drawings and an item-wise quotation, so the cost is clear before we begin.",
  },
  {
    no: "04",
    title: "Material selection",
    text: "You choose laminates, tiles, fabrics, handles and lights from real samples, with our guidance.",
  },
  {
    no: "05",
    title: "Execution on site",
    text: "Our team runs the site and coordinates every trade. You get regular photo updates.",
  },
  {
    no: "06",
    title: "Handover",
    text: "Final finishing, deep cleaning and a walkthrough together. Then the keys are yours.",
  },
];
export type GalleryItem = {
  src: string;
  thumb: string;
  title: string;
  category: "Living" | "Bedroom" | "Kitchen" | "Dining" | "Office" | "Storage";
  alt: string;
  tall?: boolean;
};

const g = (
  src: string,
  title: string,
  category: GalleryItem["category"],
  alt: string,
  tall = false,
): GalleryItem => ({
  src,
  thumb: src,
  title,
  category,
  alt,
  tall,
});

export const gallery: GalleryItem[] = [
  // g(
  //   "https://i.ibb.co/Q7H6dZxj/GBR.jpg",
  //   "Luxury living room",
  //   "Living",
  //   "Luxury living room with contemporary furniture",
  //   true,
  // ),
  g(
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0",
    "Master bedroom",
    "Bedroom",
    "Modern master bedroom interior",
  ),
  g(
    "https://images.unsplash.com/photo-1556911220-bff31c812dba",
    "Modern modular kitchen",
    "Kitchen",
    "Modern white modular kitchen",
  ),
];

export const galleryCategories = [
  "All",
  "Living",
  "Bedroom",
  "Kitchen",
  "Dining",
  "Office",
  "Storage",
] as const;

export const whyEyebrow = "Why Gita Interiors";
export const whyHeading = {
  line1: "What working with us",
  line2: "feels like.",
};
export const whyIntro =
  "Interiors can be stressful. These are the things we do differently to keep it simple for you.";

export const values = [
  {
    icon: "user",
    title: "One team, start to finish",
    text: "No running between a designer, a carpenter and an electrician. One person from our side handles your project and answers your calls.",
  },
  {
    icon: "doc",
    title: "Clear, item-wise quotes",
    text: "You see every item and its price before work starts. If something changes, we tell you first and put it in writing.",
  },
  {
    icon: "plan",
    title: "Practical design",
    text: "Good looks matter, but so do storage, easy cleaning and daily use. We design for how the space will actually be used.",
  },
  {
    icon: "pin",
    title: "Based in Hyderabad",
    text: "Our carpenters, suppliers and site supervisors are local, so site visits are quick and work keeps moving.",
  },
];

export const commitments = [
  {
    icon: "layers",
    title: "Material transparency",
    text: "We write down the material and brand for each item, and we use what we agreed. No quiet swaps.",
  },
  {
    icon: "doc",
    title: "Quote transparency",
    text: "An item-wise quotation before work starts. If anything changes, you see it and approve it first.",
  },
  {
    icon: "calendar",
    title: "Clear timelines",
    text: "A written schedule at the start, and regular updates from our side until the day of handover.",
  },
];

export const pricingPopup = {
  delayMs: 10000, // shows 10 seconds after the page opens, once per visit
  eyebrow: "Transparent pricing",
  line1: "Confused by unclear",
  line2: "interior estimates?",
  text: "Get an item-wise quote with no hidden charges, and see your space in 3D before work begins.",
  cta: "Get an estimate",
  badge: ["Your dream space", "made simple"],
};

// ⚠️ SAMPLE REVIEWS: replace with real client reviews (for example from your
// Google Business Profile) and set `sample: false`. While any review is a
// sample, the site shows a small note and leaves them out of Google's data.
export const testimonials = [
  {
    quote:
      "We had a new 3BHK with only bare walls. They gave us 3D views for every room and the final house looks almost exactly like them. Handover was on the date they promised.",
    name: "Karthik Reddy",
    project: "3BHK apartment",
    sample: true,
  },
  {
    quote:
      "We needed our office ready in under two months. They planned the cabins and workstations properly and the site was handled without us having to follow up daily.",
    name: "Sravani Rao",
    project: "Office interiors",
    sample: true,
  },
  {
    quote:
      "Our 2BHK flat needed a complete makeover. They made excellent use of the available space and suggested practical designs for the living room and bedrooms. The final result looks neat and modern.",
    name: "Praveen Kumar",
    project: "2BHK flat",
    sample: true,
  },
  {
    quote:
      "The team was patient with all our changes. They suggested better options for the false ceiling and lighting, and the living room looks great at night.",
    name: "Anusha Reddy",
    project: "Villa interiors",
    sample: true,
  },
  {
    quote:
      "We needed our commercial space to look professional and make the best use of the available area. They understood our requirements, suggested a good layout and completed the work neatly.",
    name: "Sai Charan",
    project: "Commercial space",
    sample: true,
  },
];

export const faqs = [
  {
    q: "Does Gita Interiors do turnkey interiors in Hyderabad?",
    a: "Yes. We take care of the full job: design, 3D views, drawings, quotation, materials, site work, finishing and handover. You deal with one team throughout.",
  },
  {
    q: "Do you work on both homes and offices?",
    a: "Yes. We do residential interiors for apartments, villas and independent houses, and commercial interiors for offices, clinics, showrooms, cafés and shops.",
  },
  {
    q: "Will I see the design before work starts?",
    a: "Yes. You approve the layout and 3D views first. After that we share working drawings and an item-wise quotation before anything is built.",
  },
  {
    q: "Can I get only a modular kitchen or wardrobes done?",
    a: "Yes. Modular kitchens, wardrobes, TV units and other carpentry can be done on their own or as part of a full home project.",
  },
  {
    q: "How do I get started?",
    a: "Call or WhatsApp +91 99636 51515, email gitainteriordesign@gmail.com, or fill in the enquiry form on this page. We will fix a time for a site visit.",
  },
];

export const marqueeWords = [
  "Commercial Interiors",
  "Residential Interiors",
  "Turnkey Projects",
  "Modular Kitchens",
  "Wardrobes",
  "Office Interiors",
  "Renovations",
  "3D Design",
];
