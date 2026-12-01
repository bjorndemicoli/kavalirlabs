# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Publishing a blog article

Add a Markdown file under `src/content/blog/`. Use the grants article as a frontmatter example. Give each article a unique, lowercase, hyphen-separated `slug` and use `Kavalir Labs` as the author.

Use the actual first publication date for `publishedAt` and add `updatedAt` when revising an article. Use a quoted ISO 8601 timestamp with an offset or `Z` when the time is verified, such as `2026-11-30T14:20:00+01:00`. Use a quoted `YYYY-MM-DD` value when only the calendar date is known. Start the Markdown body with introductory text and use H2 for major sections. The layout renders the H1 from `title` and builds the table of contents from H2 headings.

Set `draft: true` while editing to exclude the article from routes, the listing and the sitemap. Optional `coverImage` takes an image path relative to the Markdown file. Supply `coverAlt` for an informative cover. Run `npm run build` after setting `draft: false`.

For a generated 1200 × 630 sharing image, set `socialCard.title` and `socialCard.alt`. Add `socialCard.subtitle` and `socialCard.label` when helpful. Keep the image text short enough to read in a social preview. The build outputs `social.png` next to the article and adds its absolute URL to the sharing tags and BlogPosting data. Articles without a generated card use their cover image when available and the site's generic image for sharing otherwise.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
