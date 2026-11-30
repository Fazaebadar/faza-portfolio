# Faza E Badar — Portfolio

A Next.js 15 + TypeScript + Tailwind CSS + Framer Motion portfolio, with a contact form that emails you.

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in the values (see "Contact form email")
npm run dev                  # http://localhost:3000 (dev mode: slower, for editing)
```

### See the real (fast) speed locally
```bash
npm run build
npm start                    # http://localhost:3000 — this is how fast it is on Vercel
```

## Edit content
**Everything is in `src/data/portfolio.ts`**: bio, stats, skills, experience, research, projects, hackathons, achievements and links.

### Swap in real images
| What | Where | Note |
|---|---|---|
| Profile photo | `public/profile.webp` | Square, at least 800×800. Keep the same name, or change `profile.photo` |
| Certificates | `public/certificates/` | Save as e.g. `ibm-data-analysis.jpg`, then update that item's `image` in `portfolio.ts` |
| Project screenshots | `public/projects/` | 16:10 works best. Update the project's `image` |
| CV | `public/Faza_E_Badar_CV.pdf` | Replace the file to update the Resume button |

## Contact form email (Gmail)
Messages go to your inbox, and the sender gets an automatic "thanks" reply.
1. Turn on **2-Step Verification** for fazaebadar@gmail.com.
2. Create an **App Password** at https://myaccount.google.com/apppasswords. Name it "Portfolio" and copy the 16-character code.
3. Set these environment variables (in `.env.local` locally, and in Vercel; see below):
   - `GMAIL_USER` = fazaebadar@gmail.com
   - `GMAIL_APP_PASSWORD` = the 16-character code (no spaces)
   - `CONTACT_TO` = fazaebadar@gmail.com

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. On https://vercel.com, choose **Add New → Project**, import the repository and keep the defaults (Next.js is detected automatically).
3. Under **Environment Variables**, add the three variables above. Then click **Deploy**.
4. Optional: add a custom domain under **Project → Settings → Domains**, and set `NEXT_PUBLIC_SITE_URL` to it.

If you change environment variables later, redeploy for them to take effect.
