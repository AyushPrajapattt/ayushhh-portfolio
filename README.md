# Ayush Prajapat — Portfolio

Personal portfolio for Ayush Prajapat, a Computer Science and Engineering student specialising in Artificial Intelligence (B.Tech, 2027). Built with Next.js 15, React 19, TypeScript, Tailwind CSS 4, Framer Motion, GSAP, and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run lint`, `npx tsc --noEmit`, and `npm run build` for code and production checks.

## Content and assets

- `src/data/projects.ts` is the source of truth for profile details, navigation, copy, projects, skills, and contact links.
- `src/components/` contains the page sections and reusable spotlight card.
- `src/app/api/contact/route.ts` validates contact form submissions and delivers mail through Resend when configured.
- `public/images/avatar.jpg` is the existing profile photograph.
- `public/projects/` contains the project thumbnails, including the Sarto demo artwork.

## Contact form

The form validates name, email, and message on the server. For direct email delivery, copy `.env.example` to `.env.local`, add a Resend API key, and set the sender to an address verified with Resend:

```dotenv
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=ayushprajapatujjain@gmail.com
CONTACT_FROM_EMAIL=Portfolio <verified-sender@example.com>
```

Keep `.env.local` out of Git. Without `RESEND_API_KEY`, the endpoint returns an honest mailto handoff with the form content prefilled in the visitor's email app.

## Deploy to Vercel

1. Import `AyushPrajapattt/ayushhh-portfolio` from GitHub in Vercel and keep the framework preset on Next.js.
2. Add the Resend environment variables above in the Vercel project settings if direct delivery is wanted. The mailto fallback works without them.
3. Deploy. Vercel will run the standard Next.js production build; subsequent pushes to the connected production branch trigger deployments.

No GitSkins runtime or external template service is required by this project.

## Project link notes

Public repository and demo links are included only where the destination was available and verified. Engineering Memory has no public code link. The DocuMind repository could not be found at the configured path, and the Hackfront repository is empty; those cards therefore do not link to code.
