/**
 * Single place to edit every URL, link and small global detail.
 * When this site is folded into the main Nature's Grace website the two routes
 * become "/app" and "/app/explore" — update `routes` here and nothing else.
 */
export const SITE = {
  name: "Nature's Grace",
  tagline: "Holistic wellness, healing and mindful living — in one place.",

  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.naturesgrace.app&pcampaignid=web_share",

  // Replace with the real Nature's Grace Facebook page URL when supplied.
  facebookUrl: "https://www.facebook.com/",

  // Replace with the main Nature's Grace website when known.
  mainSiteUrl: "",

  routes: {
    home: "/",
    explore: "/explore",
    privacy: "/privacy",
    terms: "/terms",
  },

  nav: [
    { label: "Home", to: "/" },
    { label: "Explore the App", to: "/explore" },
  ],

  legal: [
    { label: "Privacy", to: "/privacy" },
    { label: "Terms", to: "/terms" },
  ],

  copyrightYear: 2026,
};

/** Uploaded brand and app artwork. */
export const IMAGES = {
  logo:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/aca461fa93d3ff62ce9e541501fb00a3_logo.jpg",
  qr: "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/dfe5f6db08f651d38162c2c3e22ad6f4_qr.jpg",
  showcase:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/709128b977955fe33c1fe405d62ecb59_showcase.png",
  appHome:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/88f92bbb6f0494a6559ea24d15007ef3_appHome.webp",
  appWellness:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/a48d71965f648b4aeccd9454acc7dbd4_appWellness.webp",
  appStore:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/7bccb2c2c9c3546e0147515eb7df2869_appStore.webp",
  appCommunity:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/bc7122394438e1639e8bfccaabed71ce_appCommunity.webp",
  appJournal:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/76c7065ee8eee52d367ba1ae1fef8078_appJournal.webp",
  practitionerHome:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/a824d3512b292985c67879b46bc8b07d_practitionerHome.png",
  practitionerSessions:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/d6d87acd8c4bb180615efd73fc64bde4_practitionerSessions.png",
  practitionerOfferings:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/cb91a7a76da33f61646f9e5cb97d1edb_practitionerOfferings.png",
  practitionerAnalytics:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/9c8192e88f04adf132f1939b10c3be9e_practitionerAnalytics.png",
  practitionerProfile:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/6a3dcf4721bb7be9efd1916c0e50b88a_practitionerProfile.png",
  sellerDashboard:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/a151ecc4bc13ec7a3b94f365d33c00d3_sellerDashboard.png",
  sellerProducts:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/b6e05e89f520ff64b4b2b72cd1427da3_sellerProducts.png",
  sellerAddProduct:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/b5245eec5c0dcbd511497f0a59da19eb_sellerAddProduct.png",
  sellerAnalytics:
    "https://base44.app/api/apps/6b217b90d867efff39ba72f9/files/mp/public/6b217b90d867efff39ba72f9/10950be5203709137e6e4995cc4a990e_sellerAnalytics.png",
};

/**
 * Every visual slot lives here. A slot with `src` renders that artwork;
 * a slot without one renders a labelled placeholder at the final aspect
 * ratio, ready for the remaining assets (videos, role and seller screens).
 */
export const ASSETS = {
  logo: {
    label: "Nature's Grace logo",
    alt: "Nature's Grace logo",
    ratio: "1 / 1",
    src: IMAGES.logo,
  },
  heroAppVisual: {
    label: "App visual will be added here",
    alt: "The Nature's Grace app home screen, with wellness shortcuts and featured specialists",
    note: "Hero app visual · 9:16",
    ratio: "40 / 73",
    src: IMAGES.appHome,
  },
  fiveScreenMockup: {
    label: "Five-screen mockup will be added here",
    alt: "Five screens of the Nature's Grace app: home, wellness, store, community and journal",
    note: "Five-screen app mockup · 2:1",
    ratio: "98 / 50",
    src: IMAGES.showcase,
  },
  testimonialVideoOne: {
    label: "Testimonial video will be added here",
    note: "Video 1 · 16:9",
    ratio: "16 / 9",
  },
  testimonialVideoTwo: {
    label: "Testimonial video will be added here",
    note: "Video 2 · 16:9",
    ratio: "16 / 9",
  },
  playStoreQr: {
    label: "QR code will be added here",
    alt: "QR code that opens Nature's Grace on Google Play",
    note: "Google Play QR · 1:1",
    ratio: "1 / 1",
    src: IMAGES.qr,
  },

  appHome: {
    label: "App screenshot will be added here",
    alt: "Nature's Grace app home screen with wellness shortcuts and featured specialists",
    note: "Home · 9:16",
    ratio: "40 / 73",
    src: IMAGES.appHome,
  },
  appWellness: {
    label: "App screenshot will be added here",
    alt: "Wellness screen listing healing, counselling, therapy and nutrition services",
    note: "Wellness · 9:16",
    ratio: "40 / 73",
    src: IMAGES.appWellness,
  },
  appCommunity: {
    label: "App screenshot will be added here",
    alt: "Community screen showing wellness events and daily discussions",
    note: "Community · 9:16",
    ratio: "40 / 73",
    src: IMAGES.appCommunity,
  },
  appStore: {
    label: "App screenshot will be added here",
    alt: "NG Store screen showing wellness products with prices",
    note: "Store · 9:16",
    ratio: "40 / 73",
    src: IMAGES.appStore,
  },
  appJournal: {
    label: "App screenshot will be added here",
    alt: "Journal screen with a feelings check-in and recent entries",
    note: "Journal · 9:16",
    ratio: "40 / 73",
    src: IMAGES.appJournal,
  },

  practitionerScreenshots: [
    {
      label: "Practitioner home screen",
      alt: "Practitioner home screen showing upcoming and completed sessions, wallet balance and the weekly rhythm",
      ratio: "40 / 73",
      src: IMAGES.practitionerHome,
    },
    {
      label: "Sessions screen",
      alt: "Sessions screen listing client appointments with dates, times, durations and status",
      ratio: "40 / 73",
      src: IMAGES.practitionerSessions,
    },
    {
      label: "Session offerings screen",
      alt: "Session offerings screen listing services with durations and prices",
      ratio: "40 / 73",
      src: IMAGES.practitionerOfferings,
    },
    {
      label: "Analytics screen",
      alt: "Analytics screen showing monthly earnings, practice rating and weekly session chart",
      ratio: "40 / 73",
      src: IMAGES.practitionerAnalytics,
    },
    {
      label: "Practitioner profile screen",
      alt: "Practitioner profile screen with photo, bio, experience, certifications and availability",
      ratio: "40 / 73",
      src: IMAGES.practitionerProfile,
    },
  ],
  sellerScreenshots: [
    {
      label: "Seller dashboard",
      alt: "Seller dashboard showing revenue, orders, wallet balance and offers",
      ratio: "40 / 73",
      src: IMAGES.sellerDashboard,
    },
    {
      label: "Products screen",
      alt: "Products screen listing store listings with prices, availability and stock levels",
      ratio: "40 / 73",
      src: IMAGES.sellerProducts,
    },
    {
      label: "Add product listing screen",
      alt: "Add product listing screen with price, stock count, description and product image fields",
      ratio: "40 / 73",
      src: IMAGES.sellerAddProduct,
    },
    {
      label: "Seller analytics screen",
      alt: "Seller analytics screen showing revenue trend, category presence and top selling products",
      ratio: "40 / 73",
      src: IMAGES.sellerAnalytics,
    },
  ],
};