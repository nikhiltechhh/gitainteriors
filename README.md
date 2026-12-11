# Gita Interiors website (gitainteriors.in)

Next.js 15 + React 19 + Framer Motion + Lenis smooth scroll.
Founder: Nikhil Kumar Akkenepally · Hyderabad · +91 99636 51515

## Run it in VS Code (easiest)

1. Install **Node.js 20** from https://nodejs.org (one time).
2. Unzip, then in VS Code: **File → Open Folder…** and pick the `gita-interiors` folder.
3. Press **F5** (or Run → Start Debugging → "Run Gita Interiors website").
   The first run downloads the packages (needs internet, about 1–2 minutes), then the site
   opens in your browser at http://localhost:3000.

You can also use **Terminal → Run Build Task…** (Ctrl/Cmd + Shift + B).

## Run it another way

**Easiest:** double-click `start-windows.bat` (Windows) or run `./start-mac-linux.sh` (Mac/Linux).
It installs the packages the first time (needs internet) and opens the site at http://localhost:3000.

Or by hand:

```bash
npm install        # first time only
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Needs Node.js 18.18 or newer (20 recommended): https://nodejs.org

## Pages

| URL | What it is |
|---|---|
| `/` | Home page |
| `/gallery` | Full photo gallery with room filters and a full-screen viewer |
| `/nikhil-kumar-akkenepally` | Founder page (helps the site show up when people search his name) |

## Where things are

```
app/
  layout.tsx                      Fonts, SEO title/description/keywords, share card
  page.tsx                        Home page sections in order
  gallery/page.tsx                Gallery page
  nikhil-kumar-akkenepally/page.tsx  Founder page
  robots.ts, sitemap.ts, manifest.ts SEO files (served as /robots.txt, /sitemap.xml)
  icon.png, apple-icon.png, favicon.ico  Logo icons for browsers and Google
  globals.css                     All styles
components/   Header, Hero, Marquee, About, Services, Turnkey, GallerySection, WhyUs,
              Testimonials (slider), FAQ, Contact, Footer, GalleryGrid, StructuredData ...
lib/data.ts   ALL text (incl. "Why us" points, commitments, and the pricing popup text/delay), services, gallery photos, reviews, FAQ, phone, email, socials
public/       logo-dark.png, og-image.jpg (share image), icons
```

## Pricing popup

`components/PricingPopup.tsx` shows the "Transparent pricing" popup 10 seconds after the page
opens, once per visit. Visitors can close it with the ✕, the Esc key or by clicking outside.
Change the delay or text in `lib/data.ts` → `pricingPopup`.

## Before going live

1. **Reviews:** `lib/data.ts` → `testimonials` has 5 SAMPLE reviews. Replace them with real
   client reviews and set `sample: false`. Real reviews are then also given to Google.
2. **Photos:** the gallery uses free Unsplash photos. Replace with your own project photos:
   put them in `public/images/` and change the paths in `lib/data.ts` → `gallery`.
3. **Deploy** on Vercel (free): push this folder to GitHub, import it on vercel.com,
   then add the domain **gitainteriors.in** in the project's Domains settings.

## SEO: what is already done

- Page titles and descriptions for "interior designers in Hyderabad", "interiors Hyderabad",
  turnkey, commercial, residential, modular kitchen, and the founder's name
- Logo given to Google (Organization logo in structured data, favicon, app icons, sitemap)
- Structured data: Organization, LocalBusiness, WebSite, Person (founder), ProfilePage,
  ImageGallery, FAQ, Breadcrumbs, social profiles
- Separate founder page `/nikhil-kumar-akkenepally`
- sitemap.xml with images, robots.txt, canonical URLs, share image for WhatsApp/Facebook/LinkedIn
- Alt text on every photo, one H1 per page, fast image loading

## SEO: what you need to do (this is what actually moves rankings)

1. **Google Search Console** (search.google.com/search-console): add `gitainteriors.in`,
   verify it, then submit `https://gitainteriors.in/sitemap.xml`.
2. **Google Business Profile** (business.google.com): create "Gita Interiors", category
   "Interior designer", add phone, website, photos, hours. Ask every happy client for a
   Google review. This is the biggest factor for appearing in "interiors near me" and the map.
3. Add `https://gitainteriors.in` to the Instagram, LinkedIn, Facebook and YouTube bios.
4. List the business on Justdial, Sulekha, Houzz and IndiaMART with the same name, phone
   and website.
5. For the founder name: add the website link on Nikhil's personal LinkedIn profile.
   If he has one, add its URL to `sameAs` in `app/nikhil-kumar-akkenepally/page.tsx`.
6. Keep posting projects (new photos in the gallery, Instagram reels linking to the site).
