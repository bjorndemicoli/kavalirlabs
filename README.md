# Kavalir Labs website

Source for [kavalirlabs.com](https://kavalirlabs.com), the website of Kavalir Labs, an AI automation agency based in Malta.

It is a static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), and hosted on Vercel.

## Running it locally

You need Node.js 22.23.4 or later. Run these from the project folder:

| Command           | Action                                         |
| :---------------- | :--------------------------------------------- |
| `npm install`     | Install dependencies                           |
| `npm run dev`     | Start the local dev server at `localhost:4321` |
| `npm run build`   | Build the production site into `dist/`         |
| `npm run preview` | Serve the built site locally to check it       |

## Where things are

```text
src/
├── pages/          One file per page: home, privacy, 404, the blog and the five service pages
├── layouts/        Page shells: Layout (every page), ServicePage and BlogArticle
├── components/     Home page sections, header, footer and cookie banner, plus parts of the blog and service pages
├── content/blog/   Blog articles in Markdown
├── data/           Text and settings shared across pages
├── lib/            Analytics and sharing-image code
├── scripts/inline/ Small scripts placed inside each page so they run before it is first shown
└── styles/         global.css: Tailwind setup, brand colours and fonts. classes.ts: styling several components share
public/             Files served as they are: icons, the sharing image, robots.txt and the demo videos
docs/analytics.md   How analytics and cookie consent are set up and tested
```

## Changing the content

- **Home page:** `src/pages/index.astro` lists the sections in order. Each section's text is in its own file in `src/components/`, except the testimonials, which are in `src/data/testimonials.ts`.
- **Service pages:** the text for each page is in `src/data/services/`. `src/layouts/ServicePage.astro` turns it into a page.
- **Service names and shared links:** `src/data/site.ts` holds the service names and addresses used in the menu and footer, the Calendly booking link, and the WhatsApp, LinkedIn and Facebook addresses.
- **Privacy policy:** `src/pages/privacy.astro`.

## Publishing a blog article

Add a Markdown file under `src/content/blog/`. Use the grants article as a frontmatter example. Give each article a unique, lowercase, hyphen-separated `slug` and use `Kavalir Labs` as the author.

Use the actual first publication date for `publishedAt` and add `updatedAt` when revising an article. Use a quoted ISO 8601 timestamp with an offset or `Z` when the time is verified, such as `2026-11-30T14:20:00+01:00`. Use a quoted `YYYY-MM-DD` value when only the calendar date is known. Start the Markdown body with introductory text and use H2 for major sections. The layout renders the H1 from `title` and builds the table of contents from H2 headings.

Set `draft: true` while editing to exclude the article from routes, the listing and the sitemap. Optional `coverImage` takes an image path relative to the Markdown file. Supply `coverAlt` for an informative cover. Run `npm run build` after setting `draft: false`.

For a generated 1200 × 630 sharing image, set `socialCard.title` and `socialCard.alt`. Add `socialCard.subtitle` and `socialCard.label` when helpful. Keep the image text short enough to read in a social preview. The build outputs `social.png` next to the article and adds its absolute URL to the sharing tags and BlogPosting data. Articles without a generated card use their cover image when available and the site's generic image for sharing otherwise.

## Outside services

- **Formspree** receives the contact form submissions. It is set up in `src/components/Contact.astro`.
- **Calendly** handles consultation bookings.
- **Google Tag Manager and Google Analytics** load only after a visitor accepts analytics cookies. See [docs/analytics.md](docs/analytics.md).

## Security settings

Every page carries a content security policy, set in `astro.config.mjs`. It lists the only places the browser may load scripts, styles and other files from, and the only places it may send data to: the site itself, Formspree and Google's analytics addresses.

- **Adding an outside service:** add its address to the policy in `astro.config.mjs`, or the browser will block it without any visible error on the page.
- **Inline scripts:** put them in `src/scripts/inline/` and include them the way `src/layouts/Layout.astro` does. The policy picks up every file in that folder. An `is:inline` script written straight into a page is not covered and can be blocked. Ordinary `<script>` tags in components are covered automatically.
- **Testing:** the policy is not applied by `npm run dev`. Use `npm run build` and `npm run preview`, and watch the browser console for "Content Security Policy" errors.

`vercel.json` adds three more protective headers to every response.

## Deployment

Pushing to `main` on GitHub publishes the site to production on Vercel, usually within a minute.

`vercel.json` also makes every page address end in a slash and redirects `index.html` addresses to it.

Cloudflare sits in front of Vercel and masks email addresses in the pages it serves, so the live HTML differs slightly from a local build.
