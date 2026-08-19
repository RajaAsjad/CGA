# Common Good Alliance — website preview

Custom five-page site for client review. Built to the CGA Website Build Brief and Visual Style Guide. WordPress / Elementor comes after approval.

**Live preview:** https://cga-cincy.vercel.app
**Repo:** https://github.com/RajaAsjad/CGA.git

## Pages

| Page | URL |
| --- | --- |
| Home | `/` |
| NEWW Street Engagement | `/neww-street` |
| Training and Education | `/training` |
| Where we work | `/where-we-work` |
| About | `/about` |
| Contact | `/#contact` |

## What this follows

- CGA is the parent brand. NEWW Street is one offering, not the organization.
- Three peer offerings on Home. Consulting stays concise on Home.
- Six focus areas are text, not links, not cards, not nav.
- No donate/invest, no NEWW Street Fund, no blog, no phone number, no process diagram.
- One contact form (name, email, message, offering dropdown). Email shown beside it.
- Luma calendar on Training. Registration stays on Luma.
- Old URLs redirect so they do not 404.

## How to edit copy

All page copy lives in `content/site.ts`. Change the words there. Do not change claims about offerings, partners, or funding without CGA approval.

To point the Luma calendar at the real calendar, update `lumaUrl` in that same file.

To send form submissions to a live inbox, set `FORM_ENDPOINT` in `.env.local` (SMTP or a transactional form URL). Until then the form validates and confirms on screen.

Photography on Where we work and Home is labeled as placeholder until CGA supplies North College Hill and Westwood images.

## Local

```
npm install
npm run dev
```

Open http://localhost:3000

## Stack

Next.js, React, GSAP, Lenis. Content is data-driven so a later WordPress build can reuse the same structure.
