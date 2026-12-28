# Shawarma Grill · Temecula, CA (website)

One page, built from one file: **content.js**. That's the only file to touch for routine updates.
The owner's step-by-step guide is in `../Handoff/Owner_Update_Guide.md` (and .pdf).

## Updating (owner)
- **Menu, prices, hours, daily specials, holiday notice, phone, catering, review links:** edit `content.js` on github.com (pencil icon), then Commit changes.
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
- **Today's special:** one line per day under `specials` (Temecula time; optional `from`/`until` window, e.g. Friday 12:00 to 16:00). Empty `text` = no special that day.
- **Slideshow / story / top photo:** same squoosh steps, upload to `images/`, then add or change a line under `photos`, `storyPhotos` or `heroPhoto`.
- **Clips:** 15 s max, under 5 MB, upload to `video/`, add a line under `clips`.
- A typo never blanks the page: a red box names the line to fix. Undo via History (guide step E).

## Preview on this computer
From the `Restaurant_Project` folder:
```
python -m http.server 8080 --directory site
```
Then open http://localhost:8080. (Opening index.html directly also works, but the local server matches the live site best.)

## Live site
The site went live on 12/28/2026 at https://shawarmagrilltemecula.com. Every change saved to this repository shows on the live site in 1 to 2 minutes.

For future updates:
- **Keep the web address working:** never delete or overwrite the `CNAME` file, and leave `siteUrl` in `content.js` as it is. Keep this repository public: on GitHub's free plan, making it private takes the site offline.
- **Leave `draft: false`** in `content.js`. `draft: true` brings back the preview notice and sample tiles.
- **If the name or main description changes:** also update the `<title>`, description and `og:title` lines in `index.html`. Facebook, iMessage and similar link previews only read those lines, not the ones the page builds.
- **If the name, address, phone or hours change:** update Yelp, Google and Apple too, so they all match.
- **After a big change to the menu or hours:** test the live address at search.google.com/test/rich-results.
- **Colors (only if rebranding):** the `:root` block at the top of `styles.css`.

## Built in
- Phone first: big "Call to order" in the hero, phone in the header, menu and footer (written exactly as in content.js everywhere), fixed call bar on phones.
- Quick answers under the hero: Open now / Closed now (restaurant's time zone), today's hours, address, Google Maps / Apple Maps directions, services, payment.
- Menu · Call to order: categories open and close (native `<details>`, keyboard friendly, no framework); first one open; category shortcuts; Open all / Close all; a Call to order button in every category.
- Menu photos: optional per dish, lazy-loaded, fixed size (no layout jump), tap to enlarge (accessible lightbox, Esc closes). A missing photo file shows "File not found" in preview and quietly disappears on the live site.
- Food-first photo slideshow (swipe on phones, arrow buttons and keyboard arrows on desktop).
- Logo: clean vector rebuild of the window decal in `images/logo/` (icon, icon + name, soft hero backgrounds light/dark, favicons). Header shows the icon; the hero puts the name over the soft logo (`heroBackground: "light" | "dark" | ""`). See `images/logo/README.txt`.
- Today's special: picked by day of week in the restaurant's time zone; optional time window (shows "Today from 12 PM to 4 PM", then "On now, until 4 PM", then hides); empty day hides the box or shows `specialFallback`.
- Menu badges (`badge: "Best seller"`) and two-size prices (`"S 8.99 / L 12.99"`, $ added automatically).
- Catering section (events as tags + Call to order), removable with `intro: ""` (its nav links hide too).
- Reviews: links only, to the restaurant's own Yelp and Google pages. No review text is copied onto the site. Both links empty = section hidden.
- Our Story: currently off (`story: []`); the section and its links stay hidden. A short slogan (`slogan`) appears in the hero, order band and footer instead.
- Hero: name, "<what you serve> in Temecula, CA", slogan, a true line about the food, Call to order; food photo beside it once `heroPhoto` is set. One ember band repeats the key line: "All orders are by phone".
- Type: 18px body, nothing under 16px, no all-caps labels. Design notes: ../Design_Review_2026-12-06.md
- Optional muted looping clips, played only while on screen (no autoplay if the visitor turns motion off).
- Hours table with today highlighted; map loads only when tapped (no Google cookies until then); review links go to the real Yelp / Google listings only.
- Search basics: title "<name> | <what you serve> in Temecula, CA" and description built from content.js; Restaurant schema (hours, address, phone, menu with prices, photos, listings) built from content.js once real info is in.
- Holiday/closure notice bar. Friendly error box for editing mistakes.
- No forms, no ordering, no payments, no tracking, no cookies. Only outside request: Google Fonts (can be self-hosted later if wanted).
