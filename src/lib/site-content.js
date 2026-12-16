import { ASSETS } from "@/lib/site-config";

/* ------------------------------------------------------------------ *
 * HOME
 * ------------------------------------------------------------------ */
export const home = {
  hero: {
    eyebrow: "Nature's Grace Mobile Application",
    headline: ["A little more balance.", "A little more connection.", "A more mindful way to live."],
    body:
      "Discover a space where holistic wellness, healing, mindful living and meaningful connections come together.",
    primaryCta: "Explore the App",
    asset: ASSETS.heroAppVisual,
  },
  launch: {
    eyebrow: "Now available",
    heading: "Nature's Grace is now on Google Play.",
    body: "Your wellness journey, now just a tap away.",
    instruction:
      "Open your phone camera, point it at the code, and tap the link to open Nature's Grace in Google Play.",
    caption: "Available for Android on Google Play.",
    asset: ASSETS.playStoreQr,
  },
  intro: {
    eyebrow: "Introducing Nature's Grace",
    heading: "One considered space for wellness, learning and connection.",
    paragraphs: [
      "Nature's Grace brings wellness services, practitioners, products, courses, events and meaningful experiences together in a single, calm place.",
      "The app is not built to add noise to your day. It is built to hold what you need for a more mindful way of living, and to make finding it feel unhurried.",
    ],
    highlights: [
      { title: "Wellness services", text: "Sessions and treatments, gathered in one place." },
      { title: "Practitioners", text: "The people who guide the work, with profiles you can read first." },
      { title: "Products", text: "Everyday wellness pieces from independent sellers." },
      { title: "Courses & events", text: "Ways to learn, gather and go deeper." },
    ],
  },
  testimonials: {
    eyebrow: "What people are saying",
    heading: "Voices from the Nature's Grace community.",
    body: "Two stories belong here — recorded with members of the community, in their own words.",
    items: [
      {
        id: "one",
        asset: ASSETS.testimonialVideoOne,
        name: "Name to be added",
        role: "Role or relationship to Nature's Grace",
        quote: "Testimonial quote will be added here.",
      },
      {
        id: "two",
        asset: ASSETS.testimonialVideoTwo,
        name: "Name to be added",
        role: "Role or relationship to Nature's Grace",
        quote: "Testimonial quote will be added here.",
      },
    ],
  },
  connect: {
    eyebrow: "Connect with us",
    heading: "Stay close to Nature's Grace.",
    body: "Follow along as the community grows, and keep the app within reach.",
  },
};

/* ------------------------------------------------------------------ *
 * EXPLORE THE APP
 * ------------------------------------------------------------------ */
