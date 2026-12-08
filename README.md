# Golden I – concept redesign (Next.js 14)
Concept redesign by Roupya Ramani Rout for Garage Collective assessment. Not the official website.

## Run in VS Code
1. Install Node.js 18.18+ (nodejs.org) and VS Code. Open this folder: File > Open Folder.
2. Terminal (Ctrl+`): `npm install` then `npm run dev` -> http://localhost:3000
3. Check mobile: browser DevTools > device toolbar > 375px.
4. Git: `git init`, then commit in small steps (see docs/COMMIT_PLAN.md), push to a public GitHub repo.
5. Deploy: import the repo at vercel.com/new (framework auto-detected). Then update `metadataBase` in app/layout.js to your Vercel URL.

## Notes
- Images are hot-linked from goldeni.co.in (the brief says to reuse them). To self-host: download them into /public/images and update lib/data.js.
- All facts live in lib/data.js. Unverified items are marked [ ... to be confirmed].
- Every page is noindex (meta + public/robots.txt). Footer note and RERA + channel-partner disclaimer show on every page.
- The enquiry form opens a prefilled WhatsApp message; no backend, nothing stored.
