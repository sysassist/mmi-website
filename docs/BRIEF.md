# MMI Website — Plan & Build Prompts

Mohamed Murad International (Muscat) · Next.js static website, CMS later · 22 December 2026

## 1. Kaise use karna hai

1. Project folder banao. Is doc ko Markdown mein export karke `docs/BRIEF.md` naam se rakho.
2. `MMI_Website_Assets.zip` ko `public/assets/` mein extract karo.
3. AI coding tool (Antigravity, Cursor, Claude Code) mein Section 9 ke prompts **ek-ek karke** chalao. Har phase check karke hi agla chalao.
4. Launch se pehle Section 2 ke points client se confirm karo.

## 2. Client se confirm karne wali baatein

| Point | Problem | Abhi kya karein |
| --- | --- | --- |
| Company name | IT profile mein “Mohd Murad”, website doc mein “Mohamed Murad International” | Website par MMI |
| Catalogue | Sirf IT profile mili hai, usme alag email, website, PO Box aur CR no. hain | Download button hidden rakho jab tak final PDF na aaye |
| Email | Abhi bana nahi hai | Placeholder, domain final hone par update |
| Logo | Sirf JPEG hai, off-white background ke saath | SVG ya transparent PNG mangwao |
| Product images | 8 images chhoti hain (lagbhag 400×486) aur heading image ke andar likhi hai | Bina text wali high-resolution images mangwao |
| Logistics Services | Koi content nahi diya | Neeche draft hai, approve karwao |
| Client aur brand logos | Use karne ki permission | Client se likhit confirm |
| Extra clients | IT profile mein ASL, Arabian Industries, Queen Topaz, Weatherford bhi hain | Confirm karke jodo |
| 24/7 monitoring | IT profile mein claim hai | Service sach mein hai to hi likho |

Reference site (maheshtradingoman.com) main open nahi kar paya, isliye design usse copy ya compare nahi kiya gaya. Use browser mein dekh kar jo pasand ho wo note kar lo.

## 3. Sitemap

| Route | Page | Kya hoga |
| --- | --- | --- |
| `/` | Home | Hero, intro, product slider, services, brands, IT brands, clients, CTA |
| `/about` | About Us | Story, since 1993, mission, vision, Riyada certified |
| `/products` | Products | 10 category cards |
| `/products/[slug]` | Category | Description, items, related brands, enquiry button |
| `/services` | Services | 4 services overview |
| `/services/[slug]` | Service detail | Poora scope |
| `/contact` | Contact | Form, phone, WhatsApp, address, map |

Extra: 404 page, `sitemap.xml`, `robots.txt`.

## 4. Design system

Direction: **industrial luxury** — bahut white space, navy base, gold sirf accent, badi serif headings, halki animation.

| Token | Color | Use |
| --- | --- | --- |
| Navy | `#0B1F3A` | Header, hero, footer, headings |
| Navy deep | `#06132A` | Gradient, footer bottom |
| Gold | `#B8975A` | Lines, buttons, navy par text |
| Gold dark | `#7A5F2C` | White background par gold text |
| Black | `#0E0E10` | Body text |
| Ivory | `#F8F6F1` | Alternate sections |
| White | `#FFFFFF` | Base, logo cards |

- **Fonts:** Playfair Display (headings, logo ke serif se match), Inter (body).
- **Layout:** max width 1280px, section spacing 96px desktop aur 56px mobile, card radius 8px.
- **Buttons:** primary = gold background, navy text. Secondary = navy ya white outline.
- **Motion:** fade-up on scroll, card hover lift, logo marquee. `prefers-reduced-motion` follow ho.
- **Theme:** sirf light (navy sections ke saath).

## 5. Page content (final English copy)

### Home

