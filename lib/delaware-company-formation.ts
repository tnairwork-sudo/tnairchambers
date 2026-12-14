import type { FormationPageData } from "@/lib/formation-seo";

const handbook = "/downloads/NairCo_Delaware_CCorp_Handbook.pdf";

export const delawareFormation: FormationPageData = {
  path: "/delaware-company-formation",
  kicker: "Delaware",
  heading: "Delaware company formation.",
  metaTitle:
    "Delaware Company Formation from India and Southeast Asia | Nair & Co",
  description:
    "Form a Delaware C-Corp from India or Southeast Asia: registered agent, EIN, bank account, FEMA, ODI and LRS. Plain English from Nair & Co, New Delhi.",
  keywords: [
    "Delaware company formation",
    "Delaware C-Corp from India",
    "US company incorporation Southeast Asia",
    "Delaware C-Corp incorporation",
    "Delaware registered agent",
    "EIN foreign founder",
    "FEMA ODI Delaware",
    "Liberalised Remittance Scheme Delaware",
    "cross-border structuring",
    "Luxembourg company formation",
  ],
  serviceName: "Delaware company formation",
  serviceType: "Delaware C-Corp incorporation and cross-border structuring",
  lede: [
    `Delaware company formation is the work of creating a Delaware C-Corp, then keeping the filings. It covers a Delaware C-Corp from India, and US company incorporation from Southeast Asia: Singapore, Malaysia, Indonesia, Vietnam, Thailand and the Philippines. A founder in the United Kingdom, the United States, the United Arab Emirates, Bahrain or elsewhere meets the same Delaware rules. Indian rules apply to a person resident in India. Figures are from the [Delaware handbook](${handbook}), current as of 14 December 2026, at USD 1 = ₹92.42. Both handbooks are on the [cross-border structuring](/cross-border-structuring) page. This is general information, not legal advice.`,
  ],
  handbook: {
    href: handbook,
    title: "Delaware Handbook",
    meta: "28 pages, PDF, 3.0 MB",
    cover: "/downloads/delaware-handbook-cover.webp",
    alt: "Cover of the Nair and Co Delaware handbook: a rocket lifting off through cloud at night",
    downloadLabel: "Download the Delaware handbook",
  },
  related: [
    { href: "/luxembourg-company-formation", label: "Luxembourg company formation" },
  ],
  blocks: [
    {
      question: "What is a Delaware C-Corp?",
      level: "h2",
      paragraphs: [
        "A C-Corp is a corporation taxed on its own profits. It owns assets, signs contracts and pays its own tax. Shareholders generally risk only what they put in. US funds ask for a Delaware corporation because their papers already assume one, including the SAFE (a simple agreement for future equity) and preferred stock. An S-corporation cannot have a non-US shareholder. Federal tax on profit is a flat 21 per cent, and a dividend is taxed again in the shareholder's hands.",
      ],
    },
    {
      question: "How do I set up a Delaware C-Corp from India?",
      level: "h2",
      paragraphs: [
        "Choose the owner first, and whether an Indian company sits above the Delaware company or below it. Set the number of shares with the franchise tax in mind. Appoint a registered agent and file the certificate of incorporation. The minimum state fee is USD 109 (₹10,074). The company exists when the filing is accepted. Founders take their shares and assign the intellectual property to the company. If the shares vest, file an 83(b) election within 30 days, with no extension. Clear the Indian bank before any money is sent.",
      ],
    },
    {
      question: "Can a Singapore or Malaysian founder form a Delaware company?",
      level: "h2",
      paragraphs: [
        "Yes. Delaware has no residence test, so directors, officers and shareholders may live in Singapore, Malaysia or anywhere else. A registered agent in Delaware is still required, and tax follows people, customers and offices. A founder who is not resident in India does not use the Indian remittance scheme. Home-country exchange rules still apply to that founder. An Indian resident uses the route below even while living in Southeast Asia.",
      ],
    },
    {
      question:
        "Can a founder in Indonesia, Vietnam, Thailand or the Philippines form one too?",
      level: "h3",
      paragraphs: [
        "The Delaware rule is the same. A foreign person or company may hold the shares. US company incorporation from Southeast Asia still needs the registered agent, the certificate, a US tax number and a bank. Banks identify holders of 25 per cent or more and ask for the source of funds. Incorporation itself needs no apostille. Banks often do. India and the United States are both in the Hague Apostille Convention.",
      ],
    },
    {
      question: "What is a registered agent, and how does a foreign owner get an EIN?",
      level: "h2",
      paragraphs: [
        "The registered agent keeps a street address in Delaware and receives lawsuits and state letters. No corporation is formed, or kept on the register, without one. Nair & Co does not act as that agent. The EIN is the employer identification number, the company's US tax number. With no US Social Security number, apply by phone on +1 267-941-1099, by fax, or on Form SS-4. One EIN is issued each day. The bank, the federal return and Form 5472 all wait on it.",
      ],
    },
    {
      question: "What does a Delaware C-Corp cost to keep open?",
      level: "h2",
      paragraphs: [
        "Every corporation files an annual report by 1 March and pays franchise tax. The report fee is USD 50 (₹4,621). Counted on authorised shares, ten million shares cost USD 85,165 (₹78.71 lakh). The other method has a minimum of USD 400 (₹36,968), which is what the handbook's example pays on ten million shares and USD 500,000 of assets. On the share-count method the tax is USD 175 up to 5,000 shares, USD 250 up to 10,000, then USD 85 per further 10,000. A late report costs USD 200 (₹18,484) plus 1.5 per cent a month. Use the state's table for the year of filing.",
      ],
    },
    {
      question: "What are the FEMA and ODI rules for an Indian resident?",
      level: "h2",
      paragraphs: [
        "The Foreign Exchange Management Act, 1999 requires an Authorised Dealer bank to clear the transfer, under the Overseas Investment Rules, 2022. An Indian company may invest up to 400 per cent of audited net worth and files Form FC. A resident individual with control (10 per cent of the votes, or the right to appoint most directors) may own only an operating company with no subsidiary under it. The chain stops at two layers. Borrowed funds are not used for a stake in a start-up.",
      ],
    },
    {
      question: "What is the Liberalised Remittance Scheme limit?",
      level: "h3",
      paragraphs: [
        "USD 250,000 (₹2.31 crore) per financial year, for every foreign remittance by that person, not for this company alone. Form A2 and Form FC go through the bank. The handbook records tax collected at source of 20 per cent on remittances above ₹10 lakh in a year, and it flags the section for a check against the Income-tax Act, 2025. Investment by an Indian company is outside that collection.",
      ],
    },
    {
      question: "Can an Indian resident make the Delaware company the parent?",
      level: "h3",
      paragraphs: [
        "Putting Delaware on top, with the Indian company underneath, is a flip. A resident individual with control cannot take it: the foreign company would have a subsidiary, which Schedule III does not allow, and the handbook found no Reserve Bank text that clears one. Get the bank's view in writing first. The ordinary layout is an Indian parent with a Delaware subsidiary. A resident may also hold an operating Delaware company directly, with no subsidiary, inside the remittance cap.",
      ],
    },
    {
      question: "Where is a Delaware company tax resident?",
      level: "h2",
      paragraphs: [
        "The company is a US taxpayer wherever the owners live. Form 1120 is due on 15 April for a calendar year. Foreign ownership of 25 per cent or more, plus a deal with a related party, also means Form 5472. Skipping it costs USD 25,000 (₹23.11 lakh). India may treat the company as resident if decisions are really taken in India (place of effective management). The handbook records the 1989 treaty as capping dividend withholding at 15 per cent for a 10 per cent corporate holder, and 25 per cent otherwise. Check the treaty text. List the shares on Schedule FA.",
      ],
    },
    {
      question: "How do I open a US bank account for the company?",
      level: "h2",
      paragraphs: [
        "The bank wants the EIN, the certificate, the bylaws, the board consent and the names behind the shares. Owners at 25 per cent are identified. After a US rule of 11 August 2026, a Delaware company files no separate beneficial-ownership report. The bank asks all the same. Bring a passport, proof of address under three months old, a permanent account number and the source of funds. A corporate shareholder adds its constitution and a chart that ends with a natural person.",
      ],
    },
    {
      question: "What do I file every year?",
      level: "h2",
      paragraphs: [
        "1 March: Delaware report and franchise tax. 15 April: Form 1120 and Form 5472. Within 30 days: any 83(b) election. In India: Form FC on each investment, the annual performance report, the FLA return, and Schedule FA. Charge the group companies a price a stranger would accept, agreed before the invoice. Advocates should read Bar Council Rules 47 to 49 before a managing or salaried role.",
      ],
    },
    {
      question: "How do Delaware and a Luxembourg holding company divide the work?",
      level: "h2",
      paragraphs: [
        "Give each company one job. US venture money usually sits in the Delaware C-Corp. A Luxembourg holding company usually holds European investors and shares in several countries. Keep intellectual property where the research is done. An Indian parent can own the two companies side by side, so that one is not stacked under the other. India counts layers and stops at two. The [Luxembourg company formation](/luxembourg-company-formation) note is the European half. [Cross-border structuring](/cross-border-structuring) holds both handbooks.",
      ],
    },
  ],
};
