/**
 * Regional country data for GCC and global Indian/South Indian/Malayali
 * diaspora landing pages (/gcc/[country] and /abroad/[country]).
 * Session times use winter (GMT) market hours unless noted otherwise.
 */

export type Regulator = { name: string; role: string; url?: string };

export type GccCountry = {
  slug: string;
  name: string;
  shortName: string;
  demonym: string;
  cities: string[];
  utcOffset: string;
  timeZone: string;
  londonOpen: string;
  goldPrime: string;
  currency: string;
  currencyNote: string;
  regulators: Regulator[];
  checks: string[];
  payoutRails?: string;
  taxNote?: string;
  swapFreeNote?: string;
  mlName: string;
  mlLocative: string;
  /** Overrides the default northern-summer note under the session table. */
  seasonNote?: string;
  /** Country-specific questions drawn from local search intent. */
  extraFaqs?: { q: string; a: string }[];
};

export const GCC_COUNTRIES: GccCountry[] = [
  {
    slug: "uae",
    name: "United Arab Emirates",
    shortName: "UAE",
    demonym: "UAE",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Al Ain", "Ras Al Khaimah"],
    utcOffset: "UTC+4",
    timeZone: "Gulf Standard Time (GST)",
    londonOpen: "12:00",
    goldPrime: "17:00 – 20:00",
    currency: "UAE dirham (AED)",
    currencyNote:
      "The dirham is pegged to the US dollar, so USD-denominated trading accounts and prop-firm rewards convert at a predictable rate, though bank FX spreads still apply.",
    payoutRails:
      "Most UAE prop-firm payouts settle via Riseworks (AED/USD SWIFT wire to Emirates NBD, FAB, ADCB, or Mashreq), direct bank wire, or audited USDC/USDT (verify VARA/bank compliance). Indian NRIs in the UAE should settle into a UAE bank account rather than an Indian NRO account.",
    taxNote:
      "Individuals in the UAE currently face 0% personal income tax on trading payouts, while corporate structures above AED 375,000 net profit can fall under the 9% UAE corporate tax regime. Keep every payout invoice and confirm your exact status with a UAE tax adviser.",
    swapFreeNote:
      "Islamic / Sharia-compliant swap-free funded accounts remove overnight riba interest on Forex and XAUUSD, though several prop firms charge a fixed weekly administration fee after a grace period (often 5 to 7 days). Verify swap-free eligibility before checkout.",
    regulators: [
      {
        name: "UAE Capital Market Authority (formerly SCA)",
        role: "Federal securities and derivatives regulator for onshore UAE",
        url: "https://www.uaecma.gov.ae/en/home.aspx",
      },
      {
        name: "Dubai Financial Services Authority (DFSA)",
        role: "Regulates firms in the Dubai International Financial Centre (DIFC)",
        url: "https://www.dfsa.ae/public-register/firms",
      },
      {
        name: "Financial Services Regulatory Authority (FSRA)",
        role: "Regulates firms in Abu Dhabi Global Market (ADGM)",
        url: "https://www.adgm.com/public-registers/fsra",
      },
    ],
    checks: [
      "If a broker says it is UAE-regulated, find the exact legal entity on the SCA/CMA, DFSA, or ADGM FSRA public register: a Dubai free-zone trade licence (DMCC/Meydan) is not a retail brokerage licence.",
      "Several well-known prop firms have Dubai offices; always check whether a firm accepts UAE residents on its live Restricted Countries list (some firms restrict their own home jurisdiction).",
      "Confirm whether Islamic swap-free accounts are available on your exact 2-step or 1-step challenge and check any post-grace-period admin fees.",
      "Use your own UAE resident bank (Emirates NBD, ADCB, FAB) or Riseworks/Wise in your exact Emirates ID name, and never route prop payouts through an Indian NRO account.",
    ],
    mlName: "യുഎഇ",
    mlLocative: "യുഎഇയിൽ",
    extraFaqs: [
      {
        q: "Are forex prop firms and funded accounts legal in Dubai and the UAE?",
        a: "Online prop firms sell simulated trading evaluations and pay independent-contractor performance rewards rather than holding retail client deposits as DFSA or SCA licensed brokers. Always verify the firm's live UAE resident acceptance (for example, FTMO, The5ers, FundedNext, BrightFunded, and Alpha Capital update country lists periodically) and verify any retail broker directly on the DFSA, FSRA, or SCA register.",
      },
      {
        q: "Are there Islamic swap-free halal forex funded accounts in the UAE?",
        a: "Yes. Several established prop firms offer swap-free (Islamic) evaluation and funded tiers with zero overnight interest on forex majors and XAUUSD. Always check whether an administration fee applies to positions held beyond a grace window, and review Sharia compliance with your own scholar.",
      },
      {
        q: "How do UAE traders withdraw prop firm payouts to Emirates NBD, ADCB, or FAB?",
        a: "Traders in Dubai, Abu Dhabi, and Sharjah typically withdraw via Riseworks SWIFT wire to their UAE IBAN or audited USDC/USDT rails. Match your Emirates ID / Passport name 100% across your prop account and bank to avoid AML compliance holds.",
      },
      {
        q: "Is there an Indian, South Indian, and Malayali forex trading community in Dubai?",
        a: "Yes. MARKOS is a Kerala-founded funded-account and forex trading community serving Malayali, Tamil, Telugu, and Indian expats across Dubai, Abu Dhabi, Sharjah, and Ajman with evening 17:00–20:00 GST Google Meet live sessions.",
      },
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    shortName: "Saudi Arabia",
    demonym: "Saudi",
    cities: ["Riyadh", "Jeddah", "Dammam", "Khobar", "Jubail", "Yanbu"],
    utcOffset: "UTC+3",
    timeZone: "Arabia Standard Time (AST)",
    londonOpen: "11:00",
    goldPrime: "16:00 – 19:00",
    currency: "Saudi riyal (SAR)",
    currencyNote:
      "The riyal is pegged to the US dollar. Rewards paid in USD convert predictably into SAR, though international bank transfer fees vary.",
    payoutRails:
      "Traders in Riyadh, Jeddah, and Dammam typically receive payouts via Riseworks international SWIFT/IBAN transfer to Al Rajhi Bank, SNB, Riyad Bank, or SAB, or multi-currency USD wallets. Confirm local bank compliance on incoming contractor wires before withdrawing.",
    taxNote:
      "Saudi Arabia levies no personal income tax on individual salaries, though systematic commercial trading or corporate structures can trigger Zakat or commercial-registration questions. Retain all payout invoices and consult a qualified KSA adviser.",
    swapFreeNote:
      "Check for explicit Islamic swap-free account options on checkout before paying any evaluation fee, and confirm whether overnight admin fees apply on XAUUSD or index positions.",
    regulators: [
      {
        name: "Capital Market Authority (CMA)",
        role: "Regulates securities activities and licenses capital-market firms in the Kingdom",
        url: "https://cma.gov.sa/en/Pages/default.aspx",
      },
      {
        name: "Saudi Central Bank (SAMA)",
        role: "Banking, payments, and financial stability regulator",
        url: "https://www.sama.gov.sa/en-us/pages/default.aspx",
      },
    ],
    checks: [
      "Confirm whether a broker is CMA-licensed in Saudi Arabia or only regulated offshore: overseas licences provide different investor protections.",
      "Prop firms operate as overseas evaluation companies; confirm Saudi Arabia acceptance and Islamic swap-free rules on the live Terms page before paying.",
      "Verify which payout rails (Riseworks SWIFT wire vs bank IBAN) settle cleanly into Al Rajhi, SNB, or SAB without unexpected rejections.",
      "Indian and Malayali professionals in Riyadh, Jeddah, and Dammam get an ideal after-work 16:00–19:00 AST London-NY overlap window for Gold and MNQ futures.",
    ],
    mlName: "സൗദി അറേബ്യ",
    mlLocative: "സൗദി അറേബ്യയിൽ",
    extraFaqs: [
      {
        q: "Are forex funded accounts legal in Saudi Arabia under CMA and SAMA?",
        a: "Online prop firms are overseas simulated evaluation providers, not CMA-licensed Saudi brokers. Verify Saudi resident acceptance in writing before buying any challenge, and use only CMA-authorised institutions for regulated domestic investing.",
      },
      {
        q: "Which Islamic swap-free prop firms accept traders in Riyadh, Jeddah, and Dammam?",
        a: "Established global firms such as FTMO, FundingPips, FundedNext, The5ers, and BrightFunded offer swap-free or Islamic options on select tiers. Always confirm live Saudi eligibility and any multi-day admin fee directly on the checkout rules page.",
      },
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    shortName: "Qatar",
    demonym: "Qatar",
    cities: ["Doha", "Al Wakrah", "Al Khor", "Lusail", "Al Rayyan"],
    utcOffset: "UTC+3",
    timeZone: "Arabia Standard Time (AST)",
    londonOpen: "11:00",
    goldPrime: "16:00 – 19:00",
    currency: "Qatari riyal (QAR)",
    currencyNote:
      "The riyal is pegged to the US dollar, so USD funded account balances and payouts translate predictably into QAR.",
    payoutRails:
      "Qatar residents typically withdraw prop-firm rewards via Riseworks SWIFT wire to QNB, CBQ, or Doha Bank IBAN accounts. Avoid unauthorized P2P crypto exchanges given Qatar Central Bank crypto restrictions.",
    taxNote:
      "Personal employment income is not taxed for individuals in Qatar, while business-sourced profits can carry local commercial obligations. Keep clean Riseworks invoices and confirm with a Qatar accountant.",
    swapFreeNote:
      "Request an Islamic swap-free account option during checkout to avoid overnight interest charges on Forex and Gold (XAUUSD).",
    regulators: [
      {
        name: "Qatar Financial Markets Authority (QFMA)",
        role: "Capital-markets regulator",
        url: "https://www.qfma.org.qa/English/Pages/default.aspx",
      },
      {
        name: "Qatar Central Bank (QCB)",
        role: "Central bank and financial-sector regulator",
        url: "https://www.qcb.gov.qa/en/Pages/default.aspx",
      },
      {
        name: "Qatar Financial Centre Regulatory Authority (QFCRA)",
        role: "Regulates firms in the Qatar Financial Centre",
        url: "https://www.qfcra.com/",
      },
    ],
    checks: [
      "Verify any 'Qatar-regulated' claim directly on the QFMA, QCB, or QFCRA public register.",
      "Confirm Qatar residency eligibility and bank-wire (Riseworks/SWIFT) payout support before paying any prop-firm challenge fee, as crypto rails are restricted locally.",
      "Never transfer QAR to a personal account or Telegram agent promising to open or pass a funded account.",
      "Trade the clean 16:00–19:00 AST London-NY overlap after Doha office hours with strict 0.5% risk per trade.",
    ],
    mlName: "ഖത്തർ",
    mlLocative: "ഖത്തറിൽ",
    extraFaqs: [
      {
        q: "How do forex traders in Doha, Qatar withdraw funded account payouts safely?",
        a: "Because Qatar Central Bank restricts domestic virtual-asset trading, Qatar residents should prioritize prop firms supporting Riseworks direct SWIFT/IBAN bank wires to QNB, Commercial Bank, or Doha Bank with matching QID/Passport KYC.",
      },
      {
        q: "Is there an Indian and Malayali trading community in Qatar?",
        a: "Yes. MARKOS connects Malayali, Tamil, Telugu, and Indian traders across Doha, Al Wakrah, and Lusail with evening 16:00–19:00 AST Google Meet sessions in Malayalam and English.",
      },
    ],
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    shortName: "Kuwait",
    demonym: "Kuwait",
    cities: ["Kuwait City", "Salmiya", "Farwaniya", "Mangaf", "Hawalli", "Abbasiya"],
    utcOffset: "UTC+3",
    timeZone: "Arabia Standard Time (AST)",
    londonOpen: "11:00",
    goldPrime: "16:00 – 19:00",
    currency: "Kuwaiti dinar (KWD)",
    currencyNote:
      "The dinar is managed against a basket of currencies rather than a pure dollar peg, so the KWD value of a USD reward moves slightly day to day.",
    payoutRails:
      "Kuwait residents generally settle funded-account payouts via Riseworks SWIFT/IBAN bank wire to NBK, KFH, Gulf Bank, or Boubyan Bank. Avoid unauthorized crypto P2P swaps due to CBK/CMA virtual-asset prohibitions.",
    taxNote:
      "Kuwait has no personal income tax for individual expats, though keeping official contractor payout invoices is essential for bank compliance checks when receiving international USD wires.",
    swapFreeNote:
      "Select Islamic swap-free tiers where offered and verify overnight holding conditions before entering multi-day forex or gold trades.",
    regulators: [
      {
        name: "Capital Markets Authority (CMA Kuwait)",
        role: "Securities and capital-markets regulator",
        url: "https://www.cma.gov.kw/en/",
      },
      {
        name: "Central Bank of Kuwait (CBK)",
        role: "Banking and payments regulator",
        url: "https://www.cbk.gov.kw/en",
      },
    ],
    checks: [
      "Verify any broker claiming Kuwait regulation directly with CMA Kuwait or CBK.",
      "Because KWD tracks a currency basket, manage risk in USD and convert only on verified Riseworks/SWIFT bank withdrawals.",
      "Confirm Kuwait acceptance and bank-wire payout availability before purchasing a challenge (avoid crypto-only firms given CBK circulars).",
      "Ignore WhatsApp or Instagram 'guaranteed monthly profit' or account-management offers.",
    ],
    mlName: "കുവൈറ്റ്",
    mlLocative: "കുവൈറ്റിൽ",
    extraFaqs: [
      {
        q: "Is there a list of Malayali trading companies or communities in Kuwait?",
        a: "There is no official list of 'Malayali' trading companies. Always check broker licences directly with Kuwait's Capital Markets Authority. MARKOS is a Kerala-founded education community serving Malayali and Indian expats in Salmiya, Farwaniya, Hawalli, and Mangaf, not a broker.",
      },
      {
        q: "What is the safest prop firm payout method in Kuwait?",
        a: "Choose established prop firms that disburse via Riseworks international SWIFT/IBAN bank wire into your Kuwaiti bank account (such as NBK, KFH, or Gulf Bank) rather than crypto-only wallets, keeping every invoice for bank verification.",
      },
    ],
  },
  {
    slug: "oman",
    name: "Oman",
    shortName: "Oman",
    demonym: "Omani",
    cities: ["Muscat", "Salalah", "Sohar", "Nizwa", "Seeb", "Ruwi"],
    utcOffset: "UTC+4",
    timeZone: "Gulf Standard Time (GST)",
    londonOpen: "12:00",
    goldPrime: "17:00 – 20:00",
    currency: "Omani rial (OMR)",
    currencyNote:
      "The rial is pegged to the US dollar, so USD funded balances and rewards translate predictably into OMR.",
    payoutRails:
      "Oman residents typically settle rewards via Riseworks SWIFT wire to Bank Muscat, NBO, or Bank Dhofar IBAN accounts, or multi-currency wallets matching Passport/Resident Card KYC.",
    taxNote:
      "Keep downloadable prop-firm reward invoices and bank credit advices in OMR/USD for personal banking transparency and future local tax-law updates.",
    swapFreeNote:
      "Check swap-free Islamic account eligibility on checkout if holding XAUUSD or forex positions overnight.",
    regulators: [
      {
        name: "Financial Services Authority (FSA)",
        role: "Capital-market and insurance regulator (formerly the Capital Market Authority)",
        url: "https://fsa.gov.om/",
      },
      {
        name: "Central Bank of Oman (CBO)",
        role: "Banking and payments regulator",
        url: "https://cbo.gov.om/",
      },
    ],
    checks: [
      "Check any local-regulation claim on Oman's Financial Services Authority (FSA) register.",
      "Confirm Oman residency acceptance and Riseworks/SWIFT bank-wire compatibility with Bank Muscat or your local bank before buying.",
      "Oman shares UAE time (GST), so the 17:00–20:00 GST gold overlap fits cleanly after Muscat office shifts.",
      "Never deposit OMR with an informal agent or 'account manager' on Telegram or WhatsApp.",
    ],
    mlName: "ഒമാൻ",
    mlLocative: "ഒമാനിൽ",
    extraFaqs: [
      {
        q: "Can Indian and Malayali expats in Muscat, Oman trade forex funded accounts?",
        a: "Yes, provided the specific prop firm accepts Oman residents and supports clean Riseworks/SWIFT payouts to Oman banks. Oman's 17:00–20:00 GST window aligns directly with MARKOS's weekday Malayalam and English Google Meet desk.",
      },
    ],
  },
  {
    slug: "bahrain",
    name: "Bahrain",
    shortName: "Bahrain",
    demonym: "Bahrain",
    cities: ["Manama", "Muharraq", "Riffa", "Seef"],
    utcOffset: "UTC+3",
    timeZone: "Arabia Standard Time (AST)",
    londonOpen: "11:00",
    goldPrime: "16:00 – 19:00",
    currency: "Bahraini dinar (BHD)",
    currencyNote:
      "The dinar is pegged to the US dollar, so USD trading balances and prop-firm payouts convert predictably into BHD.",
    payoutRails:
      "Bahrain residents commonly use Riseworks SWIFT/IBAN bank transfers (NBB, BBK, Benefit-linked banks) or CBB-licensed regulated crypto rails where permitted.",
    taxNote:
      "Bahrain levies 0% personal income tax on individuals; still retain full payout certificates and contractor invoices for bank AML inquiries.",
    swapFreeNote:
      "Verify Islamic swap-free options and multi-day admin fee schedules before starting any forex or gold evaluation.",
    regulators: [
      {
        name: "Central Bank of Bahrain (CBB)",
        role: "Single regulator for banking, insurance, capital markets, and licensed crypto-asset services",
        url: "https://www.cbb.gov.bh/",
      },
    ],
    checks: [
      "Bahrain has a single financial regulator: verify every 'Bahrain-licensed' claim on the CBB register.",
      "Some brokers and prop firms list Bahrain under restricted jurisdictions: always read the live eligibility list before checkout.",
      "Check Riseworks or SWIFT wire availability into your Bahrain IBAN account and match your CPR/Passport name exactly.",
      "Trade the 16:00–19:00 AST London-NY overlap with fixed 0.25%–0.50% risk per trade.",
    ],
    mlName: "ബഹ്റൈൻ",
    mlLocative: "ബഹ്റൈനിൽ",
    extraFaqs: [
      {
        q: "Are forex funded accounts available for Indian and Malayali traders in Bahrain?",
        a: "Several international prop firms accept Bahrain residents, though country lists change periodically. Always check live Bahrain eligibility and Riseworks/SWIFT payout support first, and verify any local retail broker directly with the Central Bank of Bahrain (CBB).",
      },
    ],
  },
];

export function getGccCountry(slug: string) {
  return GCC_COUNTRIES.find((country) => country.slug === slug);
}

/** Global Indian, South Indian & Malayali diaspora communities outside the GCC. */
export const ABROAD_COUNTRIES: GccCountry[] = [
  {
    slug: "canada",
    name: "Canada",
    shortName: "Canada",
    demonym: "Canadian",
    cities: ["Toronto", "Brampton", "Mississauga", "Vancouver", "Surrey", "Calgary", "Ottawa"],
    utcOffset: "UTC-5 (Toronto)",
    timeZone: "Eastern Time (ET)",
    londonOpen: "03:00",
    goldPrime: "08:00 – 11:00",
    currency: "Canadian dollar (CAD)",
    currencyNote:
      "The Canadian dollar floats freely against the US dollar, so settling into a multi-currency USD/CAD account (such as Wise) helps reduce bank FX conversion spreads.",
    payoutRails:
      "Canadian traders typically withdraw via Riseworks CAD local EFT rail, Wise CAD/USD accounts, or international SWIFT wire (native Interac e-Transfer is rarely supported directly by offshore prop firms; route Riseworks/Wise to your Canadian bank instead). Using Wise/Revolut also avoids occasional TD/RBC card blocks on offshore challenge checkouts.",
    taxNote:
      "The Canada Revenue Agency (CRA) typically treats active, recurring prop-firm performance payouts as 100% taxable Business Income (not 50% capital gains), while challenge fees and charting software may be deductible business expenses. Consult a Canadian CPA.",
    regulators: [
      {
        name: "Canadian Investment Regulatory Organization (CIRO)",
        role: "National self-regulatory organisation for investment dealers across Canada",
        url: "https://www.ciro.ca/",
      },
      {
        name: "Canadian Securities Administrators (CSA / OSC / AMF)",
        role: "Provincial securities regulators including Ontario (OSC), BC (BCSC), Alberta (ASC), and Quebec (AMF)",
        url: "https://www.securities-administrators.ca/",
      },
    ],
    checks: [
      "Check that any retail forex broker is a CIRO-regulated dealer registered in your exact province (Ontario OSC and Quebec AMF enforce strict derivatives rules).",
      "Several prop firms restrict Canadian or Ontario/Quebec residents: ALWAYS verify Canada and provincial eligibility on the firm's live FAQ before paying.",
      "London–New York overlap runs 08:00–11:00 ET in Toronto/Brampton/Mississauga (05:00–08:00 PT in Vancouver/Surrey), fitting morning pre-work schedules cleanly.",
      "Track all evaluation fees and Riseworks/Wise payouts in CAD for CRA business-income reporting.",
    ],
    mlName: "കാനഡ",
    mlLocative: "കാനഡയിൽ",
    seasonNote:
      "Times shown for Toronto, Brampton, and Mississauga (Eastern Time). Calgary is 2 hours earlier (MT) and Vancouver/Surrey is 3 hours earlier (PT).",
    extraFaqs: [
      {
        q: "Are forex prop firms legal in Canada (Ontario, BC, Alberta, Quebec) in 2026?",
        a: "Online prop firms operate as simulated trading evaluation companies rather than CIRO-regulated retail brokers. However, several firms restrict Canadian or Ontario/Quebec residents due to OSC and AMF rules, so always verify Canada and provincial acceptance in writing before paying any fee.",
      },
      {
        q: "How are prop firm payouts taxed by the CRA in Canada?",
        a: "Because prop-firm rewards are paid as independent-contractor performance splits rather than passive stock appreciation, the CRA typically treats them as 100% taxable business income rather than 50% capital gains. Keep every evaluation receipt and Riseworks statement for your Canadian CPA.",
      },
      {
        q: "How do Indian and Malayali traders in Toronto, Brampton, or Vancouver withdraw CAD payouts?",
        a: "Most Canadian funded traders withdraw via Riseworks local CAD EFT or Wise USD-to-CAD conversion rather than direct Interac e-Transfer, avoiding high retail bank FX fees.",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    shortName: "Australia",
    demonym: "Australian",
    cities: ["Melbourne", "Sydney", "Brisbane", "Perth", "Adelaide", "Parramatta"],
    utcOffset: "UTC+10 / UTC+11 (AEST / AEDT)",
    timeZone: "Australian Eastern Time (AEST / AEDT)",
    londonOpen: "19:00",
    goldPrime: "00:00 – 03:00",
    currency: "Australian dollar (AUD)",
    currencyNote:
      "The Australian dollar floats against the US dollar, so holding payouts in a Wise/Revolut USD wallet or converting via Riseworks AUD local rails helps lower bank FX spreads.",
    payoutRails:
      "Australian traders typically withdraw via Riseworks AUD local bank rail (NPP/Osko), Wise AUD/USD accounts, or SWIFT wire (verify whether PayID is supported via your intermediary). Keep all payouts in your Australian resident bank rather than an Indian NRO account.",
    taxNote:
      "The Australian Taxation Office (ATO) generally classifies systematic prop-firm contractor splits as ordinary assessable or business income (potentially under an ABN), NOT eligible for the 50% capital gains tax (CGT) discount. Confirm deductions and reporting with an Australian registered tax agent.",
    regulators: [
      {
        name: "Australian Securities and Investments Commission (ASIC)",
        role: "Regulates AFSL financial services and caps retail CFD leverage at 1:30 in Australia",
        url: "https://www.asic.gov.au/",
      },
      {
        name: "Moneysmart (ASIC)",
        role: "ASIC's consumer portal for licence verification and scam warnings",
        url: "https://moneysmart.gov.au/",
      },
    ],
    checks: [
      "Verify any retail CFD broker holds an Australian Financial Services Licence (AFSL) on ASIC's register; note that online prop-firm challenges are not AFSL-licensed or covered by AFCA.",
      "ASIC caps retail CFD leverage at 1:30: compare AU-friendly prop firms (such as Blueberry Funded, FTMO, The5ers, BrightFunded, and FundingPips) on static drawdown and AUD payout rails.",
      "Perth traders get the prime London–NY gold overlap at 21:00–00:00 AWST; Sydney/Melbourne/Brisbane traders often focus on Tokyo/Asian open or London open (17:00–19:00 AEST/AEDT).",
      "Save every Riseworks and Wise AUD payout statement for ATO ordinary-income reporting.",
    ],
    mlName: "ഓസ്ട്രേലിയ",
    mlLocative: "ഓസ്ട്രേലിയയിൽ",
    seasonNote:
      "Times shown for Sydney and Melbourne in Australian summer (AEDT, Oct–Apr). In Australian winter (AEST) the London–NY gold overlap shifts ~2 hours earlier (roughly 22:00 – 01:00 AEST); Perth (AWST) is 2–3 hours behind Sydney.",
    extraFaqs: [
      {
        q: "Are forex prop firms regulated by ASIC in Australia?",
        a: "No. ASIC regulates AFSL-licensed retail forex and CFD brokers (enforcing a 1:30 retail leverage cap), whereas online prop firms sell simulated trading evaluations outside retail client-deposit licensing. Always verify live Australia eligibility and withdrawal track records before paying.",
      },
      {
        q: "How does the ATO tax prop firm payouts in Australia?",
        a: "Regular prop-firm reward splits are typically treated by the ATO as ordinary assessable or business income (not capital gains eligible for the 50% CGT discount). Keep challenge invoices and Wise/Riseworks AUD statements for your registered Australian tax agent.",
      },
      {
        q: "Which funded accounts work well for Indian and Malayali traders in Melbourne, Sydney, Brisbane, and Perth?",
        a: "Traders across Australia commonly compare Blueberry Funded, BrightFunded, FTMO, The5ers, and FundingPips for static 2-step drawdown clarity, clean MT5/cTrader feeds, and low-fee AUD withdrawals via Riseworks or Wise.",
      },
    ],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    shortName: "UK",
    demonym: "UK",
    cities: ["London", "Birmingham", "Manchester", "Leicester", "Slough", "Hounslow", "Edinburgh"],
    utcOffset: "UTC+0 / UTC+1 (GMT / BST)",
    timeZone: "Greenwich Mean Time (GMT / BST)",
    londonOpen: "08:00",
    goldPrime: "13:00 – 16:00",
    currency: "British pound (GBP)",
    currencyNote:
      "Most prop firms price evaluations and payouts in USD or EUR, so settling via Riseworks GBP Faster Payments or a Wise/Revolut multi-currency wallet avoids retail UK bank FX fees.",
    payoutRails:
      "UK traders commonly withdraw via Riseworks GBP Faster Payments (FPS), Wise GBP/USD accounts, Revolut, Monzo, or SWIFT wire.",
    taxNote:
      "Important HMRC distinction: unlike FCA-regulated UK financial spread betting, prop-firm performance payouts are NOT tax-free spread betting. HMRC typically treats recurring prop splits as taxable self-employed or miscellaneous income under Self Assessment (Income Tax + National Insurance). Consult a UK accountant.",
    swapFreeNote:
      "Many UK-eligible prop firms (FTMO, FundedNext, FundingPips, The5ers, BrightFunded) offer swap-free / Islamic account modes for traders avoiding overnight interest.",
    regulators: [
      {
        name: "Financial Conduct Authority (FCA)",
        role: "Regulates financial services, retail CFD brokers, and leverage caps in the UK",
        url: "https://register.fca.org.uk/",
      },
      {
        name: "FCA ScamSmart",
        role: "Official FCA warning list for unauthorised trading firms and clone scams",
        url: "https://www.fca.org.uk/scamsmart",
      },
    ],
    checks: [
      "Verify any UK retail broker on the official FCA Register and check FCA ScamSmart; remember FSCS protection does not cover unregulated prop-firm challenge balances.",
      "Compare the best forex funded accounts in the UK on static vs trailing drawdown, GBP Faster Payments / Wise payout fees, and tight London-session spreads on GBPUSD, EURUSD, and XAUUSD.",
      "UK traders sit directly in the London open (08:00 GMT/BST) and London–New York overlap (13:00–16:00 GMT/BST), ideal for both Gold and NASDAQ (MNQ) sessions.",
      "Record every GBP payout invoice for HMRC Self Assessment: do not assume prop splits are tax-free like UK spread betting.",
    ],
    mlName: "യുകെ",
    mlLocative: "യുകെയിൽ",
    seasonNote:
      "Times shown in GMT (winter). During British Summer Time (BST, late March to late October), London open stays at 08:00 local time and the New York overlap stays aligned at 13:00 – 16:00 BST.",
    extraFaqs: [
      {
        q: "What is the best forex funded account in the UK for 2026?",
        a: "UK traders generally have broad access to established firms including BrightFunded, FTMO, The5ers, FundingPips, and Alpha Capital Group. Compare static 2-step drawdown rules, GBP Faster Payments / Wise withdrawal fees, and London-session XAUUSD spreads before paying.",
      },
      {
        q: "Are prop firm payouts tax-free spread betting under HMRC in the UK?",
        a: "No. Prop-firm payouts are independent-contractor performance rewards on simulated accounts, NOT FCA-regulated spread betting. HMRC generally treats recurring prop payouts as taxable income under Self Assessment; keep full invoices and confirm with a UK accountant.",
      },
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    shortName: "Germany",
    demonym: "German",
    cities: ["Berlin", "Munich", "Frankfurt", "Stuttgart", "Hamburg", "Düsseldorf"],
    utcOffset: "UTC+1 / UTC+2 (CET / CEST)",
    timeZone: "Central European Time (CET / CEST)",
    londonOpen: "09:00",
    goldPrime: "14:00 – 17:00",
    currency: "Euro (EUR)",
    currencyNote:
      "Many prop firms offer EUR-denominated evaluations or EUR SEPA payouts; converting USD payouts via Riseworks SEPA or Wise EUR IBAN keeps FX fees far lower than traditional German Sparkasse/Deutsche Bank wires.",
    payoutRails:
      "German traders typically withdraw via Riseworks SEPA / SEPA Instant (EUR IBAN), Wise EUR, or Revolut EU IBAN. Keep contractor payout invoices ready for German bank AML compliance checks.",
    taxNote:
      "Critical Finanzamt rule: systematic prop-firm payouts in Germany are generally classified as commercial/business income (Gewerbebetrieb under § 15 EStG, progressive income tax + potential Gewerbesteuer), NOT flat 25% Abgeltungsteuer (§ 20 EStG). Confirm Gewerbeanmeldung and filing rules with a German Steuerberater.",
    regulators: [
      {
        name: "Federal Financial Supervisory Authority (BaFin)",
        role: "Regulates financial services, banks, and CFD brokers serving Germany under EU ESMA rules",
        url: "https://portal.mvp.bafin.de/database/InstInfo/",
      },
    ],
    checks: [
      "Verify any retail broker on the official BaFin database; EU ESMA rules cap retail CFD leverage at 1:30 with negative balance protection, which is why many German traders explore simulated prop evaluations.",
      "Confirm EUR SEPA / Riseworks payout support and transparent invoice generation so your German bank (N26, ING, Commerzbank, Deutsche Bank, Sparkasse) clears incoming payouts cleanly.",
      "Berlin, Munich, Frankfurt, Stuttgart, and Hamburg sit in the ideal European window: Frankfurt open (08:00 CET), London open (09:00 CET), and Gold/NY overlap (14:00–17:00 CET).",
      "Speak with a Steuerberater before scaling payouts: Finanzamt usually treats recurring prop splits as Gewerbebetrieb rather than 25% Abgeltungsteuer.",
    ],
    mlName: "ജർമ്മനി",
    mlLocative: "ജർമ്മനിയിൽ",
    seasonNote:
      "Times shown in CET (winter). During Central European Summer Time (CEST, late March to late October), London open stays at 09:00 local time and the New York overlap remains 14:00 – 17:00 CEST.",
    extraFaqs: [
      {
        q: "Is prop trading legal in Germany under BaFin and ESMA rules?",
        a: "Yes, simulated prop-firm evaluations are generally accessible to German residents as independent-contractor skill programmes rather than BaFin-licensed retail CFD brokerage accounts. Always verify live EU/Germany eligibility and check any retail broker directly in the BaFin database.",
      },
      {
        q: "How are prop firm payouts taxed by the Finanzamt in Germany?",
        a: "Unlike personal stock/ETF profits taxed at flat 25% Abgeltungsteuer (§ 20 EStG), recurring prop-firm performance splits are commonly classified as business income (Gewerbebetrieb, § 15 EStG) requiring proper invoicing and potentially a Gewerbeanmeldung. Always confirm with a German Steuerberater.",
      },
      {
        q: "Is there an English and Malayalam forex trading community for Indian expats in Germany?",
        a: "Yes. MARKOS supports Indian, South Indian, and Malayali professionals and students across Berlin, Munich, Frankfurt, Stuttgart, and Hamburg with live 14:00–17:00 CET overlap sessions and strict 0.5% risk frameworks.",
      },
    ],
  },
  {
    slug: "ireland",
    name: "Ireland",
    shortName: "Ireland",
    demonym: "Irish",
    cities: ["Dublin", "Cork", "Galway", "Limerick", "Waterford"],
    utcOffset: "UTC+0 / UTC+1 (GMT / IST)",
    timeZone: "Irish Standard Time (GMT / IST)",
    londonOpen: "08:00",
    goldPrime: "13:00 – 16:00",
    currency: "Euro (EUR)",
    currencyNote:
      "Choose EUR SEPA Instant or Wise/Revolut multi-currency wallets to avoid heavy USD-to-EUR retail bank conversion spreads at AIB or Bank of Ireland.",
    payoutRails:
      "Traders in Dublin, Cork, and Galway typically settle via Riseworks SEPA Instant EUR, Revolut EU IBAN, or Wise EUR into AIB, Bank of Ireland, or PTSB.",
    taxNote:
      "Irish Revenue evaluates frequent prop-firm payouts under the 'Badges of Trade' test: systematic contractor payouts are typically declared via Form 11 (Case I/II income tax + USC + PRSI). Confirm your exact filing obligations with an Irish accountant.",
    regulators: [
      {
        name: "Central Bank of Ireland (CBI)",
        role: "Regulates financial services and MiFID investment firms in Ireland under EU ESMA rules",
        url: "https://registers.centralbank.ie/",
      },
    ],
    checks: [
      "Verify any retail broker on the Central Bank of Ireland register before depositing personal EUR funds.",
      "Compare EU-friendly prop firms (BrightFunded, FTMO, The5ers, FundingPips, Alpha Capital) on static 2-step drawdown and SEPA Instant EUR withdrawal speed.",
      "Ireland aligns directly with London open (08:00) and the London–NY gold overlap (13:00–16:00), popular among Indian and Malayali healthcare/IT professionals in Dublin and Cork.",
      "Keep all Riseworks/SEPA payout invoices in EUR for Irish Revenue Form 11 self-assessment.",
    ],
    mlName: "അയർലൻഡ്",
    mlLocative: "അയർലൻഡിൽ",
    seasonNote:
      "Ireland shares London market hours year-round (GMT in winter, IST/UTC+1 in summer): London open stays at 08:00 and the Gold overlap stays at 13:00 – 16:00.",
    extraFaqs: [
      {
        q: "Are forex funded accounts available and taxed in Ireland?",
        a: "Yes. Major prop firms accept Irish residents and pay via SEPA EUR or Riseworks. Irish Revenue may assess systematic prop-firm contractor rewards as taxable income (Form 11 + USC + PRSI) under the Badges of Trade framework; consult an Irish tax adviser.",
      },
      {
        q: "Can Malayali and Indian nurses or IT professionals in Dublin join MARKOS?",
        a: "Yes. MARKOS serves Malayali and Indian traders across Dublin, Cork, Galway, and Limerick with shift-friendly session playbooks, live Google Meet reviews, and WhatsApp mentor support.",
      },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    shortName: "Singapore",
    demonym: "Singapore",
    cities: ["Singapore", "Jurong", "Tampines", "Woodlands", "Marina Bay"],
    utcOffset: "UTC+8",
    timeZone: "Singapore Time (SGT)",
    londonOpen: "16:00",
    goldPrime: "21:00 – 00:00",
    currency: "Singapore dollar (SGD)",
    currencyNote:
      "SGD floats against USD; using Riseworks, Wise SGD/USD, or multi-currency DBS/OCBC/UOB accounts minimizes conversion costs on USD prop payouts.",
    payoutRails:
      "Singapore traders typically receive payouts via Riseworks, Wise SGD/USD, or SWIFT wire to DBS, OCBC, or UOB (note that native PayNow/FAST is rarely offered directly by offshore prop firms; withdraw to Wise/Riseworks first, then transfer to local SGD bank).",
    taxNote:
      "Singapore has no general capital gains tax, but IRAS applies the 'badges of trade' test to frequent, systematic profit-seeking activity: regular prop-firm contractor rewards may be assessable as income. Confirm with a Singapore tax adviser.",
    regulators: [
      {
        name: "Monetary Authority of Singapore (MAS)",
        role: "Central bank and integrated regulator for Capital Markets Services (CMS) brokers in Singapore",
        url: "https://eservices.mas.gov.sg/fid",
      },
    ],
    checks: [
      "Verify any retail forex/CFD broker in the MAS Financial Institutions Directory and check the MAS Investor Alert List before depositing SGD.",
      "Online prop firms are overseas simulated evaluation providers rather than MAS-licensed CMS brokers; confirm Singapore eligibility and USD-to-SGD payout fees upfront.",
      "Singapore's evening window (16:00 SGT London open; 21:00–00:00 SGT London–NY overlap) fits working Tamil, Malayali, and Indian professionals cleanly after office hours.",
      "Keep complete Wise/Riseworks payout logs in SGD for IRAS record-keeping.",
    ],
    mlName: "സിംഗപ്പൂർ",
    mlLocative: "സിംഗപ്പൂരിൽ",
    seasonNote:
      "Singapore does not observe daylight saving time. In northern summer (late March to late October), London opens at 15:00 SGT and the Gold overlap runs 20:00 – 23:00 SGT.",
    extraFaqs: [
      {
        q: "Are forex prop firms legal in Singapore under MAS?",
        a: "Online prop firms operate as international simulated evaluation platforms rather than MAS-licensed retail brokers. Always verify Singapore resident acceptance before buying, check the MAS Investor Alert List for any retail broker, and consult a tax adviser on IRAS income classification.",
      },
      {
        q: "What is the best time to trade XAUUSD and forex from Singapore?",
        a: "London open starts at 15:00–16:00 SGT and the high-liquidity London–New York overlap runs 20:00–23:00 SGT (summer) / 21:00–00:00 SGT (winter), ideal for evening after-work execution.",
      },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    shortName: "New Zealand",
    demonym: "New Zealand",
    cities: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
    utcOffset: "UTC+12 / UTC+13 (NZST / NZDT)",
    timeZone: "New Zealand Time (NZST / NZDT)",
    londonOpen: "21:00",
    goldPrime: "02:00 – 05:00",
    currency: "New Zealand dollar (NZD)",
    currencyNote:
      "NZD floats against USD; using Riseworks or Wise NZD/USD accounts reduces international SWIFT wire spreads into ANZ, ASB, BNZ, or Westpac.",
    payoutRails:
      "New Zealand traders typically withdraw via Riseworks, Wise NZD/USD multi-currency accounts, or direct NZD SWIFT bank wire.",
    taxNote:
      "New Zealand has no general capital gains tax, but Inland Revenue (IRD) taxes systematic profit-intent trading and contractor performance rewards as ordinary assessable income. Keep NZD records for your NZ accountant.",
    regulators: [
      {
        name: "Financial Markets Authority (FMA)",
        role: "Regulates derivatives issuers and financial service providers in New Zealand",
        url: "https://www.fma.govt.nz/",
      },
    ],
    checks: [
      "Verify any retail forex/CFD broker is a licensed derivatives issuer on the FMA New Zealand register.",
      "Compare NZ-friendly prop firms (FTMO, The5ers, BrightFunded, FundingPips, Blueberry Funded) on static drawdown and Wise/Riseworks NZD withdrawal costs.",
      "In Auckland and Wellington, Asian/Sydney sessions (morning) and London open (19:00–21:00 NZST/NZDT) are far more sustainable than staying up until 03:00 for New York overlap.",
      "Record all NZD challenge fees and payouts cleanly for IRD income-tax reporting.",
    ],
    mlName: "ന്യൂസിലൻഡ്",
    mlLocative: "ന്യൂസിലൻഡിൽ",
    seasonNote:
      "Times shown for New Zealand summer (NZDT, late Sep to early Apr). In NZ winter (NZST), London opens around 19:00 NZST, an ideal evening session for Auckland and Wellington traders.",
    extraFaqs: [
      {
        q: "Are prop firms legal and taxable under FMA and IRD in New Zealand?",
        a: "Online prop firms operate as simulated evaluations rather than FMA-licensed derivatives issuers. Under IRD rules, recurring performance-split payouts earned with profit intent are typically assessable as ordinary income; confirm with a New Zealand accountant.",
      },
    ],
  },
  {
    slug: "usa",
    name: "United States",
    shortName: "USA",
    demonym: "US",
    cities: ["New York", "Houston", "Dallas", "Chicago", "San Jose", "Edison", "Atlanta", "Seattle"],
    utcOffset: "UTC-5 (EST)",
    timeZone: "Eastern Time (ET)",
    londonOpen: "03:00",
    goldPrime: "08:00 – 11:00",
    currency: "US dollar (USD)",
    currencyNote:
      "USD-denominated accounts and payouts eliminate foreign-exchange conversion spreads for US residents, though 1099-NEC / federal & state tax reporting applies to prop-firm rewards.",
    payoutRails:
      "US futures and prop traders typically withdraw via direct ACH bank transfer, Riseworks USD, Plane/Deel, or domestic wire with 1099-NEC contractor documentation.",
    taxNote:
      "Prop-firm performance splits in the USA are generally reported as independent-contractor income (Form 1099-NEC / Schedule C), separate from Section 1256 regulated personal futures brokerage accounts. Confirm deductions with a US CPA.",
    regulators: [
      {
        name: "Commodity Futures Trading Commission (CFTC)",
        role: "Regulates US futures, options, and retail off-exchange forex markets",
        url: "https://www.cftc.gov/",
      },
      {
        name: "National Futures Association (NFA)",
        role: "Self-regulatory organisation for US futures and retail forex dealers (check BASIC registry)",
        url: "https://www.nfa.futures.org/basicnet/",
      },
    ],
    checks: [
      "Many offshore CFD forex prop firms restrict US residents due to CFTC/NFA regulations. ALWAYS verify US residency eligibility in writing before paying any fee.",
      "US traders who want NASDAQ (MNQ/NQ), S&P 500 (MES/ES), or Gold (MGC) funded accounts typically choose US-compliant CME futures prop firms on Tradovate, Rithmic, or TradingView.",
      "New York cash open (09:30 ET) and the 08:00–11:00 ET overlap deliver peak liquidity for MNQ futures and XAUUSD structure.",
      "Save every evaluation receipt and 1099 payout form for your CPA at US federal/state tax time.",
    ],
    mlName: "അമേരിക്ക",
    mlLocative: "അമേരിക്കയിൽ",
    seasonNote:
      "Times shown for Eastern Time (New York, Edison, Atlanta). Central Time (Chicago/Dallas/Houston) is 1 hour earlier; Pacific Time (San Jose/Seattle/LA) is 3 hours earlier.",
    extraFaqs: [
      {
        q: "What is the best forex funded account in the USA in 2026?",
        a: "Because US CFTC/NFA rules restrict most offshore CFD prop firms from accepting US clients, the safest path for US residents is either a US-accepted CME futures prop firm trading MNQ (Micro E-mini Nasdaq-100), MES, and MGC (Micro Gold) via Tradovate/TradingView, or a verified US-eligible program. Always verify the restricted-countries list before checkout.",
      },
      {
        q: "Can US traders join MARKOS daily Google Meet mentor sessions?",
        a: "Yes. Our London–New York overlap analysis runs during the US morning window (08:00–11:00 ET), making it easy for US forex and NASDAQ (MNQ) futures traders to study live risk sizing and trade reviews.",
      },
    ],
  },
];

export function getAbroadCountry(slug: string) {
  return ABROAD_COUNTRIES.find((country) => country.slug === slug);
}
