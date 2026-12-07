# Bitova-Himia.com

Static B2B catalogue site for Агро Експорт-Импорт ООД (Grupa INCO importer for Bulgaria).
Built with Next.js (Pages Router) and exported to plain HTML. The result is uploaded to cPanel. No Node.js server runs in production.

## Quick reference

| I want to… | Edit |
|---|---|
| Change phone, email, address, analytics IDs, menu | `config/site.ts` |
| Add / edit / remove a product | `data/products.json` |
| Add a brand, reorder brands, change brand texts | `data/categories.json` |
| Change page text | `pages/*.tsx` |
| Change colours / fonts | `styles/globals.css` |

## First-time setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Create `.env.local` in the project folder with the EmailJS keys. Without these keys the contact forms do not send.

   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
   ```

## Making a change

```bash
npm run dev        # preview at http://localhost:3000 while you edit
npm test           # checks products.json for typos, duplicate slugs, unknown categories
npm run release    # builds the site and creates site.zip
```

## Publishing to cPanel

1. Run `npm run release`.
2. In cPanel, open **File Manager → public_html**.
3. Delete the old site files, but keep anything that is not part of the site (for example `.well-known`, `cgi-bin`).
4. Upload `site.zip`, right-click it, choose **Extract**, then delete `site.zip`.

The build includes an `.htaccess`. It makes `/about` serve `about.html`, shows the custom 404 page, and turns on caching and compression.
If `public_html` already has an `.htaccess` with other rules (for example from cPanel's "Force HTTPS"), copy those rules into the new one.

## Products

Each product in `data/products.json` looks like this. Only the first six fields are required:

```jsonc
{
  "id": "63",                         // unique
  "slug": "ludwik-novo-ime-500ml",    // the URL: /products/ludwik-novo-ime-500ml (lowercase latin, numbers, dashes)
  "name": "Течност за съдове - 500 мл",
  "category": "Ludwik",               // must match a name in data/categories.json
  "description": "Text...\n\n**Предимства:**\n- едно\n- друго",
  "imageUrl": "https://res.cloudinary.com/.../image.png",

  "shortDescription": "Shown on the product card",
  "seoTitle": "...", "seoDescription": "...",
  "brand": "Ludwik (Grupa INCO)",
  "keyBenefits": ["..."], "features": ["..."],
  "usageInstructions": "...",
  "safetyDataSheetUrl": "https://...pdf",
  "price": "3 евро с ДДС", "priceNote": "...", "priceNoteExtra": "...",
  "featured": true                    // show this one on the home page for its category
}
```

The `description` field understands `**bold**`, `- ` bullet lists, and blank lines between paragraphs.
`marketingDescription`, `targetClients` and `metaKeywords` are kept in the data for reference but are not shown on the site.

Images are hosted on Cloudinary. The site asks Cloudinary for resized WebP/AVIF copies automatically (`lib/cloudinaryLoader.ts`).

## Brands (data/categories.json)

Every brand gets its own page at `/brands/<slug>`, e.g. `/brands/ludwik`. These pages are what people find when they search for "Ludwik на едро".

```jsonc
{
  "name": "Ludwik",                       // must match "category" in products.json
  "slug": "ludwik",
  "description": "One or two sentences, shown on the catalog and the brand page.",
  "seoTitle": "Ludwik на едро | Официален вносител на Grupa INCO",   // max 60 characters
  "seoDescription": "...",                // max 160 characters
  "intro": ""                             // longer text for the brand page (see below)
}
```

**The most useful SEO task:** fill in `intro` for each brand with 150–300 words of your own text. Cover who the brand is for, its main product types, packaging sizes and why a shop should stock it. The format is the same as product descriptions.

## SEO checklist

The code already handles:
- unique titles and descriptions
- canonical URLs
- the sitemap
- structured data: Organization, breadcrumbs, and Product for items with a price
- the share image in `public/og-image.png`
- internal links between products and brands

After each upload:
1. Run `npm test`. It fails if a brand's search title or description is too long.
2. In [Google Search Console](https://search.google.com/search-console), open **Sitemaps** and resubmit `https://bitova-himia.com/sitemap.xml`. Check **Pages** for errors.
3. Check one product page with a price at https://search.google.com/test/rich-results.

## Project layout

```
config/site.ts        business details, analytics IDs, navigation
data/                 products.json, categories.json
lib/products.ts       reads the data for pages
lib/markdown.tsx      renders product descriptions
lib/email.ts          EmailJS
components/           Header, Footer, Seo, EmailForm, ProductCard, CookieBanner, Analytics
pages/                one file per page; products/[slug].tsx and brands/[slug].tsx make the product and brand pages
lib/schema.ts         structured data (JSON-LD) for Google
public/.htaccess      Apache rules, copied into the build
scripts/package.mjs   zips ./out into site.zip
```

Google Tag Manager and ShinyStat load only after the visitor accepts cookies. The Inter font is bundled with the site, so the browser makes no request to Google Fonts.
