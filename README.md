# Vethan Concepts Limited

A responsive single-page company website built with Next.js App Router and TypeScript.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. For production, run `npm run build` and `npm start`.

## Content and styling

- `app/page.tsx`: company content, brand data, category filters and mobile navigation.
- `app/globals.css`: responsive layout, brand colors and reduced-motion support.
- `app/layout.tsx`: page title, description and social sharing metadata.
- `public/images`: locally stored logo and image assets.

The Say hello and Let's connect buttons open WhatsApp with a prefilled enquiry to +234 704 194 3795. The visitor sends the message in WhatsApp. Direct email and phone links open the corresponding applications. Map links open Google Maps. There is no form submission service or database. Brands without a confirmed website link use an email enquiry link.

## Sources

- Company story, brand names, destination links and offices: https://vethanconcepts.com/
- Science and industry descriptions: https://scientifrika.com/ and https://reliabilityafrica.com/
- Main logo: supplied by the project owner.
- Four portfolio logos: original Vethan website assets.
- Hero photograph: project-provided `public/images/dvcl.PNG`.

## Checks

`npm run build` runs the production compilation, TypeScript check and static page generation. Interactive browser QA requires a connected browser; the current implementation still needs that visual review.