- **Eyebrow:** Riyada Certified · Since 1993
- **H1:** Supplying Oman’s industry with confidence
- **Sub-text:** Your trusted partner for Building Material, Hardware, Electrical, Safety & Tools, Oilfield, Kitchen Spare Parts & Products and IT Supplies.
- **Buttons:** View All Products (`/products`), View All Services (`/services`)
- **Intro:** Mohamed Murad International was set up in the year 1993. Over the years we have specialised in providing diverse building material and oilfield products. Our focus is to provide high-quality building material products to local businesses to ensure their operational efficiency and growth.
- **Stats:** 30+ years · 10 product categories · 18 trusted brands
- **Section order:** Hero → Intro + stats → Products slider (“Trusted Brands with Wide Range Products”) → Services → Trusted Brands → Trusted IT Brands → Trusted Clients → Enquiry CTA → Footer

### About Us

Mohamed Murad International (MMI) is a Riyada-certified company established in 1993, with over three decades of experience serving Oman’s Building Materials, Hardware, Oilfield, HVAC, Kitchen Items, MEP, IT and Industrial sectors.

Since our establishment, we have built a strong reputation for delivering a diverse range of quality products and solutions tailored to meet the evolving requirements of our clients. Our extensive product portfolio, industry knowledge and commitment to customer satisfaction enable us to serve businesses across various sectors.

**Mission:** To provide high-quality building materials, industrial products and reliable solutions that support our customers’ operational efficiency, business continuity and sustainable growth. We remain committed to building long-term partnerships through quality, reliability and professional service.

**Vision (draft, approve karwana hai):** To be Oman’s most trusted supply partner for industrial, building and technology needs.

### Products (descriptions draft hain)

| Slug / image | Title | Description |
| --- | --- | --- |
| `hardware-building-materials` | Hardware & Building Materials | Cement, blocks, bricks, steel bars and site essentials |
| `plumbing-pipe-fittings` | Plumbing & Pipe Fittings | Pipes, fittings and valves for water systems |
| `electrical-materials` | Electrical Materials | Cables, breakers, switches, sockets and accessories |
| `construction-tools` | Construction Tools & Equipment | Power tools, hand tools and measuring tools |
| `oilfield-valves-flanges` | Oilfield Valves & Flanges | Gate valves, ball valves and flanges |
| `industrial-equipment` | Industrial Equipment | Compressors, pumps and gauges |
| `hvac` | HVAC Products | Air conditioners, ducting, grilles and thermostats |
| `safety-equipment` | Safety Equipment | Helmets, vests, gloves, boots and hearing protection |
| `it-products` | IT Products | Computers, printers, networking and storage |
| `kitchen-products` | Kitchen Products | Cookware, appliances and kitchen spare parts |

### Services

**1. Logistics Services (`logistics`, draft):** Coordinated sourcing and delivery of materials to your site or store, planned around your project schedule.

**2. IT Services (`it-services`):** Technology solutions and reliable support tailored to local businesses.

- Camera & Surveillance: design, installation, configuration. Dome, bullet, C-mount, PTZ, infrared, HD, IP, wireless and explosion-proof (subject to project requirements). Upgrades, video analytics and maintenance.
- Networking & Structured Cabling: network, fibre optic, Wi-Fi, voice and data, structured cabling.
- Video Conferencing & Meeting Rooms: Logitech and Yealink systems, compatible with Zoom and Microsoft Teams, from huddle rooms to conference halls.
- Access Control & Time Attendance, Video Intercoms, Gate Barriers.
- AI & Machine Learning Solutions, IT Supplies, Annual Maintenance Contracts (AMC).

**3. SMATV, IPTV & Satellite Dish (`smatv-iptv-satellite`):**

- Satellite dish installation for diverse applications.
- SMATV: multiple satellite and broadcast signals combined and distributed over a single cable network across your premises.
- IPTV: TV channels and Video on Demand over your existing internet infrastructure.

**4. Inventory Physical Verification, Cleanup & Audit (`inventory-audit`, draft):** Physical stock counting, reconciliation with records, identification of obsolete or damaged items, store cleanup and a clear audit report.

### Contact aur Footer

- **Phone / WhatsApp (WhatsApp confirm karo):** +968 7828 2013
- **Address:** Shop 761, Honda Road Area, Ruwi, Muscat, Sultanate of Oman
- **Email:** TBD
- **Quick links:** Home, About Us, Products, Services, Contact

