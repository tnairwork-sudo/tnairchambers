import type { FormationPageData } from "@/lib/formation-seo";

const handbook = "/downloads/NairCo_Luxembourg_Company_Handbook.pdf";

export const luxembourgFormation: FormationPageData = {
  path: "/luxembourg-company-formation",
  kicker: "Luxembourg",
  heading: "Luxembourg company formation.",
  metaTitle:
    "Luxembourg Company Formation: SARL, SA and Holding Company | Nair & Co",
  description:
    "Form a Luxembourg SARL or SA from India or Southeast Asia: notary, RCS, holding company, FEMA and ODI. Plain English from Nair & Co, New Delhi.",
  keywords: [
    "Luxembourg company formation",
    "Luxembourg SARL",
    "Luxembourg SA",
    "Luxembourg holding company",
    "SOPARFI",
    "Luxembourg company from India",
    "Luxembourg notary RCS",
    "FEMA ODI Luxembourg",
    "cross-border structuring",
    "Delaware company formation",
  ],
  serviceName: "Luxembourg company formation",
  serviceType:
    "Luxembourg SARL and SA incorporation, holding companies and cross-border structuring",
  lede: [
    `Luxembourg company formation is the choice of an S.à r.l. or an SA, and the question of whether it will be a Luxembourg holding company. The note is for India and for Southeast Asia: Singapore, Malaysia, Indonesia, Vietnam, Thailand and the Philippines. The steps are the same from the United Kingdom, the United States, the United Arab Emirates, Bahrain or elsewhere. Indian rules bind a person resident in India. Figures are from the [Luxembourg handbook](${handbook}) of 14 December 2026, at EUR 1 = ₹100. Both handbooks are on the [cross-border structuring](/cross-border-structuring) page. This is general information, not legal advice.`,
  ],
  handbook: {
    href: handbook,
    title: "Luxembourg Handbook",
    meta: "25 pages, PDF, 3.0 MB",
    cover: "/downloads/luxembourg-handbook-cover.webp",
    alt: "Cover of the Nair and Co Luxembourg handbook: Europe at night from orbit, with a satellite in the foreground",
    downloadLabel: "Download the Luxembourg handbook",
  },
  related: [
    { href: "/delaware-company-formation", label: "Delaware company formation" },
  ],
  blocks: [
    {
      question: "What is a Luxembourg SARL, and how is it different from an SA?",
      level: "h2",
      paragraphs: [
        "The private company is the S.à r.l., often called a Luxembourg SARL. Outsiders take shares only with shareholder approval, and managers run it. It suits a holding, a joint venture or a family business. The SA, a société anonyme, is limited by shares, run by a board, and is what investors expect when they want several share classes. The Law of 10 August 1915 governs both, and both are taxed the same way.",
      ],
    },
    {
      question: "What is a Luxembourg holding company?",
      level: "h3",
      paragraphs: [
        "SOPARFI is a label, not a third form. It is an S.à r.l. or an SA that owns shares and pays ordinary tax. Qualifying dividends and gains can come in free of Luxembourg corporate tax if the stake is held twelve months: 10 per cent, or EUR 1.2 million (₹12 crore), for dividends, and 10 per cent or EUR 6 million (₹60 crore) for a gain. Other income is taxed, and a return is still filed. A SOPARFI is not one of the old 1929 holdings, which the India treaty sets aside.",
      ],
    },
    {
      question: "What does a Luxembourg SARL cost, and how long does it take?",
      level: "h2",
      paragraphs: [
        "An S.à r.l. needs EUR 12,000 (₹12 lakh) of capital. From 2 June 2026 that cash may be paid over twelve months. An SA needs EUR 30,000 (₹30 lakh), a quarter of each share paid at the deed. Signing is one appointment, or a power of attorney notarised and apostilled. The handbook gives no week-count as a legal deadline. The bank, and Indian clearance if the money starts in India, take the time. Clear India first.",
      ],
    },
    {
      question: "How do I set up a Luxembourg company from India?",
      level: "h2",
      paragraphs: [
        "Fix the vehicle, the owners and the Indian route before anyone signs. Apostille the Indian documents and take a registered office, from a licensed agent or a lease. The Indian bank clears the money first: the remittance scheme for a resident individual, overseas investment and Form FC for a company. Capital goes into a blocked account. The notary signs and files the deed. The company then exists, is entered on the RCS (the trade register) and published in RESA.",
      ],
    },
    {
      question:
        "Can a founder in Singapore, Malaysia or elsewhere in Southeast Asia form one?",
      level: "h2",
      paragraphs: [
        "A founder in Singapore, Malaysia, Indonesia, Vietnam, Thailand, the Philippines or elsewhere can be a shareholder. The notary is in Luxembourg, in person or by apostilled power of attorney. Tax treatment depends on decisions taken there. A manager who only signs papers sent from abroad does not provide that. In 2019 the Court of Justice of the European Union refused benefits to conduit holdings. Indian remittance rules bind Indian residents. They do not bind a founder who is not resident in India.",
      ],
    },
    {
      question: "What does the Luxembourg notary file, and what are the RCS steps?",
      level: "h2",
      paragraphs: [
        "Only a Luxembourg notary signs the deed, checks identity and files it. An Indian power of attorney is notarised, then apostilled: both countries are in the Hague Convention. The RCS is the register, RESA the gazette. Beneficial owners go on the RBE within a month. Skipping that is a criminal offence, fined from EUR 1,250 (₹1.25 lakh) to EUR 1,250,000. A listed bank, lawyer, auditor or accountant may provide the registered office. A notary may not.",
      ],
    },
    {
      question: "What does substance mean, and where is the company tax resident?",
      level: "h2",
      paragraphs: [
        "Substance means decisions, minutes, books and a bank account in Luxembourg. A registered address alone is a letterbox. If decisions are taken in India, India can treat the company as resident (place of effective management) and tax worldwide income. The handbook cites the Income-tax Act, 2025 for that test. The treaty's principal purpose test can refuse benefits sought mainly for the tax result. The Delhi Income Tax Appellate Tribunal has allowed the treaty where purpose and substance were real.",
      ],
    },
    {
      question: "What tax does Luxembourg charge, and what does the India treaty cap?",
      level: "h2",
      paragraphs: [
        "For 2025 and 2026 a Luxembourg City company pays 23.87 per cent at the top: corporate income tax (14 per cent, then 16 per cent above EUR 200,000), a 7 per cent surcharge on that tax, and municipal business tax. A minimum net wealth tax is due even in a loss: EUR 535, EUR 1,605 or EUR 4,815 by balance-sheet size. Dividends outwards carry 15 per cent withholding, nil for a qualifying parent. The India treaty caps dividends, interest, royalties and fees at 10 per cent, and India may still tax a gain on Indian shares. Patents can receive an 80 per cent exemption if the company did the research. Trademarks and Indian-built intellectual property do not.",
      ],
    },
    {
      question: "What are the ODI, FEMA and LRS rules for an Indian resident?",
      level: "h2",
      paragraphs: [
        "An Authorised Dealer bank moves the money under the Foreign Exchange Management Act, 1999 and the Overseas Investment Rules, 2022. An Indian company may invest up to 400 per cent of net worth, including in a holding. A resident individual has USD 250,000 (₹2.31 crore) a year under the Liberalised Remittance Scheme, for every foreign remittance together. Control starts at 10 per cent of the votes, and then the company must be operating, with no subsidiary. Two layers is the limit. The handbook records 20 per cent tax collected at source above ₹10 lakh, with the section to be confirmed.",
      ],
    },
    {
      question: "Can an Indian resident own a Luxembourg holding company personally?",
      level: "h3",
      paragraphs: [
        "A holding company exists to own other companies. A resident at 10 per cent or more would control a company that has subsidiaries, which Schedule III does not permit. The handbook contains no definition that treats a pure holding as an operating company, so the question goes to the bank, in writing, before signature. An Indian company as shareholder uses the company route instead: up to 400 per cent of net worth, with Form FC and a yearly report. The route still has to match the facts.",
      ],
    },
    {
      question: "How do I open a Luxembourg bank account?",
      level: "h2",
      paragraphs: [
        "The notary needs a certificate that capital sits in a blocked account, so the bank comes first. Bring a passport, recent proof of address, a permanent account number and the source of funds. A subscribing company adds its constitution, a board resolution and a chart down to a person. Accounts owned from abroad take time to open.",
      ],
    },
    {
      question: "What has to be filed every year?",
      level: "h2",
      paragraphs: [
        "Approve the accounts within six months of a December year-end and file them at the RCS within a month. Later filings are surcharged. The tax return is due by 31 December of the next year. India adds Form FC, the annual performance report, the FLA return and Schedule FA. Price group dealings as a stranger would, in a contract signed first. Advocates should read Bar Council Rules 47 to 49 before a managing or salaried role.",
      ],
    },
    {
      question: "When does Luxembourg sit beside a Delaware C-Corp?",
      level: "h2",
      paragraphs: [
        "Use the Delaware company for US venture investors. Use Luxembourg for European investors, or to hold shares in several countries. Keep research in the company that holds the intellectual property. An Indian company can own a Delaware subsidiary and a Luxembourg holding as siblings. India counts each extra layer. See [Delaware company formation](/delaware-company-formation). Both handbooks are on the [cross-border structuring](/cross-border-structuring) page.",
      ],
    },
  ],
};
