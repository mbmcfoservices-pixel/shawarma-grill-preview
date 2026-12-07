PHOTOS GO IN THIS FOLDER. Menu photos go in the "menu" folder inside it.

Before uploading, shrink each photo so the page stays fast:
  - Open https://squoosh.app (free, works in the browser), drop the photo in.
  - Turn on Resize: width 1600 for big photos (top photo, slideshow, story),
    width 800 for menu photos.
  - Compress: WebP, quality about 75. Then download.
  - Aim for under 300 KB (big photos) or 150 KB (menu photos).
  - iPhone photos (HEIC): squoosh opens them in Safari; otherwise
    Settings > Camera > Formats > "Most Compatible", or share as JPEG first.

Use simple file names with no spaces: hero.webp, mixed-grill.webp

Then add or change a line in content.js:
  heroPhoto:   { src: "images/hero.webp", alt: "Describe the photo" },
  photos:      { src: "images/mixed-grill.webp", alt: "Mixed grill plate with rice" },
  storyPhotos: { src: "images/family.webp", alt: "Describe the photo" },
