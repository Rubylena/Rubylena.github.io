# Grace Effiong's portfolio

Live at [graceeffiong.me](https://graceeffiong.me/). Built with Next.js, TypeScript and Tailwind CSS, and hosted on Netlify.

## Run it locally

Needs Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Before pushing, run `npm run check` (types, lint and formatting) and `npm run build`.

## Update the content

| To change                   | Edit                     |
| --------------------------- | ------------------------ |
| Work history and skills     | `src/data/resume.ts`     |
| Projects                    | `src/data/projects.ts`   |
| Talks, events and mentoring | `src/data/community.ts`  |
| CV, email and social links  | `src/data/site.ts`       |
| Bio                         | `src/app/about/page.tsx` |

The contact form sends through [EmailJS](https://www.emailjs.com/) from the browser. Its public key is meant to be visible.

## License

The design is based on a Tailwind UI template. See [LICENSE.md](LICENSE.md).
