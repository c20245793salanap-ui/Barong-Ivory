# Taal Heritage Town

A cultural heritage and visitor guide to Taal, Batangas, Philippines, focused on historic
architecture, religious heritage, local craft traditions, and community celebrations. This is an
independent educational guide, not an official municipal tourism service.

## Cultural approach

The site treats heritage as both place and living practice. It introduces Taal’s basilica,
ancestral houses, museums, and devotional sites, and discusses Batangas balisong craft and
traditional barong embroidery without weapon instructions, sales, or product listings.

Dates, operating hours, access arrangements, and local transportation details can change. Verify
them with the relevant local office, parish, site, or event organizer before traveling. Festival
entries distinguish Taal-specific observances from the nearby Balayan celebration.

## Technology

- Astro with native `.astro` components and file-based routing
- Tailwind CSS v4 through its Vite plugin and `@theme` design tokens
- GSAP and ScrollTrigger for reduced-motion-aware page and scroll reveals
- Vercel adapter for the optional server-rendered contact endpoint
- Resend for optional email delivery
- Local, bundled Playfair Display and DM Sans variable fonts
- CSS custom properties, semantic HTML, and localStorage theme preference

## Features

- Responsive home, landmarks, festivals, and visitor-guide pages
- Reusable header, footer, page header, section, landmark, festival, and contact form components
- Landmark and cultural calendar content maintained in `src/data/`
- Persistent light/dark theme that follows the system preference on first visit
- Accessible mobile navigation, visible focus states, and reduced-motion support
- Scroll-triggered transitions and a page progress indicator
- A tourism inquiry form with client-side required-field and email validation
- A Resend endpoint with server-side validation, a honeypot, bounded fields, and truthful delivery status
- A responsive, keyboard-accessible photo gallery with a native lightbox
- Locally stored, high-resolution photographs with visible photographer/license attribution
- Explicit no-photo notes rather than unrelated or unverified substitutions

Email delivery is optional; the main branch includes the Vercel endpoint, which reports clearly
when the Resend service is not configured.

## Project structure

```text
src/
├── components/
│   ├── ContactForm.astro
│   ├── FestivalCard.astro
│   ├── Footer.astro
│   ├── Header.astro
│   ├── LandmarkCard.astro
│   ├── PageHeader.astro
│   ├── PhotoGallery.astro
│   └── Section.astro
├── data/
│   ├── festivals.js
│   ├── gallery.js
│   └── landmarks.js
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── api/
│   │   └── contact.js
│   ├── error.astro
│   ├── festivals.astro
│   ├── index.astro
│   ├── landmarks.astro
│   ├── thanks.astro
│   └── visit.astro
├── scripts/
│   └── animations.js
└── styles/
    └── global.css
```

## Local development

Requirements: Node.js `>=22.23.4` and npm.

```sh
npm install
npm run dev
```

Astro prints the local development URL (normally `http://localhost:4321`).

```sh
npm run build
npm run preview
```

The content pages are prerendered to `dist/`; the contact endpoint runs on demand through the
Vercel adapter.

## Resend email

Email delivery is optional. If credentials are absent or Resend rejects the request, the endpoint
reports that the inquiry was not sent; it never returns a success-shaped fallback.

1. Copy `.env.example` to `.env`.
2. Set `RESEND_API_KEY` to a Resend API key.
3. Set `CONTACT_FROM_EMAIL` to a sender address verified for your Resend account.
4. Set `CONTACT_TO_EMAIL` to the inbox that should receive inquiries.
5. Restart the dev server and test the form. The success page is shown only after Resend accepts
   the request.

Never commit `.env` or paste a real API key into source control. For Vercel, add all three values
in **Project Settings → Environment Variables** for the relevant deployment environments, then
redeploy. The example sender/inbox values are placeholders and must be replaced.

## Deploy to Vercel

1. Push the project to a GitHub repository you control.
2. Import that repository in Vercel and keep the Astro framework preset.
3. Set the project root to this folder if the repository contains other folders.
4. Add the Resend variables in **Project Settings → Environment Variables**.
5. Deploy and test `/`, `/landmarks`, `/festivals`, `/visit`, and `/api/contact`.

The repository and live deployment URLs are intentionally left as placeholders until the owner
creates them:

- GitHub repository: `https://github.com/<your-account>/<your-repository>`
- Vercel deployment: `https://<your-project>.vercel.app`

## Cultural and image references

Place names and basic visitor context were checked against the local tourism site’s
[Places to Visit](https://taal.ph/places-to-visit/) page. The tourism office’s current public
address/hours and current-year event programs were not independently confirmed; the site says so
rather than guessing. Please verify events, transport, and site access locally before a visit.

Photographs are from Wikimedia Commons and are attributed on the pages. Original file pages and
licenses:

- Taal Basilica hero — ImaheNiNiño1989, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Minor_Basilica_of_Saint_Martin_of_Tours_or_Taal_Basilica_85M7766.jpg)
- Additional Taal Basilica view — ImaheNiNiño1989, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Minor_Basilica_of_Saint_Martin_of_Tours_or_Taal_Basilica_85M7772.jpg)
- Basilica of Taal-front — Cesarcambay, [CC BY 3.0](https://commons.wikimedia.org/wiki/File:Basilica_of_Taal-front.JPG)
- Basilica bell — Ralff Nestor Nacor, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Taal_Basilica_Heritage_Bell,_Batangas,_May_2026.jpg)
- Marcela Agoncillo Museum — Patrickroque01, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Marcela_Agoncillo_Museum_(Calle_Marcela_Agoncillo,_Taal,_Batangas;_11-02-2024).jpg)
- Villavicencio Wedding Gift House — Eric Jam, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Villavicencio_Wedding_Gift_House1.JPG)
- Ancestral House in Taal — Elmer B. Domingo, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Ancestral_House_in_Taal,_Batangas.jpg)
- Ylagan–de la Rosa Ancestral House, facade and entrance — Ramon FVelasquez, [CC BY-SA 3.0](https://commons.wikimedia.org/wiki/Category:Ylagan%E2%80%93de_la_Rosa_Ancestral_House)
- Galleria Taal facade — Ralff Nestor Nacor, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Galleria_Taal,_Batangas,_May_2026.jpg)
- Galleria Taal camera photographs — Markadan, [CC BY 4.0](https://commons.wikimedia.org/wiki/Category:Galleria_Taal)
- Our Lady of Caysasay Church — Ralff Nestor Nacor, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Our_Lady_of_Caysasay_Church,_Taal,_Batangas.jpg)
- San Lorenzo Ruiz Steps — Ralff Nestor Nacor, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:San_Lorenzo_Ruiz_Steps,_Taal,_Batangas_(March_2020).jpg)
- Burdang Taal hand-embroidery photographs — P1898, [CC BY 4.0](https://commons.wikimedia.org/wiki/Category:Bordado_de_Apolonia)

No verified, openly licensed event photograph was found for El Pasubat or a Taal-area balisong
artisan, so those subjects are described without implying unrelated imagery is authentic coverage.
Museum photos are omitted where a verified image of the named site could not be found.
