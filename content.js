/*
  ======================================================================
  THIS IS THE ONLY FILE YOU NEED TO EDIT.
  Menu, prices, photos, hours, daily specials, holiday notice, phone,
  catering and links all live here.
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
  draft: false,

  // The restaurant name. Change it here and it changes everywhere on the site.
  name: "Shawarma Grill",

  // A short, friendly line used at the top, in the order band and in the footer.
  // Leave "" for none.
  slogan: "Come in hungry. Leave feeling like family.",

  // ONE line that says why the food is good. Shown at the top of the page.
  tagline: "Chicken and beef shawarma sliced thin off the vertical spit, kabobs grilled on skewers, hummus and pita on the side.",

  // What you serve. The top of the page shows it as "<this> in Temecula, CA". Also given to Google.
  cuisine: "Shawarma, kabobs and wraps",

  // Phone customers call to order. Write it EXACTLY as it appears on Yelp, Google and Apple.
  // Every "Call to order" button on the site uses this one number.
  phone: "(951) 302-0095",

  address: {
    street: "32483 Temecula Pkwy, Ste E117",
    city: "Temecula",
    state: "CA",
    zip: "92592",
  },

  // NOTICE BAR at the very top of the page, for holidays or closures.
  // Example: notice: "Closed Thursday, Nov 26 for Thanksgiving. Back Friday at 11 AM.",
  // To remove it, leave the quotes empty:  notice: "",
  notice: "",

  // The logo picture behind the name at the top of the page: "light", "dark", or "" for none.
  heroBackground: "light",

  // BIG PHOTO at the top of the page (optional). Your best food photo, wide (landscape).
  // Leave src "" to show only the logo background.
  heroPhoto: { src: "", alt: "" },

  // HOURS. 24-hour clock: 11:00 = 11 AM, 13:00 = 1 PM, 21:00 = 9 PM.
  // For a day off write:  { day: "Sunday", closed: true },
  hours: [
    { day: "Monday",    open: "11:00", close: "20:30" },
    { day: "Tuesday",   open: "11:00", close: "20:30" },
    { day: "Wednesday", open: "11:00", close: "20:30" },
    { day: "Thursday",  open: "11:00", close: "20:30" },
    { day: "Friday",    open: "11:00", close: "20:30" },
    { day: "Saturday",  open: "11:00", close: "20:30" },
    { day: "Sunday",    open: "11:00", close: "20:30" },
  ],
  // A short line under the hours (optional). Leave "" for none.
  hoursNote: "",

  // What customers can do. Examples: "Takeout", "Dine-in", "Catering".
  services: ["Takeout", "Dine-in"],

  // Payment methods accepted in person (listed only; the site takes no payments).
  payments: ["Cash", "Card"],

  // ======================  TODAY'S SPECIAL  ======================
  // One line per day. The site shows only TODAY's special (Temecula time)
  // and switches by itself at midnight.
  //
  //   title:  the special's name, e.g. "Wrap Mania Monday". Leave "" for none.
  //   text:   what the deal is, exactly as you honor it. Leave "" for no special that day.
  //   from / until: optional hours, 24-hour clock. Example for 12 PM to 4 PM:
  //                 from: "12:00", until: "16:00",
  //                 Leave both "" if the special runs all day.
  //
  // A day with an empty text shows nothing (or the fallback line below, if you write one).
  specials: [
    { day: "Monday",    title: "Mighty Wrap Monday", text: "Buy 2 wraps, get $5 off.", from: "", until: "" },
    { day: "Tuesday",   title: "", text: "", from: "", until: "" },
    { day: "Wednesday", title: "", text: "", from: "", until: "" },
    { day: "Thursday",  title: "Thunder Thursday", text: "$5 off any kabob.", from: "", until: "" },
    { day: "Friday",    title: "Feast Mode Friday", text: "All kabobs $24.99.", from: "12:00", until: "16:00" },
    { day: "Saturday",  title: "", text: "", from: "", until: "" },
    { day: "Sunday",    title: "", text: "", from: "", until: "" },
  ],
  // Shown on days with no special (optional). Leave "" to hide the section on those days.
  specialFallback: "",

  // ======================  MENU  ======================
  // A friendly line under the "Menu" heading. Leave "" for none.
  menuIntro: "Want chicken on your Greek salad? Shawarma, gyro and chicken on your fries? Just ask when you call, and we'll gladly make it your way. Additional charges may apply for extras and special requests, and we're happy to give you the price before you order.",

  // Slow, faded photos behind the top of the menu (the heading and the buttons).
  // Upload photos to images/slideshow first. Each line is one photo:
  //   src: the photo    small: a smaller copy for phones (optional)
  //   focus: which part to keep in view, e.g. "center 40%" (0% = top, 100% = bottom)
  // Delete the lines between [ and ] to turn the slideshow off.
  menuSlides: [
    { src: "images/slideshow/spits-row.webp", small: "images/slideshow/spits-row-small.webp", focus: "center 45%" },
    { src: "images/slideshow/spit-cutting.webp", small: "images/slideshow/spit-cutting-small.webp", focus: "center 35%" },
    { src: "images/slideshow/spits-close.webp", small: "images/slideshow/spits-close-small.webp", focus: "center 45%" },
  ],

  // Each { ... } block is one dish. To add a dish, copy a whole block from
  // { to }, paste it right below, then change the words.
  //
  //   name:        the dish name
  //   price:       numbers only, no $ sign (the page adds it). Example: "12.50"
  //                Two sizes: "S 8.99 / L 12.99"
  //   description: optional, one short line. Leave "" for none.
  //   badge:       optional label, e.g. "Best seller". Leave it out for none.
  //   photo:       optional. Upload the photo to images/menu first, then write
  //                its name here, e.g. "images/menu/chicken-plate.webp"
  //                Leave "" for no photo: the dish still looks neat.
  //
  // The first section opens by itself. Customers tap the others to open them.
  menu: [
    {
      category: "Entrees",
      note: "Every plate comes with rice, salad, hummus and pita bread.",
      items: [
        { name: "Chicken Shawarma Plate", price: "21.99", description: "Boneless chicken, sliced thin off the vertical spit. With garlic paste.", photo: "images/menu/chicken-shawarma-plate.webp?v=20261228" },
        { name: "Beef Shawarma Plate", price: "23.99", description: "Beef sliced thin off the vertical spit. With tahini paste.", photo: "images/menu/beef-shawarma-plate.webp?v=20261228" },
        { name: "Gyro Plate", price: "22.99", description: "Ground meat cooked on the vertical spit. With tahini paste.", photo: "images/menu/gyro-plate.webp?v=20261229" },
        { name: "Combo Plate", price: "24.99", description: "Can't pick? Choose two: chicken, beef or gyro. With garlic paste.", photo: "images/menu/combo-plate.webp?v=20261228" },
        { name: "Chicken Kabob Plate", price: "24.99", badge: "Best seller", description: "Boneless chicken breast grilled on skewers. With garlic paste.", photo: "images/menu/chicken-kabob-plate.webp?v=20261228" },
        { name: "Beef Kabob Plate", price: "25.99", description: "Boneless beef grilled on skewers. With garlic paste.", photo: "images/menu/beef-kabob-plate.webp?v=20261228" },
        { name: "Beef and Chicken Kabob Plate", price: "25.99", description: "Three pieces of chicken and three pieces of beef, grilled on skewers. With garlic paste.", photo: "images/menu/beef-and-chicken-kabob-plate.webp?v=20261228" },
        { name: "King Kabob", price: "28.99", description: "Three pieces of chicken, three pieces of beef, and one ground beef or ground chicken. With garlic paste.", photo: "images/menu/king-kabob.webp" },
        { name: "Kabob Combo Plate", price: "23.99", description: "Three pieces of chicken kabob and one skewer of ground kabob (kufta), beef or chicken. With tahini sauce.", photo: "images/menu/kabob-combo-plate.webp" },
        { name: "Kufta Kabob Plate", price: "Beef 21.99 / Chicken 20.99", description: "Ground beef or ground chicken, grilled. Or mix and match. With tahini sauce.", photo: "images/menu/kufta-kabob-plate.webp?v=20261228" },
        { name: "Veggie Combo Plate", price: "20.99", description: "Three falafel, three grape leaves, hummus, tabbouleh and salad.", photo: "images/menu/veggie-combo-plate.webp?v=20261229" },
      ],
    },
    {
      category: "Specialty Wraps",
      note: "Make any wrap a combo for $6 more, with a side of fries, rice or hummus.",
      items: [
        { name: "Falafel Wrap", price: "11.99", description: "Falafel (ground chickpeas with parsley) with hummus, tomato, salad, pickles and tahini sauce.", photo: "images/menu/falafel-wrap.webp?v=20261227b" },
        { name: "Chicken Shawarma Wrap", price: "13.99", description: "Boneless chicken sliced thin off the vertical spit, with tomato, pickles and garlic sauce.", photo: "images/menu/chicken-shawarma-wrap.webp?v=20261227" },
        { name: "Beef Shawarma Wrap", price: "15.99", description: "Beef sliced thin off the vertical spit, with tomatoes, onions, pickles and tahini.", photo: "images/menu/beef-shawarma-wrap.webp?v=20261227" },
        { name: "Gyro Wrap", price: "14.99", description: "Gyro meat from the vertical spit, with onions, tomatoes and tzatziki sauce.", photo: "images/menu/gyro-wrap.webp?v=20261227" },
      ],
    },
    {
      category: "Appetizers",
      note: "",
      items: [
        { name: "Hummus", price: "S 6.99 / L 12.99", description: "Chickpeas blended with tahini and lemon. Served with pita bread.", photo: "images/menu/hummus.webp" },
        { name: "Baba Ghanouj", price: "S 6.99 / L 12.99", description: "Baked eggplant blended with tahini, parsley, olive oil and lemon. Served with pita bread.", photo: "images/menu/baba-ghanouj.webp" },
        { name: "Falafel", price: "6 pcs 7.99 / 12 pcs 12.99", description: "Ground chickpeas with parsley and garlic. Served with tahini sauce.", photo: "images/menu/falafel.webp" },
        { name: "Grape Leaves", price: "6 pcs 8.99 / 12 pcs 13.99", description: "Stuffed with rice, tomatoes, onions, olive oil and herbs.", photo: "images/menu/grape-leaves.webp" },
      ],
    },
    {
      category: "Shawarma Fries",
      note: "",
      items: [
        { name: "Chicken Shawarma Fries", price: "20.99", description: "Fries topped with chicken shawarma, chopped onions, tomatoes, pickles and sauce.", photo: "images/menu/chicken-shawarma-fries.webp?v=20261227" },
        { name: "Beef Shawarma Fries", price: "22.99", description: "Fries topped with beef shawarma, chopped onions, tomatoes, pickles and sauce.", photo: "images/menu/beef-shawarma-fries.webp?v=20261228" },
        { name: "Gyro Fries", price: "21.99", description: "Fries topped with gyro meat, chopped onions, tomatoes, pickles and sauce.", photo: "images/menu/gyro-fries.webp?v=20261227" },
      ],
    },
    {
      category: "Salads",
      note: "Add any meat for $6 more.",
      items: [
        { name: "Greek Salad", price: "11.99", description: "Mixed greens, tomatoes, cucumber, onions and feta cheese.", photo: "images/menu/greek-salad.webp?v=20261227" },
        { name: "Fattoush Salad", price: "10.99", description: "Mixed greens, tomatoes, cucumber, onions and parsley, topped with toasted pita bread.", photo: "images/menu/fattoush-salad.webp?v=20261227" },
        { name: "Tabbouleh Salad", price: "S 8.99 / L 12.99", description: "Chopped parsley, diced tomatoes, sliced onions, lemon, wheat and olive oil.", photo: "images/menu/tabbouleh-salad.webp?v=20261227" },
        { name: "Cucumber Salad", price: "S 8.99 / L 12.99", description: "Chopped cucumber with yogurt and garlic.", photo: "images/menu/cucumber-salad.webp?v=20261227" },
      ],
    },
    {
      category: "Homemade",
      note: "",
      items: [
        { name: "Red Lentil Soup", price: "6.99", description: "", photo: "images/menu/red-lentil-soup.webp?v=20261227" },
        { name: "Spinach Pie", price: "3.99", description: "", photo: "images/menu/spinach-pie.webp?v=20261227" },
        { name: "Oregano Bread", price: "4.99", description: "", photo: "images/menu/oregano-bread.webp" },
        { name: "Kobeh", price: "2 pieces 6.99", description: "Bulgur stuffed with seasoned ground beef.", photo: "images/menu/kobeh.webp" },
      ],
    },
    {
      category: "Hummus Heaven",
      note: "",
      items: [
        { name: "Hummus & Beef", price: "17.99", description: "", photo: "images/menu/hummus-and-beef.webp" },
        { name: "Hummus & Chicken", price: "16.99", description: "", photo: "images/menu/hummus-and-chicken.webp" },
      ],
    },
    {
      category: "Dessert",
      note: "",
      items: [
        { name: "Baklava", price: "4.99", description: "", photo: "images/menu/baklava.webp?v=20261227" },
      ],
    },
    {
      category: "Sides and Drinks",
      note: "",
      items: [
        { name: "Fries", price: "5.99", description: "", photo: "images/menu/fries.webp" },
        { name: "Fountain Drink", price: "3.99", description: "", photo: "" },
        { name: "Pita Bread", price: "1.25/ea", description: "", photo: "images/menu/pita-bread.webp" },
      ],
    },
  ],
  menuNote: "Prices can change. Please call to confirm.",

  // ======================  CATERING  ======================
  // To HIDE this section, leave intro empty:  intro: "",
  catering: {
    title: "Catering",
    intro: "Feeding a crowd? Let us be a part of your next event.",
    events: ["Birthdays", "Corporate events", "Weddings", "Other events"],
    note: "Call to talk about your date, how many people, and what you'd like to serve.",
    // Photo behind this box (it is darkened so the words stay easy to read). Leave "" for a plain dark box.
    photo: "images/catering.webp",
  },

  // OUR STORY (not used right now). To show it, write short paragraphs, e.g.
  //   story: ["First paragraph.", "Second paragraph."],
  // Leave it empty and the section and its links stay hidden:  story: [],
  story: [],
  storyQuote: "",
  storyQuoteBy: "",
  storyPhotos: [],

  // PHOTOS. Upload to images/ first, then add a line. Your own photos only.
  // caption: the dish or moment in a few words, shown under the photo. Leave "" for none.
  // Example: { src: "images/kabob-plate.webp", alt: "Chicken kabob plate with rice and hummus", caption: "Chicken Kabob Plate" },
  photos: [
  ],

  // CLIPS (15 seconds or less, they play silently): upload into the "video" folder first.
  // Example: { src: "video/grill.mp4", label: "Chicken on the spit" },
  // Leave the list empty to hide the video section. Add a line and it comes back.
  clips: [
  ],

  // YELP AWARD, shown right above the review buttons. New award? Add the year to the heading.
  // To HIDE it, leave the heading empty:  heading: "",
  yelpAward: {
    heading: "People Love Us on Yelp: 2023, 2025 and 2026 award recipient",
    text: "Thank you, Temecula. Your reviews made this happen.",
  },

  // LISTING LINKS (the restaurant's own pages on Yelp, Google and Apple Maps).
  // The reviews section links to Yelp and Google. Paste each link once the listing is confirmed.
  // Leave "" to hide a link.
  links: {
    yelp: "https://www.yelp.com/biz/shawarma-grill-temecula#reviews",
    google: "https://search.google.com/local/reviews?placeid=ChIJp7LEIdl_24ARrB4bdB7Nmk8",
    apple: "",
  },

  // Social pages (optional).
  // Example: { label: "Instagram", url: "https://instagram.com/yourpage" },
  social: [
  ],

  // The site's web address. Leave "" until the owner has REGISTERED it. Then write:
  //   siteUrl: "https://shawarmagrilltemecula.com/",
  // This one line turns on the canonical link, link previews and Google's "url".
  siteUrl: "https://shawarmagrilltemecula.com/",

  // The restaurant's time zone, used for "Open now" and today's special. Rarely changes.
  timezone: "America/Los_Angeles",
};
