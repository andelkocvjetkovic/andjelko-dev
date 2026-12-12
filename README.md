# andjelko.dev

Personal portfolio of Andjelko Cvjetkovic. Built with [Astro](https://astro.build), deployed on Vercel.

## Structure

- `src/pages/index.astro`: introduction and skills
- `src/pages/work/index.astro`: selected public projects and interactive samples for recruiters at `/work/`
- `src/data/site.ts`: contact details and skill descriptions
- `public/resume/index.html`: resume, web version (andjelko.dev/resume)
- `public/Andjelko-Cvjetkovic-Resume.pdf`: resume PDF

See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for design decisions, animation behavior, validation, and unspecified interactions.

## Commands

| Command        | Action                                  |
| :------------- | :-------------------------------------- |
| `pnpm install` | Install dependencies                    |
| `pnpm dev`     | Dev server at `localhost:4321`          |
| `pnpm build`   | Production build                        |
| `pnpm preview` | Preview the production build            |

## Public files

Everything under `public/` is downloadable. Keep private screens, notes and non-anonymized résumés outside this directory. The four approved public site previews are in `public/images/selected/`. The homepage does not link to `/work/`. Anyone with the URL can open it.

To update the résumés, print `public/resume/index.html` as an A4 PDF with no margins, background graphics on and browser headers off. Copy the same file to all three Product Engineer paths in `public/` so old links stay current.

- `Andjelko-Cvjetkovic-Resume.pdf`
- `Andjelko-Cvjetkovic-Product-Engineer.pdf`
- `andjelko.cvjetkovic-resume.pdf`

Print `applications/Frontend.html` and `applications/AI-UX-case-study.html` separately for the frontend and case study PDFs. Review the PDF text, links and thumbnails before sharing. Replace any previously uploaded copies separately.