## 6. Tech architecture

- Next.js latest stable (App Router), TypeScript, Tailwind CSS, shadcn/ui
- Motion (animation), Embla (slider), lucide-react (icons)
- Saare pages build time par static generate honge
- **CMS-ready rule:** koi content component ke andar hardcode nahi. Data `content/` mein, access sirf `lib/content.ts` ke async functions se

```text
src/
  app/            (pages, sitemap.ts, robots.ts, not-found.tsx)
  components/
    layout/       Header, Footer, MobileNav, WhatsAppButton
    sections/     Hero, ProductSlider, ServicesGrid, LogoMarquee, CTA
    ui/           shadcn components
  content/        site.ts, home.ts, products.ts, services.ts, brands.ts, clients.ts
  lib/            content.ts, seo.ts
  types/          content.ts
public/assets/    logo, hero, products, brands, it-brands, clients, downloads
```

**Contact form:** static phase mein submit par pre-filled WhatsApp message khulega. Email form CMS phase mein.

**Hosting:** Vercel ya Node server best hai. Sirf cPanel/shared hosting ho to `output: 'export'` aur `images.unoptimized: true` lagana padega.

## 7. SEO aur quality targets

- Har page ka unique title, description aur Open Graph image
- LocalBusiness JSON-LD (name, phone, Muscat address)
- Keywords: building materials supplier Muscat, oilfield supplies Oman, hardware supplier Ruwi, CCTV installation Muscat
- Lighthouse: Performance 90+, Accessibility 95+, SEO 95+
- 360px, 768px, 1024px, 1440px par test

## 8. Phases

| Phase | Kaam | Check |
| --- | --- | --- |
| 1 | Setup, theme, content layer | Build bina error |
| 2 | Header, footer, home | Mobile aur desktop par design approve |
| 3 | About, products, services, contact | Saare routes aur links chalein |
| 4 | SEO, performance, accessibility | Lighthouse targets |
| 5 (baad mein) | CMS | Client khud content badle |

## 9. Build prompts

### Prompt 0 — Project rules

```text
Read docs/BRIEF.md completely. It is the source of truth for this project.
You are building a premium corporate website for Mohamed Murad International
(MMI), a supplier in Muscat, Oman, established 1993.

Rules:
- Next.js (latest stable, App Router), TypeScript strict, Tailwind, shadcn/ui.
- Static site. No database, no backend, no CMS yet.
- All text, image paths and links live in src/content, typed in src/types,
  and are read only through async functions in src/lib/content.ts.
- Use the colors, fonts and copy from BRIEF.md. Do not invent facts,
  certifications, numbers, emails or testimonials. Mark unknowns as TBD
  in content files and never show "TBD" on the live page.
- Use only images from public/assets. No stock or hotlinked images.
- Mobile first, accessible (WCAG AA), semantic HTML.
- Work one phase at a time. At the end run lint and build, fix errors,
  list what you did and stop.
Reply with your understanding and file plan. Do not write code yet.
```

### Prompt 1 — Foundation

```text
Phase 1. Create the Next.js project with the folder structure in BRIEF.md
section 6. Set up Tailwind theme tokens for the colors in section 4,
Playfair Display and Inter via next/font, and base components: Container,
Section, SectionHeading (gold eyebrow + serif title + short gold rule),
Button variants, LogoCard. Create typed content files from section 5 and
lib/content.ts. Check the real file names in public/assets before writing
image paths.
```

### Prompt 2 — Layout and Home

```text
Phase 2. Build Header, Footer, MobileNav, floating WhatsApp button and the
Home page in the section order given in BRIEF.md.
Design quality: this must look like a high-end industrial group, not a
template.
- Header: white, logo left, links, gold "Get a Quote" button; sticky with a
  soft shadow on scroll.
- Hero: split layout, navy panel with large serif headline on the left,
  hero-materials image on the right; stacked on mobile.
- Product slider: Embla, 4 cards desktop, 2 tablet, 1.2 mobile, arrows,
  swipe, pause on hover. The card images already contain their titles, so
  show the whole image (no cropping, no overlaid title) and keep the title
  as alt text.
- Services: 4 cards with lucide icons on a navy section.
- Brands, IT brands, clients: smooth logo marquee on white cards, keeping
  original logo colors and proportions.
- Closing CTA with call and WhatsApp buttons.
Animations subtle; respect prefers-reduced-motion.
```

