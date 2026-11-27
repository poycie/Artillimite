# Artillimite Portrait Studio website

This folder contains the Next.js website for Artillimite Studio.

## Run the preview

Install Node.js 20.9 or newer and pnpm, then run:

```bash
pnpm install
pnpm dev
```

Open the local address shown in the terminal (usually `http://127.0.0.1:3000`).

## Make a change after publishing

The main page content lives in `app/page.tsx`. Service names are in `app/services/page.tsx`, client work is listed in `app/work/page.tsx`, testimonials are in `app/experience/page.tsx`, and address/social links are in `app/visit/page.tsx`. Photos and logos live in `public/images/`.

After the GitHub repository is connected to Vercel, edit the relevant file in GitHub and commit the change to the main branch. Vercel will build and publish the update automatically. You can check its deployment status in the Vercel project dashboard.
