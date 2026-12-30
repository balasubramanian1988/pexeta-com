import type { BlogPost } from "./types";

export const shopifyMarketsFromIndiaUsUkUae: BlogPost = {
  slug: "shopify-markets-from-india-us-uk-uae",
  title: "Shopify Markets from India: Selling to the US, UK and UAE from an Indian Store",
  titleTag: "Shopify Markets for Indian Brands (2026): Local Currency, Shopify Payments, Managed Markets and US Duties",
  metaDescription:
    "What an India-based Shopify store can and can't do with Shopify Markets when selling to the US, UK and UAE: why local-currency checkout needs Shopify Payments or Adyen, why Managed Markets needs a US, Canadian or UK business, and how the end of US de minimis affects parcels.",
  excerpt:
    "Shopify Markets lets one store sell to many countries. From India, though, two features most brands want, local-currency checkout and Managed Markets, depend on where your business is based. Here's what works and what to plan around.",
  category: "Global Selling",
  author: "Pexeta Team",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  readMinutes: 6,
  keywords: [
    "shopify markets india",
    "shopify sell internationally from india",
    "shopify local currency checkout india",
    "shopify payments india",
    "shopify managed markets eligibility",
    "us de minimis shopify india",
  ],
  verifyNote:
    "Shopify set, post 2 (30 Dec 2026). Shopify Help: multiple currencies need Shopify Payments or Adyen, otherwise customers pay in store default currency; post-purchase apps default currency only; only customers in active markets can check out (Markets requirements page). Without SP/Adyen, local currency only affects display; checkout converts to default currency (Markets payments page). Showing prices in local currencies and manual exchange rates require Shopify Payments (pricing limitations page). Shopify Payments only for businesses located in supported countries; otherwise third-party provider (supported countries page). India-based merchants report SP not supported (Shopify Community). Managed Markets: Global-e merchant of record, remits taxes, local payment methods (overview); requires business based in US (non-PO box location, fulfillment location in continental US), Canada, or UK (requirements page); SP eligibility for US/CA/UK (shopify.com/international/managed). US de minimis: suspended for all countries from 29 Aug 2025 (EO 14324; CBP CSMS 66065494); continued by EO 14388 of 20 Feb 2026 and CBP interim final rules 24 Jun 2026 (Federal Register); Section 321 repealed for commercial shipments from 1 Jul 2027 (Avalara; STR). IEEPA tariffs ended 24 Feb 2026 per Zonos tracker (last updated 19 Nov 2026) - mentioned only as 'check current duty'. No legal-opinion wording. No service claims. US numbering.",
  body: [
    { kind: "p", text: "Shopify Markets lets one store sell to several countries, with each market getting its own currency, prices, languages and domain or subfolder. For an Indian brand selling to the **US, UK and UAE**, the question is less how to switch Markets on than which features work for a store whose business is based in India." },
    { kind: "quote", text: "**In short:** from an India-based store you can create markets and **show** prices in local currencies, but shoppers are **charged in your store's default currency**, because charging in local currency needs Shopify Payments or Adyen. **Managed Markets** (Global-e as merchant of record) needs a business based in the US, Canada or the UK. For US parcels, duty-free de minimis treatment has been suspended since August 29, 2025, so every shipment needs a customs entry and pays applicable duty." },

    { kind: "h2", text: "What works from an India-based store" },
    { kind: "table", headers: ["Feature", "India-based store with a third-party gateway", "What it needs"], rows: [
      ["Markets for the US, UK and UAE", "Yes", "Any plan with Markets"],
      ["Prices shown in USD, GBP or AED", "Display only; converted at checkout", "Charging in local currency needs Shopify Payments or Adyen"],
      ["Checkout charged in local currency", "No; charged in the store's default currency", "Shopify Payments or Adyen"],
      ["Manual exchange rates", "No", "Shopify Payments"],
      ["Managed Markets (Global-e)", "No", "A business based in the US, Canada or the UK, plus Shopify Payments eligibility"],
      ["Post-purchase offers in other currencies", "No", "Post-purchase apps work only in the default currency"],
    ] },

    { kind: "h2", text: "Why currency is the sticking point" },
    { kind: "p", text: "Shopify says that to accept payments in multiple currencies you need **Shopify Payments or Adyen**. With any other provider, the local-currency setting only changes how prices are **displayed**: at checkout the price converts to your store's default currency, and that is what the shopper's card is charged." },
    { kind: "p", text: "Shopify Payments is available only to businesses located in supported countries; if yours isn't listed, Shopify says you need a third-party payment provider. Indian merchants on Shopify's community forum report that Shopify Payments isn't available to them, so most India-based stores use gateways such as Razorpay, PayU or Cashfree." },
    { kind: "p", text: "In practice, an Indian store selling abroad usually sets its default currency to the one most overseas shoppers will pay in, often **USD**, and accepts that UK and UAE shoppers see their currency on the product page but are charged in USD, with their card issuer doing the conversion." },

    { kind: "h2", text: "Managed Markets: who can use it" },
    { kind: "p", text: "Managed Markets makes **Global-e** the merchant of record: it collects payment, registers for and remits taxes and duties in the destination country, and offers local payment methods. Shopify's requirements are country-specific:" },
    { kind: "ul", items: [
      "**United States:** the business is based in the US, with at least one non-PO-box location in the US and at least one fulfillment location in the continental US.",
      "**Canada:** the business is based in Canada, with a non-PO-box location and a fulfillment location there.",
      "**United Kingdom:** the business is based in the UK, with at least one fulfillment location in the UK.",
      "The business must also meet Shopify Payments eligibility for that country.",
    ] },
    { kind: "p", text: "An India-based store doesn't qualify. Brands that want Managed Markets for the US typically sell through a US entity with US fulfillment, for example from Amazon stock through [Multi-Channel Fulfillment](/blog/amazon-mcf-buy-with-prime-shopify-us) or a US 3PL." },

    { kind: "h2", text: "US parcels: the end of de minimis" },
    { kind: "ul", items: [
      "**August 29, 2025:** Executive Order 14324 suspended duty-free de minimis treatment (goods valued at $800 or less) for shipments from all countries.",
      "**February 20, 2026:** Executive Order 14388 continued the suspension.",
      "**June 24, 2026:** CBP published interim final rules suspending the exemption indefinitely for mail and non-mail shipments, with new entry processes.",
      "**July 1, 2027:** the One Big Beautiful Bill Act of 2025 repeals Section 321 de minimis for all commercial shipments.",
    ] },
    { kind: "p", text: "For a Shopify store shipping single parcels from India, each US shipment now needs a customs entry and pays applicable duty. Decide whether the shopper pays duty on delivery (DDU) or you collect it at checkout and the carrier clears it (DDP), and check the current duty rate for your product's HTS code before you price. If you also sell on Amazon.com, [shipping stock to FBA in bulk](/blog/ship-fba-inventory-india-to-us) clears customs once for the whole consignment." },

    { kind: "h2", text: "A setup checklist for an Indian store" },
    { kind: "ul", items: [
      "Create one market each for the **US**, **UK** and **UAE**, with prices set per market rather than a single converted price.",
      "Choose the store's **default currency** with your gateway in mind, since that is what shoppers are charged in.",
      "Show duties and delivery times clearly on product and checkout pages, especially for the US.",
      "Use subfolders or domains per market so search engines index each country's prices.",
      "If you export goods, look at [RoDTEP and Dak Ghar Niryat Kendras](/blog/indian-export-benefits-rodtep-dak-ghar-niryat-kendra) for export benefits and postal exports.",
    ] },

    { kind: "faq", items: [
      { q: "Can an Indian Shopify store charge customers in USD?", a: "It can make USD its default currency and charge in that. Charging each market in its own currency needs Shopify Payments or Adyen; with other gateways, local currencies are display-only and checkout converts to the default currency." },
      { q: "Is Shopify Payments available in India?", a: "Shopify Payments is available only to businesses in supported countries. Indian merchants report it isn't available to them, so India-based stores use third-party gateways." },
      { q: "Can I use Shopify Managed Markets from India?", a: "No. Managed Markets requires a business based in the US, Canada or the UK, with local locations and fulfillment, and Shopify Payments eligibility there." },
      { q: "Do US customers pay duty on parcels from India?", a: "Yes. Duty-free de minimis treatment has been suspended for all countries since August 29, 2025, so low-value shipments need a customs entry and pay applicable duties." },
    ] },

    { kind: "sources", items: [
      { title: "Shopify Help Center: Requirements and considerations for using markets", url: "https://help.shopify.com/en/manual/markets/getting-started/requirements-and-considerations", note: "Multiple currencies need Shopify Payments or Adyen; post-purchase apps; active markets" },
      { title: "Shopify Help Center: Markets payments", url: "https://help.shopify.com/en/manual/markets/payments", note: "Local currency display vs charge with other providers" },
      { title: "Shopify Help Center: Selling in local currencies, guidelines and restrictions", url: "https://help.shopify.com/en/manual/markets/pricing/limitations", note: "Manual exchange rates need Shopify Payments" },
      { title: "Shopify Help Center: Supported countries for Shopify Payments", url: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries", note: "Third-party provider if your country isn't listed" },
      { title: "Shopify Community: Local currency without Shopify Payments (India)", url: "https://community.shopify.com/t/set-up-international-store-with-local-currency-without-shopify-payments/307985", note: "Indian merchants report Shopify Payments unavailable" },
      { title: "Shopify Help Center: Overview of Managed Markets", url: "https://help.shopify.com/en/manual/markets/markets-pro/overview", note: "Global-e as merchant of record; taxes and local payment methods" },
      { title: "Shopify Help Center: Requirements for using Managed Markets", url: "https://help.shopify.com/en/manual/international/managed-markets/requirements-and-considerations", note: "US, Canada and UK business and fulfillment requirements" },
      { title: "U.S. CBP: Suspension of duty-free de minimis treatment for all countries (CSMS 66065494)", url: "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/3f01456", note: "Effective August 29, 2025" },
      { title: "Federal Register: Indefinite suspension of the de minimis exemption (June 24, 2026)", url: "https://www.federalregister.gov/documents/2026/06/24/2026-12669/indefinite-suspension-of-the-de-minimis-exemption-for-mail-shipments-and-new-postal-informal-entry", note: "EO 14388 of February 20, 2026; new entry processes" },
      { title: "Avalara: The end of de minimis", url: "https://www.avalara.com/blog/en/north-america/2024/11/de-minimis-exemption-changes-coming.html", note: "Section 321 repealed for commercial shipments from July 1, 2027" },
    ] },
  ],
};
