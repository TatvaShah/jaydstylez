import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Jaydstylez",
  tagline: "Knotless, boho and Fulani braids, freestyle cornrows and quickweave in Etobicoke.",
  category: "Braider",
  schemaType: "BeautySalon",
  area: "Etobicoke, Toronto, ON",
  siteUrl: "https://jaydstylez-ca.vercel.app",

  theme: {
    wordmark: "display",
    preset: "salon-chic",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Braider in Etobicoke",
    headline: "Knotless, boho, Fulani and freestyle cornrows",
    subhead: "Jaydstylez is an Etobicoke braider for medium knotless and bohemian knotless braids, Fulani braids and Fulani x quickweave, cornrows with freestyle designs, and bohemian bobs. Bookings open the 16th of every month. DM to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/jaydstylez" },
    images: [
      { src: "/images/post-10.jpg", alt: "Long Fulani braids with curly quickweave lengths by Jaydstylez", width: 3024, height: 4032 },
      { src: "/images/post-15.jpg", alt: "A medium bohemian knotless style in blonde and brown by Jaydstylez", width: 720, height: 1280 },
      { src: "/images/post-4.jpg", alt: "Cornrows with a freestyle swirl design by Jaydstylez", width: 720, height: 960 },
    ],
    secondaryCta: { label: "See the styles", href: "#gallery" },
  },

  highlights: [
    "Medium knotless and bohemian knotless braids",
    "Fulani braids and Fulani x quickweave",
    "Cornrows with freestyle designs, including men's braids",
    "Bookings open the 16th of every month",
  ],

  about: {
    title: "Welcome to Jaydstylez",
    body: [
      "Jaydstylez is an Etobicoke braider creating knotless, bohemian, Fulani and cornrow styles, from butt length braids with curled ends to freestyle cornrow designs.",
      "Styles include medium knotless, bohemian knotless, Fulani knotless with boho, Jayda Wayda style Fulani x quickweave, cornrows x quickweave, and a medium bohemian bob with curled ends. Bookings open the 16th of every month. DM to book.",
    ],
    image: { src: "/images/post-12.jpg", alt: "Long Fulani braids with curly lengths, front view, by Jaydstylez", width: 3024, height: 4032 },
  },

  menu: {
    label: "Services",
    title: "Braid styles",
    variant: "list",
    showPrices: false,
    priceNote: "DM to book. Prices were not listed.",
    groups: [
      {
        title: "Knotless and boho",
        items: [
          { name: "Medium knotless", description: "Butt length." },
          { name: "Medium bohemian knotless", description: "Butt length, curled ends." },
          { name: "Medium bohemian bob", description: "Curled ends." },
        ],
      },
      {
        title: "Fulani and cornrows",
        items: [
          { name: "Fulani braids and Fulani x quickweave", description: "Including the Jayda Wayda style." },
          { name: "Cornrows with freestyle designs", description: "8 to 10 or 12 to 14 cornrows with freestyle designs, also men's braids." },
          { name: "Cornrows x quickweave", description: "Cornrows paired with quickweave." },
        ],
      },
    ],
    footnote: "Etobicoke. Bookings open the 16th of every month.",
  },

  gallery: {
    title: "Recent styles",
    items: [
      { src: "/images/post-10.jpg", width: 3024, height: 4032, alt: "Long Fulani braids with curly quickweave lengths by Jaydstylez", caption: "Fulani x quickweave", href: "https://www.instagram.com/p/DeLaZ1Tke5d/" },
      { src: "/images/post-12.jpg", width: 3024, height: 4032, alt: "Long Fulani braids with curly lengths, front view, by Jaydstylez", caption: "Fulani braids", href: "https://www.instagram.com/p/DeLaZ1Tke5d/" },
      { src: "/images/post-15.jpg", width: 720, height: 1280, alt: "A medium bohemian knotless style in blonde and brown by Jaydstylez", caption: "Bohemian knotless", href: "https://www.instagram.com/p/Dd0QAn6Rn-2/" },
      { src: "/images/post-14.jpg", width: 720, height: 1280, alt: "A medium bohemian bob with curled ends by Jaydstylez", caption: "Bohemian bob", href: "https://www.instagram.com/p/Dd-RGCsifST/" },
      { src: "/images/post-4.jpg", width: 720, height: 960, alt: "Cornrows with a freestyle swirl design by Jaydstylez", caption: "Freestyle cornrows", href: "https://www.instagram.com/p/DffWtrcoJYW/" },
      { src: "/images/post-3.jpg", width: 720, height: 960, alt: "Cornrows with a freestyle design, side view, by Jaydstylez", caption: "Cornrow design", href: "https://www.instagram.com/p/DffWtrcoJYW/" },
      { src: "/images/post-13.jpg", width: 720, height: 1280, alt: "Cornrows on a men's cut by Jaydstylez", caption: "Men's cornrows", href: "https://www.instagram.com/p/DeKd3-7i-O6/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "jaydstylez",
    embeds: ["https://www.instagram.com/p/DeLaZ1Tke5d/", "https://www.instagram.com/p/DffWtrcoJYW/", "https://www.instagram.com/p/Dd0QAn6Rn-2/"],
  },

  order: {
    label: "How to book",
    title: "Book an appointment",
    intro: "DM to book, with the style you want and your preferred date. Bookings open the 16th of every month.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Jaydstylez! I would like to book an appointment.\nStyle:\nPreferred date:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/jaydstylez" },
    ],
    note: "Etobicoke, Toronto.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM to book, with the style you want and your preferred date." },
    { q: "When do bookings open?", a: "Bookings open the 16th of every month." },
    { q: "What styles do you do?", a: "Medium knotless and bohemian knotless, Fulani and Fulani x quickweave, cornrows with freestyle designs, cornrows x quickweave and bohemian bobs." },
    { q: "Where are you located?", a: "Etobicoke, Toronto." },
  ],

  contact: {
    title: "Contact",
    area: "Etobicoke, Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/jaydstylez/" },
    ],
  },

  seo: {
    title: "Jaydstylez | Braider in Etobicoke, Toronto",
    description: "Etobicoke braider for knotless, boho and Fulani braids, freestyle cornrows, quickweave and bohemian bobs. Bookings open the 16th of every month. DM to book.",
    keywords: ["Jaydstylez", "Etobicoke braider", "knotless braids Toronto", "Fulani braids Etobicoke"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
