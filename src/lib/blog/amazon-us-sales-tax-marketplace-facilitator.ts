import type { BlogPost } from "./types";

export const amazonUsSalesTaxMarketplaceFacilitator: BlogPost = {
  slug: "amazon-us-sales-tax-marketplace-facilitator",
  title: "Amazon US Sales Tax for Sellers: What Amazon Collects for You, and What It Doesn't",
  titleTag: "Amazon US Sales Tax: Marketplace Facilitator Rules for Sellers",
  metaDescription:
    "Under marketplace facilitator laws, Amazon calculates, collects and remits sales tax on third-party sales in 46 states, DC and Puerto Rico. What that covers, the exceptions Amazon lists, and what sellers may still need to do.",
  excerpt:
    "Amazon now collects and remits US sales tax on most third-party sales. But a few taxes fall outside it, your own website's sales don't count, and some states may still expect you to register. Here's what Amazon's own page says.",
  category: "Amazon US",
  author: "Pexeta Team",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  readMinutes: 5,
  keywords: [
    "amazon sales tax for sellers",
    "marketplace facilitator law amazon",
    "does amazon collect sales tax for third party sellers",
    "amazon fba sales tax",
    "sales tax nexus amazon seller",
  ],
  verifyNote:
    "Amazon 'Marketplace Tax Collection' help page (node 202211260, read 12 Dec 2026): Amazon calculates, collects, remits and refunds sales tax on third-party transactions destined to states where MF legislation is enacted; table lists 48 jurisdictions = 46 states + DC + Puerto Rico; exceptions: Alabama rentals/leases (separate tax, unique obligations for facilitators and sellers), Colorado home-rule city tax where city hasn't adopted MF ordinance, New York tangible personal property only (services excluded), Alaska depends on local jurisdictions, some states rate by ship-from location, 'particular regulatory fees in certain states'. Seller Central tax settings help (201706700): sellers responsible for tax documentation and payments except where MF legislation is in effect. Seller forum post by Amazon (News_Amazon): states with MF are greyed out in tax settings; no opt-out. Stripe: NOMAD states (NH, OR, MT, AK, DE) have no statewide sales tax / no statewide MF requirements; Alaska localities via Alaska Remote Seller Sales Tax Commission; facilitator collects but seller might still need to register; own-website sales fall under seller's own obligations where it has nexus. QuickBooks: sellers still navigate registration and income tax. Not covered: income tax, federal 1099-K thresholds (not stated). Not tax advice.",
  body: [
    { kind: "p", text: "For years, US sales tax was one of the hardest parts of selling on Amazon.com: every state set its own rules, and an FBA seller could owe tax in states where Amazon stored their stock. Marketplace facilitator laws changed that. In states with these laws, the marketplace, not the seller, collects and pays the sales tax on third-party sales." },

    { kind: "quote", text: "**In short:** Amazon calculates, collects, remits and refunds sales tax on third-party sales shipped to the **46 states, Washington DC and Puerto Rico** listed on its marketplace tax page. You can't opt out. A few taxes and fees fall outside this, sales through **your own website** are still your responsibility, and some states may still expect you to **register or file**, so check with a US sales tax adviser." },

    { kind: "h2", text: "What Amazon does for you" },
    { kind: "p", text: "Amazon's Marketplace Tax Collection page says that, as the marketplace facilitator, Amazon calculates, collects, remits and refunds sales tax on third-party sellers' transactions shipped to states where these laws apply. Its table lists **46 states plus Washington DC and Puerto Rico**, with the date each law took effect." },
    { kind: "ul", items: [
      "In Seller Central, states with active marketplace collection laws are greyed out in your tax settings, and each order shows who was responsible for collecting the tax.",
      "Amazon says collection in these states is based on state law and sellers can't opt out.",
      "The four states with no statewide sales tax, New Hampshire, Oregon, Montana and Delaware, have no statewide marketplace requirement. Alaska has no state sales tax, but many local areas do, and they coordinate marketplace collection through the Alaska Remote Seller Sales Tax Commission.",
    ] },

    { kind: "h2", text: "What Amazon's page lists as not fully covered" },
    { kind: "table", headers: ["Where", "What falls outside Amazon's collection"], rows: [
      ["Alabama", "Transactions classified as rentals or leases, which come under a separate rental tax"],
      ["Colorado", "Sales tax of home-rule cities that haven't adopted a marketplace facilitator ordinance"],
      ["New York", "Taxable services; the rule covers tangible goods only"],
      ["Alaska", "Depends on each local jurisdiction"],
      ["Some states", "Certain regulatory fees; Amazon's page doesn't list them all"],
    ] },

    { kind: "h2", text: "What you may still need to do" },
    { kind: "ul", items: [
      "**Check whether you need to register.** Stripe notes that even when a marketplace collects the tax, a seller might still need to register in a state.",
      "**Handle your own website's sales.** Sales through your own store, such as a Shopify site, fall under your own obligations in any state where you have nexus.",
      "**Keep your Seller Central tax settings right.** Amazon's help page says sellers remain responsible for tax documents and payments for their transactions, except where marketplace facilitator laws apply.",
      "**Income tax is separate.** Marketplace laws cover sales tax only. Your US or home-country income tax position is a different question for your accountant.",
    ] },
    { kind: "p", text: "We run Amazon.com accounts for brands in the US and overseas: listings, ads, FBA stock and account health. See our [Amazon US service](/services/amazon-us)." },

    { kind: "faq", items: [
      { q: "Does Amazon collect sales tax for third-party sellers?", a: "Yes, in the states with marketplace facilitator laws. Amazon's page lists 46 states, Washington DC and Puerto Rico, where it calculates, collects, remits and refunds sales tax on third-party sales." },
      { q: "Can I opt out of Amazon collecting sales tax?", a: "No. Amazon says its collection in these states is based on state law and there's no option for sellers to opt out." },
      { q: "Do I still need a sales tax permit if I sell only on Amazon?", a: "Possibly. Marketplace laws move collection to Amazon, but some states may still expect sellers to register or file. Check each state where you have nexus, for example through FBA stock, with a sales tax adviser." },
      { q: "Does Amazon collect tax on sales from my own website?", a: "No. Amazon's collection covers sales made on Amazon. Sales through your own website are your responsibility in states where you have nexus." },
    ] },

    { kind: "p", text: "*This article explains published rules in general terms and is not tax advice. US sales tax rules vary by state; check your position with a US sales tax adviser.*" },

    { kind: "sources", items: [
      { title: "Amazon: Marketplace Tax Collection", url: "https://digprjsurvey.amazon.com/csad/help/node/202211260", note: "States with marketplace facilitator laws and effective dates; exceptions for Alabama, Colorado, New York and Alaska" },
      { title: "Amazon Seller Central: Tax calculation settings", url: "https://sellercentral.amazon.com/gp/help/external/201706700", note: "Seller responsibilities except where marketplace facilitator legislation is in effect" },
      { title: "Amazon Seller Forums (Amazon News): Marketplace Tax Collection overview in the US", url: "https://sellercentral.amazon.com/forums/t/marketplace-tax-collection-overview-in-the-us/488339?page=3", note: "Collection based on state law, no opt-out; greyed-out states in tax settings" },
      { title: "Stripe: Marketplace facilitators, what online sellers need to know", url: "https://stripe.com/resources/more/marketplace-facilitators", note: "States without statewide sales tax; Alaska; registration; own-website sales" },
      { title: "QuickBooks: Things Amazon sellers need to know about filing taxes", url: "https://quickbooks.intuit.com/r/taxes/4-things-amazon-sellers-need-know-filing-taxes/", note: "Registration and income tax remain with the seller" },
    ] },
  ],
};
