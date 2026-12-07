/*
  ======================================================================
  THIS IS THE ONLY FILE YOU NEED TO EDIT.
  Menu, prices, photos, hours, holiday notice, phone, story and links
  all live here.
  ======================================================================

  THREE RULES THAT KEEP THE PAGE WORKING
    1. Only change the words BETWEEN the "quotation marks". Keep the quotes.
    2. Every line that holds a value ends with a comma ,
    3. To add something, copy a whole block that already works, paste it
       right below, then change the words.

  If you make a mistake, the page shows a red box saying so, and nothing
  is lost. Undo your last change (see the Owner Update Guide, step E).

  Lines starting with // are notes for you. The page ignores them.
  Anything in [square brackets] is a placeholder still waiting for real info.
*/
window.RESTAURANT = {

  // true = preview mode (empty spots show sample boxes). false = live site.
  draft: true,

  name: "Shawarma and Grill",
  // ONE line, in your own words, that says why your food is good. Be specific:
  // name a dish, a recipe, how it's cooked. Shown big at the top of the page.
  tagline: "[Why your food is good, in your words: a dish, a recipe, how it's cooked]",

  // Type of food. The top of the page shows it as "<type of food> in Temecula, CA".
  // Example: "Middle Eastern food",   Also given to Google.
  cuisine: "[Type of food]",

  // Phone customers call to order. Write it EXACTLY as it appears on Yelp, Google and Apple.
  // The page shows it the same way everywhere.
  phone: "[Phone number]",

  address: {
    street: "[Street address]",
    city: "Temecula",
    state: "CA",
    zip: "[ZIP]",
  },

  // NOTICE BAR at the very top of the page, for holidays or closures.
  // Example: notice: "Closed Thursday, Nov 26 for Thanksgiving. Back Friday at 11 AM.",
  // To remove it, leave the quotes empty:  notice: "",
  notice: "Preview draft: sample content. Real menu, photos and hours coming soon.",

  // BIG PHOTO at the top of the page. Your best food photo, wide (landscape) if you have one.
  heroPhoto: { src: "[images/hero.webp]", alt: "[Describe the photo]" },

  // HOURS. 24-hour clock: 11:00 = 11 AM, 13:00 = 1 PM, 21:00 = 9 PM.
  // For a day off write:  { day: "Sunday", closed: true },
  hours: [
    { day: "Monday",    open: "[11:00]", close: "[21:00]" },
    { day: "Tuesday",   open: "[11:00]", close: "[21:00]" },
    { day: "Wednesday", open: "[11:00]", close: "[21:00]" },
    { day: "Thursday",  open: "[11:00]", close: "[21:00]" },
    { day: "Friday",    open: "[11:00]", close: "[21:00]" },
    { day: "Saturday",  open: "[11:00]", close: "[21:00]" },
    { day: "Sunday",    open: "[11:00]", close: "[21:00]" },
  ],
  // A short line under the hours (optional). Leave "" for none.
  hoursNote: "",

  // What customers can do. Examples: "Takeout", "Dine-in", "Catering".
  services: ["[Takeout]", "[Dine-in]", "[Catering]"],

  // Payment methods accepted in person (listed only; the site takes no payments).
  payments: ["[Cash]", "[Card]"],

  // ======================  MENU  ======================
  // Each { ... } block is one dish. To add a dish, copy a whole block from
  // { to }, paste it right below, then change the words.
  //
  //   name:        the dish name
  //   price:       numbers only, no $ sign (the page adds it). Example: "12.50"
  //                Words also work: "Market price"
  //   description: optional, one short line. Leave "" for none.
  //   photo:       optional. Upload the photo to images/menu first, then write
  //                its name here, e.g. "images/menu/chicken-plate.webp"
  //                Leave "" for no photo: the dish still looks neat.
  //
  // The first section opens by itself. Customers tap the others to open them.
  menu: [
    {
      category: "[Category, e.g. Plates]",
      note: "[Optional line, e.g. served with rice and salad]",
      items: [
        {
          name: "[Item name]",
          price: "[0.00]",
          description: "[Short description, one line]",
          photo: "[images/menu/item-1.webp]",
        },
        {
          name: "[Item name]",
          price: "[0.00]",
          description: "[Short description, one line]",
          photo: "[images/menu/item-2.webp]",
        },
        {
          name: "[Item name]",
          price: "[0.00]",
          description: "",
          photo: "",
        },
      ],
    },
    {
      category: "[Category, e.g. Wraps]",
      note: "",
      items: [
        {
          name: "[Item name]",
          price: "[0.00]",
          description: "[Short description, one line]",
          photo: "[images/menu/item-3.webp]",
        },
        {
          name: "[Item name]",
          price: "[0.00]",
          description: "[Short description, one line]",
          photo: "",
        },
      ],
    },
    {
      category: "[Category, e.g. Sides]",
      note: "",
      items: [
        { name: "[Item name]", price: "[0.00]", description: "", photo: "" },
        { name: "[Item name]", price: "[0.00]", description: "", photo: "" },
      ],
    },
    {
      category: "[Category, e.g. Drinks]",
      note: "",
      items: [
        { name: "[Item name]", price: "[0.00]", description: "", photo: "" },
      ],
    },
  ],
  menuNote: "[Prices and availability may change. Call to confirm.]",

  // OUR STORY: the family, in your own words. Short paragraphs (2 or 3 sentences each).
  // Specific details work best: where the recipes come from, why you opened here.
  // To HIDE the whole section (and its links at the top and bottom), leave it empty:  story: [],
  story: [],
  // One line in your own words, shown big under the story (optional). Leave "" for none.
  storyQuote: "[One line in your own words, for example about a recipe or a person]",
  storyQuoteBy: "[Who said it, e.g. a first name]",
  // One or two REAL family or restaurant photos. Upload to images/ first.
  // caption: a few words under the photo saying who or what it is. Leave "" for none.
  storyPhotos: [
    { src: "[images/story-1.webp]", alt: "[Describe the photo]", caption: "[Who is in the photo]" },
    { src: "[images/story-2.webp]", alt: "[Describe the photo]", caption: "[What it shows]" },
  ],

  // REVIEWS: ONLY real sentences from your own Yelp or Google reviews, and only if you agree.
  // Copy ONE sentence word for word. Never change the words.
  // highlight: the key phrase, copied EXACTLY from that sentence. It gets marked in yellow.
  // To HIDE this section, leave it empty:  reviews: [],
  // Example: { quote: "...", highlight: "...", name: "Maria G.", source: "Yelp" },
  reviews: [
    { quote: "[One sentence copied word for word from a real review]", highlight: "", name: "[First name as shown]", source: "[Yelp or Google]" },
    { quote: "[One sentence copied word for word from a real review]", highlight: "", name: "[First name as shown]", source: "[Yelp or Google]" },
    { quote: "[One sentence copied word for word from a real review]", highlight: "", name: "[First name as shown]", source: "[Yelp or Google]" },
  ],

  // PHOTOS. Upload to images/ first, then add a line. Your own photos only.
  // caption: the dish or moment in a few words, shown under the photo. Leave "" for none.
  // Example: { src: "images/mixed-plate.webp", alt: "Mixed grill plate with rice", caption: "Mixed grill plate" },
  photos: [
    { src: "[images/gallery-1.webp]", alt: "[Describe the photo]", caption: "[Dish name]" },
    { src: "[images/gallery-2.webp]", alt: "[Describe the photo]", caption: "[Dish name]" },
    { src: "[images/gallery-3.webp]", alt: "[Describe the photo]", caption: "[Dish name]" },
    { src: "[images/gallery-4.webp]", alt: "[Describe the photo]", caption: "[Dish name]" },
    { src: "[images/gallery-5.webp]", alt: "[Describe the photo]", caption: "[Dish name]" },
  ],

  // CLIPS (15 seconds or less, they play silently): upload into the "video" folder first.
  // Example: { src: "video/grill.mp4", label: "Chicken on the spit" },
  // Leave the list empty to hide this section.
  clips: [
  ],

  // LISTING LINKS (the restaurant's own pages on Yelp, Google and Apple Maps).
  // Leave "" until each listing is claimed and confirmed. Reviews link to these.
  links: {
    yelp: "",
    google: "",
    apple: "",
  },

  // Social pages (optional).
  // Example: { label: "Instagram", url: "https://instagram.com/yourpage" },
  social: [
  ],

  // The site's web address. Leave "" until the owner has REGISTERED it. Then write:
  //   siteUrl: "https://shawarmaandgrilltemecula.com/",
  // This one line turns on the canonical link, link previews and Google's "url".
  siteUrl: "",

  // The restaurant's time zone, used for "Open now / Closed now". Rarely changes.
  timezone: "America/Los_Angeles",
};
