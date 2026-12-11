// lib/services.ts: one entry per market page under /services/[slug].
export type Service = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  hero: string;
  intro: string;
  marketplaces: string[];
  whatWeDo: { title: string; text: string }[];
  whoFor: string[];
  faqs: { q: string; a: string }[];
};

const CORE = [
  { title: "Account management", text: "Day-to-day Seller Central work: catalogue, pricing, promotions, cases with seller support and account health monitoring." },
  { title: "Advertising", text: "Sponsored Products, Sponsored Brands and Sponsored Display campaigns, built by product and search intent, with bids and budgets managed daily." },
  { title: "Listings and content", text: "Keyword research, titles, bullet points, backend search terms, A+ Content and Brand Store pages." },
  { title: "Inventory and fulfilment", text: "Stock planning and FBA shipment coordination to avoid stock-outs and long-term storage fees." },
  { title: "Reporting", text: "A weekly dashboard of sales, ad spend, ACoS, TACoS and inventory, and a monthly review call." },
];

export const SERVICES: Service[] = [
  {
    slug: "amazon-us",
    name: "Amazon US",
    short: "Amazon.com account management and advertising",
    metaTitle: "Amazon US Account Management & PPC Agency",
    metaDescription:
      "Amazon.com account management, PPC and listing optimisation for brands and sellers. Flat USD retainers, % of ad spend or outcome-based pricing from Pexeta.",
    hero: "Grow on Amazon.com with a team that runs your account every day.",
    intro:
      "Pexeta manages Seller Central accounts and Amazon Ads for brands selling on Amazon.com, from listings and A+ Content to PPC and FBA inventory planning.",
    marketplaces: ["Amazon.com"],
    whatWeDo: CORE,
    whoFor: [
      "US brands that want hands-on Amazon management without hiring an in-house team",
      "Brands spending on Amazon Ads that want lower ACoS and TACoS",
      "Indian and overseas brands launching on Amazon.com",
    ],
    faqs: [
      { q: "Do you work in US time zones?", a: "Our team is based in Chennai, India. We schedule review calls in your business hours and reply on email and WhatsApp." },
      { q: "Who pays for the ads?", a: "You do, directly to Amazon from your own ad account. Our fee covers management only." },
    ],
  },
  {
    slug: "amazon-uk-eu",
    name: "Amazon UK & EU",
    short: "Amazon.co.uk and European marketplaces",
    metaTitle: "Amazon UK & EU Account Management Agency",
    metaDescription:
      "Account management, PPC and listings for Amazon.co.uk and EU marketplaces (Germany, France, Italy, Spain). USD pricing, from Pexeta.",
    hero: "Run Amazon UK and Europe from one team.",
    intro:
      "We manage Amazon.co.uk and the EU marketplaces (Amazon.de, .fr, .it and .es) in one plan: listings for each marketplace, ads for each country, and one report across them.",
    marketplaces: ["Amazon.co.uk", "Amazon.de", "Amazon.fr", "Amazon.it", "Amazon.es"],
    whatWeDo: [
      ...CORE,
      { title: "Marketplace expansion", text: "Listing your products in more EU marketplaces from the same Seller Central account, with listings in each marketplace's language." },
    ],
    whoFor: [
      "UK brands growing on Amazon.co.uk",
      "Brands expanding from the UK into EU marketplaces, or the other way",
      "Indian exporters selling into the UK and Europe",
    ],
    faqs: [
      { q: "Can you handle several EU marketplaces?", a: "Yes. Our Multi-marketplace plan covers two to three marketplaces; more can be added on request." },
      { q: "Do you handle VAT registration?", a: "No. VAT registration and filing are done by your tax adviser. We work with the details they provide." },
    ],
  },
  {
    slug: "amazon-uae-noon",
    name: "Amazon UAE & Noon",
    short: "Amazon.ae and noon.com",
    metaTitle: "Amazon UAE & Noon Account Management Agency",
    metaDescription:
      "Account management and advertising on Amazon.ae and Noon for brands selling in the UAE. USD pricing, from Pexeta.",
    hero: "Sell in the UAE on both Amazon.ae and Noon.",
    intro:
      "We manage both of the UAE's main marketplaces, Amazon.ae and noon.com, so your catalogue, prices, promotions and ads stay in step across the two.",
    marketplaces: ["Amazon.ae", "noon.com"],
    whatWeDo: [
      ...CORE,
      { title: "Noon management", text: "Catalogue, pricing, promotions and Noon Ads, run alongside your Amazon.ae account." },
    ],
    whoFor: [
      "UAE brands and distributors selling on Amazon.ae and Noon",
      "Indian brands entering the UAE market",
    ],
    faqs: [
      { q: "Do you manage Noon as well as Amazon?", a: "Yes. Amazon.ae and Noon together fit our Multi-marketplace plan." },
      { q: "Who pays for the ads?", a: "You do, directly to Amazon and Noon. Our fee covers management only." },
    ],
  },
  {
    slug: "global-selling-india",
    name: "Global Selling for Indian exporters",
    short: "Indian brands selling on Amazon abroad",
    metaTitle: "Amazon Global Selling Agency for Indian Exporters",
    metaDescription:
      "Help for Indian brands selling abroad through Amazon Global Selling: marketplace choice, account setup, listings, FBA shipments and ads. From Pexeta, Chennai.",
    hero: "Take your Indian brand to Amazon customers abroad.",
    intro:
      "Amazon Global Selling lets Indian businesses sell on Amazon's international marketplaces. We help you pick the right marketplace, set up the account, list your products and run the account after launch.",
    marketplaces: ["Amazon.com", "Amazon.co.uk", "Amazon.ae", "Amazon EU marketplaces"],
    whatWeDo: [
      { title: "Marketplace selection", text: "Using Amazon's own research tools to check demand for your products before you commit stock." },
      { title: "Account setup", text: "Seller account registration, brand registry and the documents each marketplace asks for." },
      { title: "Listings for overseas buyers", text: "Titles, images and A+ Content written for the target market, with correct sizes, units and compliance details." },
      { title: "FBA and shipping", text: "Planning first shipments into Amazon's warehouses abroad, with your freight forwarder." },
      ...CORE.slice(1),
    ],
    whoFor: [
      "Indian D2C brands with steady sales on Amazon.in that want to go abroad",
      "Exporters and manufacturers who want their own brand on Amazon",
    ],
    faqs: [
      { q: "Can you quote in INR?", a: "Yes. pexeta.com shows USD prices; Indian businesses are quoted and invoiced in INR." },
      { q: "Do you handle export paperwork?", a: "No. Export documents, customs and freight are handled by your freight forwarder and customs broker. We coordinate shipments into Amazon's warehouses." },
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