### Prompt 3 — Inner pages

```text
Phase 3. Build /about, /products, /products/[slug], /services,
/services/[slug] and /contact using the content layer, with
generateStaticParams for slug pages and a custom 404.
- Every inner page: navy page banner with breadcrumb.
- About: story, 1993 to today, mission, vision, sector chips.
- Product detail: image, description, item list, other categories, enquiry
  button that opens WhatsApp with the category name pre-filled.
- IT Services detail: grouped scope blocks, not one long paragraph.
- Contact: form (name, company, phone, requirement) validated on the client;
  on submit open wa.me/96878282013 with the encoded message. Add address,
  click-to-call and a Google Maps embed for the Ruwi address.
- Show the catalogue download button only if a flag in content/site.ts is on
  (default off).
```

### Prompt 4 — Polish and launch check

```text
Phase 4. Add metadata for every page, Open Graph image, sitemap.ts,
robots.ts, LocalBusiness JSON-LD and favicon from the logo. Optimise images
with next/image and correct sizes. Check 360, 768, 1024 and 1440px for
overflow, alignment and tap targets. Fix contrast and keyboard focus. Run
build and Lighthouse, fix issues, then report anything still TBD.
```

### Design fix prompt (jab look pasand na aaye)

```text
Review the [page/section] against BRIEF.md section 4. Improve spacing,
type hierarchy, alignment and hover states. Use gold less, give content
more room. Do not change copy or add new sections. Show before/after
reasoning briefly, then apply.
```

## 10. Baad mein CMS

Achhe options: **Payload CMS** (Next.js ke andar hi, database chahiye) ya **Sanity** (hosted, setup aasan). Sirf `lib/content.ts` badlega, design waisa hi rahega.

```text
Phase 5. Integrate [Payload or Sanity]. Model collections from src/types,
migrate the data in src/content, and change only lib/content.ts to read
from the CMS. Add revalidation on publish. UI must look unchanged.
```

## 11. Bilingual: English + Arabic

Ye section pehle ke sections se upar maana jayega. Website English (default) aur Arabic dono mein banegi, shuru se.

| Point | Rule |
| --- | --- |
| Routes | `/en/...` aur `/ar/...`, `/` se `/en` par redirect |
| Library | next-intl |
| Direction | English `ltr`, Arabic `rtl` (`<html lang dir>`) |
| Layout | Tailwind logical classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`), arrows aur slider RTL mein mirror |
| Arabic font | IBM Plex Sans Arabic (headings aur body) |
| Content | Har text field `{ en, ar }`, UI labels `messages/en.json` aur `messages/ar.json` mein |
| Switcher | Header aur mobile menu mein, usi page par language badle |
| SEO | Dono languages ka metadata, `hreflang`, sitemap mein dono URLs |

**Client se chahiye:** company ka official Arabic naam (CR ke mutabiq) aur Arabic copy kisi Arabic jaanne wale se review.

### Bilingual prompt

```text
The site must be bilingual: English (default) and Arabic. Follow BRIEF.md
section 11; it overrides earlier sections where they differ.
- Set up next-intl with /en and /ar routes under app/[locale], following its
  current docs for this Next.js version. Redirect / to /en.
- Set lang and dir on <html>. Use logical CSS properties everywhere.
- Make content types localized ({ en, ar }); content functions take a locale.
- Add a language switcher that keeps the current page.
- Use IBM Plex Sans Arabic for Arabic. No letter-spacing on Arabic text.
- Draft Arabic copy in Modern Standard Arabic and list it for human review.
  Do not invent the official Arabic company name; keep the English name
  until the client provides it.
- WhatsApp pre-filled messages follow the current language.
Check every page in both directions before finishing each phase.
```
