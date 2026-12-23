# Purple Trope website

The Purple Trope website, built with [Astro](https://astro.build) and a little React. All text and images live in this repository. There is no CMS and there are no environment variables to set.

## Getting started

You need Node.js 20.18 or newer.

```bash
npm install
npm run dev
```

The site runs at <http://localhost:4321>. `npm run build` creates the finished site in `dist/`, and `npm run preview` serves that build.

## Changing the content

| Page | Text | Images |
| --- | --- | --- |
| Home | `src/data/home.ts`, `src/pages/index.astro`, `src/components/home/` | `src/assets/home/` |
| Work | `src/data/work.ts`, `src/pages/work.astro` | `src/assets/work/` |
| Gather | `src/data/gather.ts` | `src/assets/gather/` |
| Shop and its category pages | `src/data/shop.ts` | `src/assets/shop/` |
| Info | `src/pages/info.astro` | none |
| Contact | `src/pages/contact.astro` | none |
| Menu and footer | `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/home/HomeFooter.astro` | none |

To add a picture, put the file in the matching `src/assets` folder, import it at the top of the data file, and add an entry to the list. Astro resizes and compresses it during the build.

`/blog` redirects to `/gather`, which replaced it.
