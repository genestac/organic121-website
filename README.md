# Organic121 landing page

Next.js (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis (smooth scroll)

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Where things live
- `lib/data.ts` - all solutions, process steps, tabs, contact details (edit copy here)
- `components/` - Hero, About, Solutions (tabbed bento), Process, Reach, EnquirySection/Form
- `components/PageAnimations.tsx` - all GSAP + smooth-scroll setup
- `app/api/enquiry/route.ts` - form endpoint. Validates, then POSTs JSON to `ENQUIRY_WEBHOOK_URL`
  (see `.env.example`) or logs to the server console. Replace the TODO block with email / Sheets / CRM.
- `public/images/` - photos cropped from the brochure PDF (low resolution). Replace files with the
  same names to upgrade. `logo.png` is the transparent logo.
- Colours and fonts: `tailwind.config.ts` (brochure green / gold, Bricolage Grotesque + Inter)
