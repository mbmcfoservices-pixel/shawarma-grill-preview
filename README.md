# Shawarma and Grill · Temecula, CA (website)

One page, built from one file: **content.js**. That's the only file to touch for routine updates.
The owner's step-by-step guide is in `../Handoff/Owner_Update_Guide.md` (and .pdf).

## Updating (owner)
- **Menu, prices, hours, holiday notice, phone, story:** edit `content.js` on github.com (pencil icon), then Commit changes.
- **Add a menu item with a photo:**
  1. Shrink the photo at **squoosh.app**: Resize width **800** (menu photos) or **1600** (big photos), format **WebP**, quality about **75**, then download. Aim for under 150 KB (menu) / 300 KB (big).
  2. Upload it to `images/menu/` (Add file > Upload files > Commit changes). Simple name, no spaces: `chicken-plate.webp`.
  3. In `content.js`, copy a whole dish block (from `{` to `},`), paste it below, change it:
     ```
     {
       name: "Chicken Shawarma Plate",
       price: "14.50",
       description: "Rice, salad, garlic sauce",
       photo: "images/menu/chicken-plate.webp",
     },
     ```
     No photo? Write `photo: "",` and the dish still looks neat (no empty box).
- **Slideshow / story / top photo:** same squoosh steps, upload to `images/`, then add or change a line under `photos`, `storyPhotos` or `heroPhoto`.
- **Clips:** 15 s max, under 5 MB, upload to `video/`, add a line under `clips`.
- A typo never blanks the page: a red box names the line to fix. Undo via History (guide step E).

## Preview on this computer
From the `Restaurant_Project` folder:
```
python -m http.server 8080 --directory site
```
Then open http://localhost:8080. (Opening index.html directly also works, but the local server matches the live site best.)

## Before going live (builder, once)
1. Replace every `[placeholder]` in `content.js`. In preview, placeholders show highlighted and empty photo spots show warm sample tiles.
2. Set `draft: false`. Fill the three `links` (Yelp, Google, Apple listing pages).
3. Web address: **shawarmaandgrilltemecula.com** (chosen 2026-11-28). Only after the owner confirms he has registered it:
   - set `siteUrl: "https://shawarmaandgrilltemecula.com/",` in `content.js`. That one line turns on the canonical link, Open Graph `og:url`/`og:image` and the schema.org `url`;
   - rename `CNAME.at-launch` to `CNAME` (or enter the domain in GitHub Settings > Pages > Custom domain, which writes the same file). Don't do this earlier: a CNAME file makes the free preview address redirect to a domain that isn't set up yet;
   - DNS records and the HTTPS steps are in `../Handoff/HANDOFF_Checklist.md`, section 3.
4. Remove the `PREVIEW ONLY` robots line from `index.html`. While you're there, check that the fallback `<title>`, description and `og:title` lines match the final name in `content.js`. Facebook, iMessage and similar link previews only read those static lines, not the ones the page builds.
5. Check that name, address and phone match Yelp, Google and Apple exactly. Read `../Side_Notes_Yelp.md`.
6. Test the Restaurant data at search.google.com/test/rich-results (paste the live URL).
7. Colors (only if rebranding): the `:root` block at the top of `styles.css`.

## Built in
- Phone first: big "Call to order" in the hero, phone in the header, menu and footer (written exactly as in content.js everywhere), fixed call bar on phones.
- Quick answers under the hero: Open now / Closed now (restaurant's time zone), today's hours, address, Google Maps / Apple Maps directions, services, payment.
- Menu · Call to order: categories open and close (native `<details>`, keyboard friendly, no framework); first one open; category shortcuts; Open all / Close all; a Call to order button in every category.
- Menu photos: optional per dish, lazy-loaded, fixed size (no layout jump), tap to enlarge (accessible lightbox, Esc closes). A missing photo file shows "File not found" in preview and quietly disappears on the live site.
- Food-first photo slideshow (swipe on phones, arrow buttons and keyboard arrows on desktop).
- Our Story placed right after the quick answers (meet the family before the menu): short paragraphs, an optional line in the family's own words (`storyQuote`), 1-2 captioned photos. `story: []` removes the section and its header/footer links, and the menu moves up with no gap.
- Reviews (optional, removable): only real sentences from the restaurant's own Yelp/Google reviews, word for word, with the owner's OK. `highlight` marks the key phrase without changing any words; a highlight that doesn't match the quote shows the red box. `reviews: []` removes the section. Entries with [placeholders] never show on the live site.
- Light hero: name, "<type of food> in Temecula, CA", the owner's own line on why the food is good, Call to order, with the food photo beside it. One ember band repeats the key line: "All orders are by phone".
- Type: 18px body, nothing under 16px, no all-caps labels. Design notes: ../Design_Review_2026-12-06.md
- Optional muted looping clips, played only while on screen (no autoplay if the visitor turns motion off).
- Hours table with today highlighted; map loads only when tapped (no Google cookies until then); review links go to the real Yelp / Google listings only.
- Search basics: title and description built from name + Temecula, CA; Restaurant schema (hours, address, phone, menu with prices, photos, listings) built from content.js once real info is in.
- Holiday/closure notice bar. Friendly error box for editing mistakes.
- No forms, no ordering, no payments, no tracking, no cookies. Only outside request: Google Fonts (can be self-hosted later if wanted).
