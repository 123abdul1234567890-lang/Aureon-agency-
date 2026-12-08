# Aureon agency website

A portable, pre-rendered TypeScript site with a shared header and footer. Each page has its own HTML, title and description. All fonts use the device stack and all visual assets ship with the project. No database or third-party JavaScript is required.

## Run locally

Install Node.js 24 LTS. Extract the ZIP and open a terminal in the folder containing package.json.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4173. Stop the server with Ctrl+C. The dev command builds the source before starting the server. After editing, run `npm run build` in a second terminal and refresh the page.

```sh
npm run build
npm start
```

The first command creates the production site in `dist/`. The second serves that build locally. Serve through HTTP so root-relative links work. Source is compiled with Node's native TypeScript support. The package lock includes the complete dependency graph, which is empty. Next.js dependencies could not be installed in the build environment, so the delivered production build uses a dependency-free static renderer.

## GitHub and Vercel

Create an empty repository on GitHub. From the extracted project root run the commands below, replacing YOUR_ACCOUNT and YOUR_REPOSITORY.

```sh
git init
git add .
git commit -m "Build Aureon agency website"
git branch -M main
git remote add origin https://github.com/YOUR_ACCOUNT/YOUR_REPOSITORY.git
git push -u origin main
```

In Vercel, choose **Add New → Project**, import the GitHub repository and select its root. Use the **Other** framework preset and Node.js **24.x**. The included vercel.json sets the build command to `npm run build` and the output directory to `dist`. Deploy. A subsequent push to the production branch rebuilds the site.

Set `SITE_URL` to your final HTTPS origin in Vercel's project environment settings, then redeploy. The build uses this value for canonical URLs, the sitemap and absolute social images. On Vercel the production hostname is used automatically when available. Local previews work without an origin.

## Editing guide

| Change | File |
| --- | --- |
| Header logo, footer logo, favicon and social card | `public/brand/logo.svg`, `white.svg`, `favicon.png`, `social.png` in the same directory |
| Brand paths, agency name, WhatsApp, Facebook and Instagram | `content/site.ts` → `agency` |
| Header order, groups, company labels and shared FAQs | `content/site.ts` → `groups`, `company`, `questions` |
| Service titles, URLs, menu descriptions, hero copy, capability tabs, workflow and FAQs | `content/services.ts` |
| Service-specific handover examples | `content/deliverables.ts` |
| Portfolio and articles | `content/site.ts` → `projects` and `articles` |
| Layouts, homepage sections, collection templates, contact page and footer | `src/render.ts` |
| Fonts, colours, spacing, mobile navigation breakpoint and container widths | `public/style.css` |
| Navigation, tabs and form submission | `public/interaction.js` |
| Build routes, page metadata and sitemap | `scripts/build.ts` |
| Hosting and trailing slash settings | `vercel.json` |

Use a proportion-preserving wordmark and keep the header width token in CSS when replacing logos. Public asset references start at /, so a file at public/brand/example.webp is available as /brand/example.webp.

### Add an approved case study or article

Add an object to the appropriate array in content/site.ts. Set a unique lowercase hyphenated slug, a title, category, summary and sections. A case study should include the brief, Aureon's work and verified results with their reporting window. The optional image and alt fields accept a local image path and its description. Add only imagery cleared for publication. Use the existing Story type for the exact fields.

```ts
{
  slug: 'project-slug',
  title: 'Approved project title',
  category: 'Web Development',
  summary: 'Approved one-paragraph project summary.',
  image: '/work/approved-visual.webp',
  alt: 'Description of the approved visual',
  approved: false,
  sections: [
    ['The brief', 'Approved client context and objective.'],
    ['Our work', 'What Aureon delivered.'],
    ['Verified results', 'Metric, comparison period and measurement source.']
  ]
}
```

Remove image and alt if no visual is available. Change approved to true after sign-off, then rebuild. The build creates the listing card and the new /case-studies/project-slug/ or /marketing-insights/project-slug/ route. Unapproved entries produce neither a card nor a detail URL. The public collections include an appropriate inquiry or service link when they are empty.

### Form delivery

The default action validates the brief and opens **+92 335 4903317** in WhatsApp. The visitor reviews the prefilled message and presses Send inside WhatsApp. Opening the draft is never reported as delivery.

For direct form delivery, set `agency.formEndpoint` in content/site.ts to your chosen public HTTPS form endpoint or a same-origin server route. It receives a JSON POST with name, email, service (display label) and message. Respond with 2xx only after accepting the inquiry. For cross-origin delivery, the receiver must support the browser's CORS preflight. Configure recipient, server-side validation, spam controls and any private provider key on the receiver. Never put a secret in this frontend. Delivery failure leaves the brief available and shows a WhatsApp fallback. Rebuild and send a real test inquiry to your configured recipient before enabling direct delivery.

See HANDOFF.md for the page checklist, verification and outstanding business details. REFERENCE.md records the reference inventory.
