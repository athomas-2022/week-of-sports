/* =======================================================================
   WEEK OF SPORTS — SITE CONFIG
   -----------------------------------------------------------------------
   This is the ONLY file you edit for normal updates.
   • Change dates, totals, prices, text, colors → edit below.
   • Swap the logo / shirt / crest → drop your new image into /assets with
     the same file name (or change the path). Transparent PNGs look best.
   • Feature your fundraising video in the "Watch our story" popup →
     upload it to YouTube/Vimeo and paste the link into heroVideoUrl.
   • The looping hero background uses assets/hero.mp4 (already optimized).
   ======================================================================= */
window.WOS = {

  /* ---------- the event ----------
     NOTE: the "Add all dates to calendar" button does NOT read this file. All eleven
     dates (shirt sales, gift baskets, gear pickup, spirit week, game day) live in
     Website/week-of-sports.ics. Ask me to change them and I'll regenerate that file. */
  year:      "26-27",
  gameDay:   "2027-01-09T12:00:00",       /* game day — January 9, 2027, noon (blank = "coming soon"). Drives the countdown and the "Saturday · game day" label, NOT the calendar file. */
  location:  "Liberty-Benton High School",
  mapsQuery: "Liberty-Benton High School, Findlay, OH",
  contactEmail: "info@weekofsports.com",
  instagramUrl: "https://www.instagram.com/weekofsports",
  facebookUrl:  "https://www.facebook.com/profile.php?id=61595107397935",   /* the Week of Sports Page (made 2026-10-17). Once its username is set, this can become "https://www.facebook.com/weekofsports" */

  /* ---------- analytics ----------
     Paste your Cloudflare Web Analytics token here to turn on analytics
     site-wide (Cloudflare dashboard → Analytics & Logs → Web Analytics →
     Add a site → copy the token). Leave blank to keep it off. */
  cfBeaconToken: "93fc09c9d47348b2adbec53439e8ab56",

  /* ---------- giving ---------- */
  venmoHandle:     "AndrewThomas24",      /* real — venmo.com/u/AndrewThomas24 */
  fundraisingGoal: 0,                     /* set the $ goal when known (0 = challenge "coming soon") */
  raisedTotal:     0,                     /* update during the campaign */
  donationFormUrl: "/assets/sponsor-form.pdf",  /* the branded donation/sponsor form PDF (same file the sponsors-section button downloads) */
  scholarshipUrl:  "https://www.community-foundation.com/scholarships/andrew-walker-memorial-scholarship",   /* real scholarship page */
  giveWays: [
    { title: "Donate directly", text: "Give straight to the scholarship fund by Venmo or our donation form." },
    { title: "Come to game day", text: "Raffles, concessions, and the kickoff event all add in." },
    { title: "Buy the gear",     text: "Every shirt and hoodie sold turns profit into scholarship dollars." },
    { title: "Spirit week",      text: "Drop spare change in the jar outside your school's office during the donation challenge." }
  ],

  /* ---------- donation challenge (bump amounts during the week) ---------- */
  divisions: [
    { name: "High school",   tagline: "Go Eagles",       amount: 2450, color: "royal" },
    { name: "Middle school", tagline: "Rising up",        amount: 1820, color: "blue"  },
    { name: "Elementary",    tagline: "Tiny but mighty",  amount: 1310, color: "sky"   }
  ],

  /* ---------- LIVE leaderboard (optional — turns the challenge into a live scoreboard) ----------
     Update the school-vs-school totals from your PHONE and the website refreshes itself.
     One-time setup:
       1. In your Google Sheet, add a tab with two columns and a header row:
              Division      | Amount
              High school   | 2450
              Middle school | 1820
              Elementary    | 1310
       2. File -> Share -> Publish to web -> choose that tab -> format "Comma-separated values (.csv)" -> Publish.
       3. Copy the link it gives you and paste it below as csvUrl (in quotes).
     Then during the week just edit the Amount cells (the Google Sheets phone app works great) —
     the leaderboard updates every ~45 seconds on its own, with a live "updated just now" stamp.
     Leave csvUrl blank ("") to keep the static amounts above / the "coming soon" state. */
  /* EASIEST WAY (set up 2026-11-16): type each day's jar count for each school into the
     "Total raised" tab at weekofsports.com/orders (pick "Donation challenge"). The race and a
     day-by-day table update here by themselves, starting at startsAt. Only the school totals
     are public; nothing else from that tab is. To peek before then: weekofsports.com/?challenge-preview */
  leaderboard: {
    fromAdmin:      true,                          /* true = read the jar totals from the Total raised tab */
    startsAt:       "2027-01-04T00:00:00-05:00",   /* the board turns on Monday of Spirit Week (blank = on now) */
    csvUrl:         "",   /* (older option) paste a "Publish to web -> CSV" link here instead */
    goal:           0,    /* optional $ goal; 0 = no goal bar, just the race + running total */
    refreshSeconds: 45    /* how often the page checks the sheet for new totals */
  },

  /* ---------- game-day schedule (fill in when the lineup is set; empty = "coming soon")
     "time" showing an actual clock time prints big; any word (e.g. "Next") prints small,
     so you can list a game that follows another without inventing a start time. */
  gameDayEvents: [
    { time: "12:00pm", title: "JV Girls",        sub: "Girls session tips off" },
    { time: "Next",    title: "Varsity Girls",   sub: "Follows the JV girls game" },
    { time: "5:00pm",  title: "JV Boys",         sub: "Boys session tips off" },
    { time: "Next",    title: "Varsity Boys",    sub: "Follows the JV boys game" },
    { time: "Next",    title: "Student v Staff", sub: "Follows the varsity boys game" }
  ],

  /* ---------- spirit week (add this year's dates + themes when set; empty = "coming soon") ----------
     photo = an example outfit for that day, shown on the homepage and the Spirit Week Themes page.
     These are stills from the Spirit Week video, 640x800 (4:5). Leave photo off ("") for no picture. */
  spiritWeek: [
    { date: "2027-01-04", day: "Monday",    theme: "Pajama Day",              photo: "/assets/spirit/pajama.jpg" },
    { date: "2027-01-05", day: "Tuesday",   theme: "Week of Sports Gear Day", photo: "/assets/spirit/gear.jpg" },
    { date: "2027-01-06", day: "Wednesday", theme: "Hat Day",                 photo: "/assets/spirit/hat.jpg" },
    { date: "2027-01-07", day: "Thursday",  theme: "Jersey Day",              photo: "/assets/spirit/jersey.jpg" },
    { date: "2027-01-08", day: "Friday",    theme: "LB Spirit Day",           photo: "/assets/spirit/spirit.jpg" }
  ],

  /* ---------- the cause ---------- */
  cause: {
    title: "In honor of Andrew Walker",
    body:  "Week of Sports celebrates the legacy of Andrew Walker — a passionate sports enthusiast whose love for the game touched everyone who knew him. His energy and dedication lifted up teammates, coaches, and fans alike. The week supports the Andrew Walker Memorial Scholarship, carrying his spirit forward for the students who come next.",
    values: ["Be kind", "Be connected", "Be brave"],
    photo:        "/assets/andrew-walker.jpg",  /* photo shown in the "In his memory" card. Leave blank ("") to show the scholarship crest instead. */
    photoCaption: ""                             /* optional line under the photo, e.g. "Andrew Walker". Blank = no caption. */
  },

  /* ---------- scholarship recipients ----------
     Past winners of the Andrew Walker Memorial Scholarship. Newest first.
     Add next year's winner at the TOP. Drop the photo in /assets and point
     "photo" at it (jpg/png). */
  scholars: [
    { year: "26", name: "Isaac Schworm", photo: "/assets/isaac-schworm.jpg" },
    { year: "25", name: "Madison Gaerke", photo: "/assets/madi-gaerke.jpg" },
    { year: "24", name: "Mason Modd",    photo: "/assets/mason-modd.jpg" }
  ],

  /* ---------- about the fundraiser (homepage "About" section) ---------- */
  aboutEvent: {
    title: "What is Week of Sports?",
    body: "Week of Sports is a week-long, all-school celebration that turns a love of the game into real scholarship dollars. Spirit days, a school-vs-school donation challenge, gear sales, raffles, and a packed game-day finale all come together to fund the Andrew Walker Memorial Scholarship — carrying Andrew's legacy forward for the students who come next.",
    highlights: [
      { k: "1 week",     v: "spirit week dress-up themes" },
      { k: "Donation Challenge", v: "Elementary v Middle v High School" },
      { k: "1 cause",    v: "the Andrew Walker Memorial Scholarship" }
    ]
  },

  /* ---------- gallery (gear page "see it worn" strip) ---------- */
  galleryCount: 36,                        /* photos in /assets/gallery as 01.jpg … */

  /* ---------- previous years (homepage "Previous years" section) ---------- */
  pastCount: 28,                           /* photos in /assets/past as 01.jpg, 02.jpg … (add/replace yours here) */
  /* which past photos fill the static "More moments" grid (1-based file #s).
     order: [feature, 4 squares, 2 wide]. empty = auto spread. */
  momentsPics: [2, 7, 9, 28, 6, 21, 22],

  /* ---------- sponsors (add { name, logo, url }; empty shows placeholders) ----------
     Logos sit on a white tile. For a logo made on a black background, add  tile: "dark"
     so its tile is black too. With 4 or more sponsors the strip scrolls. */
  sponsors: [
    /* add their website in url:"" to make a logo clickable */
    { name: "J. Elchert Wealth Management", logo: "/assets/sponsor-jelchert.png",    url: "" },
    { name: "Lion's Share Company",         logo: "/assets/sponsor-lions-share.png", url: "" },
    { name: "Blanchard Valley Pediatric Dentistry", logo: "/assets/sponsor-blanchard-valley-dentistry.png", url: "" },
    { name: "Hixon Zuercher Capital Management",    logo: "/assets/sponsor-hixon-zuercher.png",            url: "" },
    { name: "Blessings & Ball Cards",               logo: "/assets/sponsor-blessings-ball-cards.jpg",      url: "", tile: "dark" }
  ],

  /* ---------- raffle baskets ----------
     The baskets are shown in person at Game Day, not listed online, so this stays empty and the
     raffle page says to see them at Game Day. (To ever list one: { name, value, items }.) */
  raffleBaskets: [],
  raffleDonateUrl: "https://forms.gle/aRgidHnfZRQFjqWN6",   /* "Donate a basket" sign-up form (Google Form on info@, replies go to the Raffle Basket Donations sheet) */
  raffleNote: "Raffle tickets are $5 each or 5 for $20, sold in person only at Game Day on Saturday, January 9, at Liberty-Benton High School. Winners are drawn at the end of the 3rd quarter of the varsity boys game, and you don't need to be present to win.",   /* shown on the raffle page */

  /* ---------- volunteer ---------- */
  volunteerUrl:  "https://docs.google.com/spreadsheets/d/1GHON5g2QmFFZ7DXIFw4bid8InBzlzmE4Jw2GdTTLgUg/edit?usp=sharing",  /* real volunteer sign-up sheet */
  bakedGoodsUrl: "https://docs.google.com/spreadsheets/d/1gwP38BFu2C7sugGnmqeygonHAfgr_-9juCWP1xXfpD0/edit?usp=sharing",  /* bake sale sign-up sheet (info@, anyone with link can edit); shows a "Sign up to bake" button next to the volunteer one */
  volunteerText: "Volunteers are crucial to the success of the event — from selling raffle tickets and baked goods to running the scoreboard. Everyone gets a role that matters, and hours count toward NHS and other service requirements.",

  /* ---------- assets (swap these each year — paths are site-root absolute) ----------
     The "?v=2" on the end is a version tag, not part of the file name. If you ever
     replace one of these images but keep the same file name, add 1 to its number
     (?v=3, ?v=4 …). That is what tells phones and browsers to fetch the new picture
     instead of showing the old one they already saved. */
  logo:          "/assets/logo-lb.png?v=2",   /* LB word-cloud badge (Andrew Walker / Week of Sports) */
  gearImage:     "/assets/gear-lb.png?v=2",   /* big image in the homepage "This year's gear" section */
  crest:         "/assets/crest.png",
  shirt:         "/assets/shirt.png",
  heroYouTubeId: "56wgZEADMqc",            /* fundraising video — plays muted as the looping hero background, and on the /fundraising-video/ page */
  heroVideo:     "/assets/hero.mp4",       /* fallback loop used if heroYouTubeId is blank */
  heroPoster:    "/assets/hero-poster.jpg",/* shows instantly while the video loads */
  heroVideoUrl:  "https://youtu.be/56wgZEADMqc",  /* "Watch our story" popup — plays with sound */

  /* ---------- gear ---------- */
  gearReady:   true,                       /* set true when this year's gear + order form are ready (false = "coming soon") */
  shirtPrice:  15,
  hoodiePrice: 30,
  gearFormUrl: "https://forms.gle/oFYzKQ3KhHJikV2Y6",

  /* ---------- gear order page (/gear) — submits straight into your Google Sheet ----------
     orderEndpoint = the Apps Script web-app URL bound to the "Week of Sports 2026 Orders"
     sheet (athomas@liberty-benton.org). Orders append as rows there. */
  /* ORGANIZER ORDERS PAGE (weekofsports.com/orders), password-protected.
     Paste the Web app URL of the "Orders API" Apps Script between the quotes. That script
     checks the password on Google's side, so the password never appears on the website. */
  ordersApiUrl: "https://script.google.com/macros/s/AKfycbxJKnaNENAMMI1LtnaTYDHqFEWiUpmc1-YIVcz6sa6X_cqkTJvc-QdLxQE8AJ36ew6DBA/exec",

  gearOrder: {
    orderEndpoint: "https://script.google.com/macros/s/AKfycbwv2GFGDBbg1N4RU9CzNQyGK6316Qz7tlMjatnxHj9ctymETVc5gXAgrw12OuT9SuK-kQ/exec",
    formAction: "https://docs.google.com/forms/d/e/1FAIpQLSczCeztwhRGkF1yNF-_s5qwtswnmxbeR5XegwyNtJyx8PqkNg/formResponse",  /* legacy Google Form — no longer used */
    deadline: "November 23, 2026",          /* gear order-by date */
    orderingOpen: false,                    /* false = people can BROWSE the gear but can't place an order yet. Set to true to open ordering right now. */
    opensAt: "2026-10-25T09:00:00-04:00",   /* ordering ALSO opens by itself at this moment: Sunday, Oct 25, 9:00 AM Eastern ("-04:00" = Eastern daylight time). Anyone already on the gear page sees it switch on. Blank "" = no automatic opening. */
    closesAt: "2026-11-23T23:59:59-05:00",  /* ordering CLOSES by itself at this moment: Monday, Nov 23, 11:59 PM (extended one day) Eastern ("-05:00" = Eastern standard time; clocks fall back Nov 1). This wins over everything above. To reopen later, set it to "". */
    orderingClosedMsg: "ordering opens Sunday, Oct 25 at 9 AM. Browse this year's gear until then.",   /* shown after "Preview —", so start it lowercase. Update the date if opening day moves. */
    orderingEndedMsg: "Nov 23 was the last day to order. Gear is delivered at school Dec 21–23. Questions? Email info@weekofsports.com.",   /* shown after "Orders closed —" once closesAt passes */
    maxPerType: 0,                          /* max shirts (and, separately, max hoodies) per order; 0 = no limit */
    /* HOMEPAGE "GRAB YOUR GEAR" POPUP — scrolls through these photos in this order:
       one of each item, alternating the two models, ending on the sticker on the cup.
       The -popup copies are 1000×667 so they stay sharp at the popup's larger size.
       Remove a line to drop a photo; one photo = no scrolling. */
    promoPhotos: [
      "/assets/gear/tshirt-blue-f-popup.jpg",
      "/assets/gear/hoodie-black-m-popup.jpg",
      "/assets/gear/longsleeve-gray-f-popup.jpg",
      "/assets/gear/hat-m-popup.jpg",
      "/assets/gear/beanie-f-popup.jpg",
      "/assets/gear/sticker-tumbler-popup.jpg"
    ],
    promoSecondsPerPhoto: 1.6,   /* how long each popup photo shows before sliding to the next (smaller = faster) */
    tileSecondsPerPhoto: 1.6,    /* gear page: tiles take turns, one at a time; how long each photo shows (smaller = faster) */
    shirtPhoto:  "/assets/gear/tshirt-blue-f-popup.jpg",   /* popup photo if promoPhotos above is empty */
    hoodiePhoto: "/assets/product-hoodie.jpg",
    /* GEAR PHOTOS FROM YOUR PHONE — no code needed. Put photos in the Google Drive folder
       "Week of Sports — Gear Photos", then paste each photo's link into the Google Sheet
       below (it's in that same folder). The gear page uses those photos within a minute
       (the homepage popup uses promoPhotos above). Blank rows keep the photos listed
       further down in this file.
       The folder must be shared as "Anyone with the link" for the website to see it. */
    photoSheet: "https://docs.google.com/spreadsheets/d/1Y0tK0BeDAVSQnjR8WhuGItfU7msqOIgiNM-w3pwYhMc/edit",
    colors: [                                 /* default color choices for apparel (any product without its own "colors" list uses these) */
      { name: "Blue",  hex: "#2f74d0" },
      { name: "Black", hex: "#141414" },
      { name: "Gray",  hex: "#9aa3ad" }
    ],

    /* ---------- THIS YEAR'S PRODUCTS ----------
       Every item people can order. To add/remove an item, add/remove a line below.
       For each product:
         name    – what shoppers see (e.g. "Hoodie")
         price   – base price in dollars
         photo   – (optional) ONE picture path, e.g. "/assets/product-hat.jpg". Drop the
                   image in /assets and put its path here. No photo yet = a tidy
                   placeholder tile shows until you add one.
         photos  – (optional) SEVERAL picture paths. The tiles take turns scrolling through
                   them in the order listed, one tile at a time (speed: tileSecondsPerPhoto
                   above). Put the color in the file name ("tshirt-blue-f.jpg")
                   and the tile shows that color's name on the photo. Any number per
                   color is fine. Gear photos live in /assets/gear, sized 720×480 (3:2).
         sizes   – (optional) list of sizes. Leave it off for one-size items (hat,
                   beanie, sticker). A size like "2XL (+$1.00)" adds that surcharge.
         colors  – (optional) list of {name,hex}. Leave it off to use the default
                   colors above; use  colors: []  for an item with no color choice. */
    products: [
      /* photo order runs Blue, Black, Gray twice, alternating the two models, so the
         first three slides already show every color.  -f = female model, -m = male model */
      { key: "tshirt",     name: "T-Shirt",     price: 15,
        photos: ["/assets/gear/tshirt-blue-f.jpg",  "/assets/gear/tshirt-black-m.jpg", "/assets/gear/tshirt-gray-f.jpg",
                 "/assets/gear/tshirt-blue-m.jpg",  "/assets/gear/tshirt-black-f.jpg", "/assets/gear/tshirt-gray-m.jpg"],
        sizes: ["Youth XS","Youth S","Youth M","Youth L","Youth XL","S","M","L","XL","2XL (+$1.00)","3XL (+$2.00)","4XL (+$4.00)","5XL (+$6.00)"] },
      { key: "longsleeve", name: "Long Sleeve", price: 18,
        photos: ["/assets/gear/longsleeve-blue-m.jpg", "/assets/gear/longsleeve-black-f.jpg", "/assets/gear/longsleeve-gray-m.jpg",
                 "/assets/gear/longsleeve-blue-f.jpg", "/assets/gear/longsleeve-black-m.jpg", "/assets/gear/longsleeve-gray-f.jpg"],
        sizes: ["Youth XS","Youth S","Youth M","Youth L","Youth XL","S","M","L","XL","2XL (+$1.00)","3XL (+$2.00)","4XL (+$4.00)","5XL (+$6.00)"] },
      { key: "hoodie",     name: "Hoodie",      price: 30,
        photos: ["/assets/gear/hoodie-blue-f.jpg",  "/assets/gear/hoodie-black-m.jpg", "/assets/gear/hoodie-gray-f.jpg",
                 "/assets/gear/hoodie-blue-m.jpg",  "/assets/gear/hoodie-black-f.jpg", "/assets/gear/hoodie-gray-m.jpg"],
        sizes: ["Youth L","Youth XL","S","M","L","XL","2XL (+$1.00)","3XL (+$2.00)","4XL (+$3.00)"] },
      { key: "beanie",     name: "Beanie",      price: 20, colors: [],
        photos: ["/assets/gear/beanie-f.jpg", "/assets/gear/beanie-m.jpg"] },
      { key: "hat",        name: "Hat",         price: 25, colors: [],
        photos: ["/assets/gear/hat-m.jpg", "/assets/gear/hat-f.jpg", "/assets/gear/hat-m-back.jpg"] },
      { key: "sticker",    name: "Sticker",     price:  3, colors: [],
        photos: ["/assets/gear/sticker-laptop.jpg", "/assets/gear/sticker-tumbler.jpg"] }
    ],
    delivery: [
      "I will have my order dropped off in my homeroom (Elementary and Middle School)",
      "I will have my order dropped off at the high school",
      "I will schedule with info@weekofsports.com to pickup"
    ],
    payment: [
      "Venmo (AndrewThomas24) (Put name in description)",
      "Give Payment (cash or check- made out to Andrew Thomas LLC) to LBHS Office (In envelope)",
      "Give Payment (cash or check- made out to Andrew Thomas LLC) to MS/ES Office (In envelope)",
      "Email info@weekofsports.com to determine payment"
    ],
    entries: {
      name: "1406133203", phone: "669342656", studentHomeroom: "650042010",
      buyShirt: "1393243617", buyHoodie: "1972290609",
      delivery: "1966866005", payment: "1674885797",
      shirtSlots: [
        { color: "865607942",  size: "1961284553", another: "393640042"  },
        { color: "1557277692", size: "1502277901", another: "2071387215" },
        { color: "1710728888", size: "654703230",  another: "1029479014" },
        { color: "257956055",  size: "1308959253", another: "483937629"  }
      ],
      hoodieSlots: [
        { color: "1201931753", size: "1991681689", another: "75943834"  },
        { color: "490187393",  size: "838746899",  another: "444514728" },
        { color: "847296809",  size: "2047190767", another: "718354254" },
        { color: "298559359",  size: "1043985234", another: "715654819" }
      ]
    }
  },

  /* ---------- scrolling ticker ---------- */
  ticker: [
    "Week of Sports 26-27",
    "Andrew Walker Memorial Scholarship",
    "Game Day · January 9, 2027",
    /* this line switches by itself when gear ordering opens and closes (see gearOrder.opensAt / closesAt) */
    { beforeGearOpens: "Gear drops Sunday, Oct 25 · 9 AM", afterGearOpens: "Gear on sale now · order by tonight, Nov 23", afterGearCloses: "Gear arrives at school Dec 21–23" },
    "Donate to the scholarship",
    "Follow @weekofsports"
  ],

  /* ---------- brand colors (blue & white) ---------- */
  colors: {
    navy:  "#0a2342",
    navy2: "#0e2f54",
    royal: "#2f74d0",
    blue:  "#1f5fc4",
    sky:   "#7fb1f0"
  }
};