export const explore = {
  intro: {
    eyebrow: "Explore the app",
    heading: "Everything you need to explore a more mindful way of living.",
    paragraphs: [
      "If this is your first visit: Nature's Grace is a single mobile app for holistic wellness — the services you book, the practitioners who guide them, the products that support them, and the courses and events that bring people together.",
      "The app is made for three kinds of people: those seeking wellness, those offering it, and those who make and sell the things that support it. This walkthrough follows each experience in turn, so you can see how it all works before you download.",
    ],
    asset: ASSETS.fiveScreenMockup,
  },

  roles: {
    eyebrow: "Three experiences",
    heading: "One app, three ways to take part.",
    body: "Find the path that sounds most like you — or read all three.",
  },

  experiences: [
    {
      id: "user",
      tab: "User",
      title: "For users",
      intro:
        "For anyone looking for wellness services, guidance and products without the noise of a marketplace.",
      highlights: ["Discover services", "Book sessions", "Shop and learn"],
      cardAsset: {
        label: "User experience visual will be added here",
        note: "User experience · 4:5",
        ratio: "4 / 5",
      },
      features: [
        {
          title: "Discovering wellness services",
          body:
            "Browse a considered collection of wellness services, presented clearly enough to choose from with confidence.",
          points: [
            "Search the services available in the app",
            "Read a practitioner's profile before you book",
            "Return to what you saved for later",
          ],
          asset: ASSETS.appHome,
        },
        {
          title: "Exploring healing and wellness categories",
          body:
            "Move through the categories that make up the Nature's Grace world, and find the kind of support you are looking for.",
          points: ["Browse by category", "See what sits inside each area of wellness"],
          asset: ASSETS.appWellness,
        },
        {
          title: "Booking sessions and keeping them together",
          body:
            "Choose a service, find a time that works, and confirm your booking inside the app — the details of every appointment stay with your account.",
          points: [
            "Select a service and a practitioner",
            "Pick from the availability they have set",
            "See upcoming and past appointments in one place",
          ],
          asset: ASSETS.appHome,
        },
        {
          title: "Exploring courses and events",
          body:
            "Go beyond single sessions into courses and events — the longer, more communal side of the platform.",
          points: ["Discover upcoming courses and events", "Learn at a pace that suits you"],
          asset: ASSETS.appCommunity,
        },
        {
          title: "Shopping wellness products",
          body:
            "Browse the products sold by Nature's Grace sellers, with the storefront behind each one visible as you shop.",
          points: ["Shop across sellers in one place", "Keep your orders together in your account"],
          asset: ASSETS.appStore,
        },
        {
          title: "Reflecting with the journal",
          body:
            "A quiet space inside the app to check in with how you feel, note something down, and look back over what you have written.",
          points: [
            "Check in with how you are feeling",
            "Add a journal entry whenever you want to",
            "Return to your recent entries",
          ],
          asset: ASSETS.appJournal,
        },
      ],
    },
    {
      id: "practitioner",
      tab: "Practitioner",
      title: "For practitioners",
      intro:
        "For the people who guide the work. A dedicated space to introduce your practice, manage sessions, connect with clients and keep track of your earnings — all in one place.",
      highlights: ["Build your profile", "Set your availability", "Manage bookings"],
      cardAsset: {
        label: "Practitioner experience visual will be added here",
        note: "Practitioner experience · 4:5",
        ratio: "4 / 5",
      },
      features: [
        {
          label: "01 / Your practice",
          title: "Your practice, at a glance.",
          body:
            "A personalised dashboard that brings your daily activity and practice overview together, helping you see what's happening and what needs your attention.",
          points: [
            "View your upcoming and completed sessions.",
            "Keep track of your wallet balance and practice activity.",
            "Get a quick overview of your weekly schedule.",
          ],
          asset: ASSETS.practitionerScreenshots[0],
        },
        {
          label: "02 / Your schedule",
          title: "Your appointments, organised in one place.",
          body:
            "See your booked sessions, client details, timings and appointment status without having to search through separate conversations.",
          points: [
            "View upcoming and completed appointments.",
            "See client names, session types and timings.",
            "Keep your schedule easy to follow.",
          ],
          asset: ASSETS.practitionerScreenshots[1],
        },
        {
          label: "03 / Your history",
          title: "A record of the work you've delivered.",
          body:
            "Look back at previous appointments and keep your completed sessions organised, giving you a clearer picture of your ongoing practice.",
          points: [
            "Review past client sessions.",
            "See session dates and service details.",
            "Keep a record of your completed work.",
          ],
          asset: ASSETS.practitionerScreenshots[2],
        },
        {
          label: "04 / Your progress",
          title: "Understand how your practice is growing.",
          body:
            "Your analytics bring together session activity, earnings and ratings, giving you a simple overview of how your practice is progressing.",
          points: [
            "Review weekly and monthly session activity.",
            "Track earnings and wallet balance.",
            "View your practitioner rating and session overview.",
          ],
          asset: ASSETS.practitionerScreenshots[3],
        },
        {
          label: "05 / Your profile",
          title: "Let people get to know the person behind the practice.",
          body:
            "Create a profile that introduces your experience, areas of practice and professional background, helping potential clients understand your work before booking.",
          points: [
            "Introduce yourself with a profile photo and bio.",
            "Share your specialities, experience and certifications.",
            "Manage your availability and session setup.",
          ],
          asset: ASSETS.practitionerScreenshots[4],
        },
      ],
    },
    {
      id: "seller",
      tab: "Seller",
      title: "For sellers",
      intro:
        "For makers and small wellness businesses: a storefront, product listings, order management and a clearer view of how your business is doing.",
      highlights: ["Open a storefront", "List products", "Manage orders"],
      cardAsset: {
        label: "Seller experience visual will be added here",
        note: "Seller experience · 4:5",
        ratio: "4 / 5",
      },
      features: [
        {
          label: "01 / Your dashboard",
          title:
            "A single place to keep an eye on your storefront, orders, revenue and day-to-day activity.",
          points: [
            "See your revenue, orders and wallet balance at a glance",
            "Keep track of promotions and store activity",
          ],
          asset: ASSETS.sellerScreenshots[0],
        },
        {
          label: "02 / Your products",
          title: "Bring your products together in one place.",
          body:
            "Keep your listings organised and make updates whenever your range changes.",
          points: ["View and manage your product listings", "Track availability and stock levels"],
          asset: ASSETS.sellerScreenshots[1],
        },
        {
          label: "03 / Add a product",
          title:
            "Create a product listing with the details customers need before making a purchase.",
          points: ["Add a product name, description and image", "Set your price and stock quantity"],
          asset: ASSETS.sellerScreenshots[2],
        },
        {
          label: "04 / Your sales",
          title:
            "See how your storefront is performing through sales, orders, revenue trends and product activity.",
          points: ["Follow revenue and order activity", "See which products are finding customers"],
          asset: ASSETS.sellerScreenshots[3],
        },
      ],
    },
  ],

  shared: {
    eyebrow: "Shared across the app",
    heading: "What stays the same, whichever path you take.",
    items: [
      {
        title: "One account",
        text: "A single Nature's Grace account carries across services, courses, products and events.",
      },
      {
        title: "Everything in one place",
        text: "Bookings, courses and orders stay together rather than scattered across screens.",
      },
      {
        title: "Tools for both sides",
        text: "The same app holds the practitioner and seller tools behind the experiences above.",
      },
      {
        title: "Made for Android",
        text: "Nature's Grace is available now on Google Play.",
      },
    ],
  },

  faq: {
    eyebrow: "Questions",
    heading: "A few things worth knowing.",
    items: [
      {
        question: "How do I download the application?",
        answer:
          "Editable answer placeholder. Confirm the final wording, or point readers to the Google Play button above.",
      },
      {
        question: "How do I create an account?",
        answer: "Editable answer placeholder. Add the confirmed steps for creating an account.",
      },
      {
        question: "How do I book a service?",
        answer: "Editable answer placeholder. Add the confirmed booking steps.",
      },
      {
        question: "How do I become a practitioner?",
        answer: "Editable answer placeholder. Add the confirmed practitioner application process.",
      },
      {
        question: "How do I become a seller?",
        answer: "Editable answer placeholder. Add the confirmed seller application process.",
      },
      {
        question: "How do payments work?",
        answer: "Editable answer placeholder. Add the confirmed payment methods and process.",
      },
      {
        question: "Is Nature's Grace available on Android and iOS?",
        answer:
          "Editable answer placeholder. Confirm current platform availability before publishing this answer.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Download",
    heading: "Your next step towards a more mindful journey.",
    body: "Nature's Grace is available now on Google Play.",
    asset: ASSETS.playStoreQr,
  },
};