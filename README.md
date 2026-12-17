## Open the portfolio on Windows

Extract the whole ZIP first. Install Node.js 22.13 or newer, then double-click **Start Portfolio.cmd** beside package.json. The first launch installs dependencies and needs internet access. Leave the terminal open while viewing the site. Press Ctrl+C to stop it.

For manual setup, run `npm ci` and then `npm run dev` from this folder. Use the address printed in your terminal.

Use Ctrl+K (Cmd+K on Mac) to search. The terminal icon opens a portfolio guide with commands such as `projects`, `skills` and `contact`.

# Cheedalla Pavan Pratheek • Portfolio

This Next.js App Router project uses TypeScript, React, Tailwind CSS, Geist, Lucide and Motion. The homepage and four project pages render on the server. The theme, mobile menu, subtle transitions and contact form use small client components.

## Run locally

Use Node.js 22.13 or later. From this directory run `npm ci`, then `npm run dev`. Open http://localhost:3000. For production, run `npm run build` and `npm start`. Run `npm run typecheck` for TypeScript checks.

## Update content

Edit `src/data.ts` for projects, education, skills, awards and links. Homepage prose and the manually supplied LeetCode figures live in `src/app/page.tsx`. Theme variables and layout rules live in `src/app/globals.css`.

Replace `public/Cheedalla-Pavan-Pratheek-Resume.pdf` with the updated résumé before publishing. The supplied copy contains the previous contact email, older LeetCode count and different wording for the competition result. Review the team contributions there as well. The phone number is visible to anyone downloading the PDF.

Project artwork illustrates each topic. Detail pages use supplied screenshots where available. Public image excerpts omit account names and certificate identifiers. The certificate excerpts are previews. The three NPTEL links open the supplied Drive files.

## Contact delivery

Copy `.env.example` to `.env.local` for local configuration. Set the same variables privately in Vercel for production.

- Set `RESEND_API_KEY` to a Resend sending key and `CONTACT_FROM` to a sender on your verified domain. Restart the server after changes. Never commit secrets.
- Messages go to the public email in `src/data.ts`. Reply-To uses the visitor address. The form reports acceptance only when Resend returns an email ID. Without both settings the form opens an email draft that the visitor sends.
- The server validates input, checks the origin, rejects the honeypot field and applies a per-instance request limit. For distributed traffic, configure a shared limit at the hosting layer.
- Send a test from the deployed site and confirm receipt and Reply-To before sharing the link.

## Publication

Set `SITE_URL` to the public HTTPS origin before building to generate canonical URLs, social cards, robots and sitemap links. Otherwise the app uses the Vercel production hostname when available, then localhost. Update the origin and rebuild when attaching a custom domain.

Phase 6 covers GitHub, Vercel and live verification. Use the project directory as the repository root.
