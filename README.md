# Eumundi Noosa Auto Wreckers - Website (Next.js 14)

Simple, fast website: vehicles for sale, used parts, Ford F-Series section, click-to-call and enquiry forms. No login/signup.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Folder structure

```
app/
  page.js                  Home (hero search, categories, vehicles, parts, brands)
  vehicles/page.js         Vehicle listing + filters
  vehicles/[slug]/page.js  Vehicle detail + enquiry
  parts/page.js            Parts listing + filters
  parts/[slug]/page.js     Part detail + enquiry
  ford-f-series/page.js    Ford F-Series specialist page
  about/ contact/          Info pages
  api/enquiry/route.js     Enquiry form handler
  sitemap.js robots.js     SEO
components/                Header, Footer, Cards, Listing, EnquiryForm
data/
  site.js                  Phone, email, address, hours, social links  <-- EDIT
  vehicles.json            Vehicles for sale                           <-- EDIT
  parts.json               Parts                                       <-- EDIT
  brands.json  categories.json
public/images/             Put photos here, reference as "/images/file.jpg"
```

## Updating cars and parts

1. Open `data/vehicles.json` or `data/parts.json`.
2. Copy an existing entry, change the fields, give it a unique `slug`.
3. Add photos to `public/images/` and list them in `"images": ["/images/my-car-1.jpg"]`.
4. Set `"status": "Sold"` (vehicles) or `"inStock": false` (parts), or delete the entry.
5. Redeploy (e.g. push to Vercel).

The listings included are SAMPLE data. Replace them with real stock.

## Email enquiries

By default enquiries are logged on the server. To get them by email, create `.env.local`:

```
RESEND_API_KEY=your_key
ENQUIRY_TO_EMAIL=you@yourdomain.com.au
ENQUIRY_FROM_EMAIL=Website <enquiries@yourdomain.com.au>
```

## Before going live

- Update `data/site.js` (email, street address, hours, social links, live domain URL).
- Replace sample vehicles/parts and add real photos.

## Images (7 per detail page)

Each vehicle/part detail page shows a 7-image gallery. Real photos in the listing's `"images"` array are used first; any missing slots show generated "Sample image" artwork. Add 7 photos per item to `public/images/` and list them, e.g.
`"images": ["/images/ranger-1.jpg", "/images/ranger-2.jpg", ...]`.

## Brand logos

Make logos are included in `public/brands/` (PNG, named after the make, e.g. `ford.png`). Replace any file with your own (svg/png/webp/jpg). Logos are trademarks of their owners and are used only to identify the makes you supply parts for.

## Hero background slider

The home hero is a full-screen background slider. Drop your own photos into `public/images/hero/` as `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`, `hero-4.jpg` (landscape, 1920x1080+) and they replace the illustrated scenes automatically. Slide text and timing live in `components/HeroSlider.js`.
"# car" 
