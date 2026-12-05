export type ServiceCategoryKey =
  | "start-business"
  | "filing-drafting"
  | "tax-compliance"
  | "trademark-ip";

export interface PricingTier {
  name: string;
  price: string;
  note: string;
  features: string[];
  highlighted?: boolean;
}

export interface ServiceDetail {
  slug: string;
  name: string;
  shortTitle: string;
  categoryKey: ServiceCategoryKey;
  categoryLabel: string;
  startingPrice: string;
  priceFootnote: string;
  heroSubtitle: string;
  overview: string;
  whyItMatters: string[];
  eligibilityOrScope: string[];
  documentsRequired: string[];
  processSteps: { title: string; detail: string }[];
  pricingTiers: PricingTier[];
  seoTitle: string;
  seoDescription: string;
}

export interface ServiceCategoryInfo {
  key: ServiceCategoryKey;
  title: string;
  shortDescription: string;
  anchorSlug: string;
  services: { label: string; href: string }[];
}

export const SERVICE_CATEGORIES: ServiceCategoryInfo[] = [
  {
    key: "start-business",
    title: "Start Business",
    shortDescription:
      "Structured company incorporation, entity setup, trade codes, and quality certifications tailored for founders and growing enterprises.",
    anchorSlug: "/private-limited-company/",
    services: [
      { label: "Private Limited Company Registration", href: "/private-limited-company/" },
      { label: "LLP Registration", href: "/llp-registration/" },
      { label: "One Person Company", href: "/one-person-company/" },
      { label: "Import Export Code", href: "/import-export-code/" },
      { label: "ISO Certification", href: "/iso-certifications/" },
      { label: "Section 8 Company", href: "/section-8-company/" },
    ],
  },
  {
    key: "filing-drafting",
    title: "Filing & Drafting",
    shortDescription:
      "Essential regulatory licenses, food safety registrations, municipal permits, and MSME & Startup India recognition handled end-to-end.",
    anchorSlug: "/fssai-registration/",
    services: [
      { label: "FSSAI Registration", href: "/fssai-registration/" },
      { label: "FSSAI Renewal", href: "/fssai-renewal/" },
      { label: "FSSAI Annual Return Filing", href: "/fssai-annual-return-filing/" },
      { label: "Trade License", href: "/trade-license/" },
      { label: "Startup India Registration", href: "/startup-india-registration/" },
      { label: "MSME Udyam Registration", href: "/msme-udyam-registration/" },
    ],
  },
  {
    key: "tax-compliance",
    title: "Tax & Compliance",
    shortDescription:
      "Reliable GST registration, periodic tax returns, income tax filing, and senior legal drafting to keep your business fully compliant.",
    anchorSlug: "/gst-registration/",
    services: [
      { label: "GST Registration", href: "/gst-registration/" },
      { label: "GST Return Filing", href: "/gst-return-filing/" },
      { label: "Drafting and Filing", href: "/drafting-and-filing/" },
      { label: "Income Tax Return Filing", href: "/income-tax-return-filing-online/" },
    ],
  },
  {
    key: "trademark-ip",
    title: "Trademark & IP",
    shortDescription:
      "End-to-end brand protection including trademark search and filing, examination replies, opposition handling, hearings, and copyright.",
    anchorSlug: "/trademark-registration/",
    services: [
      { label: "Trademark Registration", href: "/trademark-registration/" },
      { label: "Trademark Objection", href: "/trademark-objection/" },
      { label: "Trademark Opposition", href: "/trademark-opposition/" },
      { label: "Trademark Hearing", href: "/trademark-hearing/" },
      { label: "Copyright", href: "/copyright/" },
    ],
  },
];

export const SERVICES: ServiceDetail[] = [
  // ==================== 1. START BUSINESS ====================
  {
    slug: "private-limited-company",
    name: "Private Limited Company Registration",
    shortTitle: "Private Limited Company",
    categoryKey: "start-business",
    categoryLabel: "Start Business",
    startingPrice: "₹13,999*",
    priceFootnote: "Consultancy fee excluding Government fees",
    heroSubtitle:
      "Incorporate your Private Limited Company with CA/CS-assisted MCA documentation, CIN allotment, PAN, TAN, and statutory structuring.",
    overview:
      "Starting a Private Limited Company in India is one of the most preferred business structures for scalable ventures, offering shareholders limited liability while maintaining clear governance between directors and shareholders. WebNest Legal Solutions provides structured assistance for MCA incorporation so you receive your Certificate of Incorporation (CoI), PAN, and TAN smoothly to open a corporate bank account and begin operations.",
    whyItMatters: [
      "Limited liability protection safeguarding directors' and shareholders' personal assets",
      "Separate legal entity status with perpetual succession and higher investor credibility",
      "Clear separation between ownership (shareholders) and management (directors)",
      "Seamless eligibility for bank credit, institutional equity, and corporate contracts",
    ],
    eligibilityOrScope: [
      "Minimum 2 directors and 2 shareholders (can be the same individuals)",
      "At least one director must be a resident of India",
      "Valid registered office address in India for MCA communication",
    ],
    documentsRequired: [
      "PAN Card and Aadhaar / Passport / Voter ID of all proposed directors and shareholders",
      "Recent bank statement or utility bill as residential address proof (not older than 2 months)",
      "Passport-size photographs of all directors",
      "Registered office address proof (electricity/water bill + rent agreement & owner NOC)",
    ],
    processSteps: [
      {
        title: "Name Reservation & DSC",
        detail: "Check name availability under MCA guidelines and initiate Digital Signature Certificates for directors.",
      },
      {
        title: "MOA, AOA & SPICe+ Drafting",
        detail: "Prepare Memorandum of Association (MOA), Articles of Association (AOA), and SPICe+ forms with CA/CS review.",
      },
      {
        title: "MCA Filing & Verification",
        detail: "Submit incorporation dossier on the MCA portal along with DIN, PAN, TAN, and ESI/PF declarations.",
      },
      {
        title: "Certificate of Incorporation",
        detail: "Receive your CoI, Corporate Identity Number (CIN), Company PAN, and TAN to open your current account.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹13,999/-",
        note: "Excludes Government Fees",
        features: [
          "Drafting and filing by a CA/CS",
          "Expert consultation by a CA/CS",
          "MCA processing and CIN assignment",
          "Company PAN and TAN registration",
          "Memorandum of Association (MOA)",
          "Articles of Association (AOA)",
          "Allotment of 2 Director Identification Numbers (DINs)",
          "Registration for ESI and PF",
        ],
      },
      {
        name: "Standard",
        price: "₹16,999/-",
        note: "Excludes Government Fees",
        highlighted: true,
        features: [
          "Everything in Basic package",
          "GST registration included",
          "2 Digital Signature Certificates (DSCs)",
          "Documentation of 1st Board Resolution",
          "Consent Letter drafting & Auditor appointment",
          "Dedicated compliance advisor support",
        ],
      },
    ],
    seoTitle: "Private Limited Company Registration in India",
    seoDescription:
      "Register your Private Limited Company in India with CA/CS guidance from WebNest Legal Solutions. MCA SPICe+ filing, MOA/AOA drafting, DIN, PAN & TAN assistance.",
  },
  {
    slug: "llp-registration",
    name: "LLP Registration",
    shortTitle: "LLP Registration",
    categoryKey: "start-business",
    categoryLabel: "Start Business",
    startingPrice: "₹9,999*",
    priceFootnote: "Consultancy fee excluding DSC & Government fees",
    heroSubtitle:
      "Combine partnership flexibility with corporate limited liability protection under the Limited Liability Partnership Act, 2008.",
    overview:
      "A Limited Liability Partnership (LLP) blends the operational flexibility of a traditional partnership with the limited liability shield of a corporate entity. Popular among professional firms, agencies, and SMEs, an LLP limits partner liability to their agreed capital contribution while keeping ongoing statutory compliance lighter than a private limited company.",
    whyItMatters: [
      "Partners' liability is restricted to their agreed capital contribution",
      "Separate legal entity capable of owning assets and signing contracts in its own name",
      "No mandatory statutory audit below ₹25 lakh contribution and ₹40 lakh turnover",
      "Flexible internal governance defined by a tailored LLP Agreement",
    ],
    eligibilityOrScope: [
      "Minimum 2 designated partners (at least one must be an Indian resident)",
      "No upper cap on the total number of partners",
      "Valid Indian registered office address",
    ],
    documentsRequired: [
      "PAN Card and Identity Proof (Aadhaar / Passport / Driving License) of all partners",
      "Address proof of partners (latest bank statement or utility bill)",
      "Registered office address proof (utility bill, rent agreement, and landlord NOC)",
      "Passport-size photographs of designated partners",
    ],
    processSteps: [
      {
        title: "DSC & DPIN Preparation",
        detail: "Arrange Digital Signature Certificates and Designated Partner Identification Numbers (DPIN).",
      },
      {
        title: "RUN-LLP Name Reservation",
        detail: "Apply for unique LLP name approval through the MCA RUN-LLP service.",
      },
      {
        title: "FiLLiP Incorporation Filing",
        detail: "Prepare and submit the FiLLiP incorporation form with subscriber sheets and office proofs.",
      },
      {
        title: "LLP Agreement (Form 3)",
        detail: "Draft and file the executed LLP Agreement within 30 days of incorporation.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹9,999/-",
        note: "Excludes DSC & Government Fees",
        features: [
          "Registering an LLP with the Ministry of Corporate Affairs",
          "LLPIN, PAN & TAN allotment",
          "MCA processing & FiLLiP filing",
          "LLP Agreement drafting & Form-3 filing",
          "Allotment of 2 DPINs",
        ],
      },
      {
        name: "Standard",
        price: "₹12,999/-",
        note: "Excludes DSC & Government Fees",
        highlighted: true,
        features: [
          "Everything in Basic package",
          "GST Registration assistance",
          "Income Tax Return filing support",
          "Form-11 (Annual Return of LLP)",
          "Form-8 (Statement of Accounts) & DIR-3 eKYC",
        ],
      },
    ],
    seoTitle: "LLP Registration in India | Limited Liability Partnership",
    seoDescription:
      "Register your Limited Liability Partnership (LLP) in India with WebNest Legal Solutions. Complete FiLLiP filing, DPIN, LLP Agreement, and Form-3 compliance.",
  },
  {
    slug: "one-person-company",
    name: "One Person Company",
    shortTitle: "One Person Company (OPC)",
    categoryKey: "start-business",
    categoryLabel: "Start Business",
    startingPrice: "₹6,299*",
    priceFootnote: "Starting consultancy fee; excludes DSC & Government fees where applicable",
    heroSubtitle:
      "Launch a corporate entity with a single promoter, full control, and limited liability protection under the Companies Act, 2013.",
    overview:
      "One Person Company (OPC) is designed specifically for solo entrepreneurs who want the limited liability and legal credibility of a corporate structure without needing a co-founder. Regulated under the Companies Act, 2013, an OPC operates as a separate legal entity while allowing a single promoter to retain complete decision-making control with a designated nominee.",
    whyItMatters: [
      "Single promoter holds 100% ownership and operational control",
      "Limited liability safeguards personal savings from business debts",
      "Separate legal entity status enhances trust with banks and corporate clients",
      "Relaxed compliance burden compared to full Private Limited Companies",
    ],
    eligibilityOrScope: [
      "1 Indian citizen & resident as sole shareholder/director",
      "1 nominee appointed in the MOA to ensure continuity",
      "Valid registered office address in India",
    ],
    documentsRequired: [
      "PAN Card and Aadhaar / Passport of the promoter and the nominee",
      "Nominee consent form (INC-3) along with identity & address proof",
      "Latest utility bill / bank statement of director and nominee",
      "Registered office proof (electricity bill, rent agreement, and owner NOC)",
    ],
    processSteps: [
      {
        title: "DSC & Name Check",
        detail: "Obtain promoter Digital Signature Certificate and verify OPC name availability on MCA.",
      },
      {
        title: "MOA, AOA & Nominee Filing",
        detail: "Draft MOA/AOA including nominee consent and compile SPICe+ incorporation documents.",
      },
      {
        title: "MCA Submission",
        detail: "Submit SPICe+ Part A and Part B along with PAN, TAN, and DIN allotment requests.",
      },
      {
        title: "CoI & Commencement Support",
        detail: "Receive Incorporation Certificate, PAN, TAN, and guidance for INC-20A commencement filing.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹13,999/-",
        note: "Excludes DSC & Government Fees",
        features: [
          "OPC registration with Ministry of Corporate Affairs",
          "Drafting & filing by CA/CS + expert advice",
          "SPICe+ Part A & Part B processing & CIN",
          "Company PAN & TAN, MOA & AOA",
          "Allotment of 1 DIN + ESI, PF & GST registration",
        ],
      },
      {
        name: "Standard",
        price: "₹16,999/-",
        note: "Excludes DSC & Government Fees",
        highlighted: true,
        features: [
          "Everything in Basic package",
          "Digital Signature Certificate (DSC)",
          "1st Board Resolution & Auditor appointment drafting",
          "INC-20A commencement of business filing",
          "Annual financial statements, MCA return & DIR-3 KYC",
        ],
      },
    ],
    seoTitle: "One Person Company (OPC) Registration in India",
    seoDescription:
      "Register your One Person Company (OPC) in India with WebNest Legal Solutions. Solo-founder corporate incorporation, SPICe+ filing, and compliance guidance.",
  },
  {
    slug: "import-export-code",
    name: "Import Export Code",
    shortTitle: "Import Export Code (IEC)",
    categoryKey: "start-business",
    categoryLabel: "Start Business",
    startingPrice: "Consultancy Quote",
    priceFootnote: "DGFT filing assistance; transparent fee confirmed upon enquiry",
    heroSubtitle:
      "Obtain your mandatory 10-digit DGFT Import Export Code to clear customs and expand your goods or services globally.",
    overview:
      "The Import Export Code (IEC) is a 10-digit identification number issued by the Directorate General of Foreign Trade (DGFT) under the Ministry of Commerce and Industry. It is mandatory for any business or individual importing or exporting goods and services from India, enabling customs clearance and international foreign-currency bank settlements.",
    whyItMatters: [
      "Mandatory legal prerequisite for importing or exporting goods and services",
      "Required by customs authorities for shipment clearance and port documentation",
      "Enables smooth receipt and remittance of foreign currency through Indian banks",
      "Lifetime validity without annual renewal fees (annual DGFT profile confirmation applies)",
    ],
    eligibilityOrScope: [
      "Sole proprietorships, partnerships, LLPs, Private Limited companies, and NGOs",
      "E-commerce sellers shipping across international marketplaces",
      "Service exporters receiving foreign inward remittances",
    ],
    documentsRequired: [
      "PAN Card of the individual, firm, or company",
      "Identity proof (Aadhaar card, Passport, or Voter ID of applicant/signatory)",
      "Proof of business premises address (rent agreement or utility bill)",
      "Cancelled cheque or bank certificate showing active current/savings account",
    ],
    processSteps: [
      {
        title: "Eligibility & Document Review",
        detail: "Verify entity PAN, bank account details, and address records matching DGFT requirements.",
      },
      {
        title: "DGFT Portal Profile & ANF-2A",
        detail: "Prepare your DGFT registration and complete the ANF-2A application accurately.",
      },
      {
        title: "Submission & Fee Remittance",
        detail: "Upload verified documents and submit the application with statutory DGFT fee.",
      },
      {
        title: "IEC Certificate Issuance",
        detail: "Receive your 10-digit IEC certificate digitally for customs and banking use.",
      },
    ],
    pricingTiers: [
      {
        name: "Individuals & Proprietors",
        price: "On Request",
        note: "Includes DGFT ANF-2A filing guidance",
        features: [
          "DGFT portal account setup and profile verification",
          "Complete ANF-2A application drafting & filing",
          "Document checklist review (PAN, Bank & Address)",
          "Support until IEC certificate download",
        ],
      },
      {
        name: "Companies & LLPs",
        price: "On Request",
        note: "Includes DSC / Entity Document Verification",
        highlighted: true,
        features: [
          "Corporate DGFT profile creation & DSC linkage",
          "Authorized signatory & director verification",
          "ANF-2A filing and follow-up support",
          "Guidance on annual DGFT IEC update compliance",
        ],
      },
    ],
    seoTitle: "Import Export Code (IEC) Registration Assistance",
    seoDescription:
      "Apply for your 10-digit DGFT Import Export Code (IEC) with WebNest Legal Solutions. Fast document review and online filing assistance for Indian exporters and importers.",
  },
  {
    slug: "iso-certifications",
    name: "ISO Certification",
    shortTitle: "ISO Certification",
    categoryKey: "start-business",
    categoryLabel: "Start Business",
    startingPrice: "₹2,500*",
    priceFootnote: "Starting fee for ISO Non-IAF consultation & processing",
    heroSubtitle:
      "Demonstrate international quality, information security, food safety, and operational standards with ISO 9001, 14001, 27001, 22000 & 45001.",
    overview:
      "ISO certifications verify that an organization's products, services, or management systems adhere to internationally recognized benchmarks for quality, safety, efficiency, and reliability. WebNest Legal Solutions guides businesses through selecting the right ISO standard, preparing documentation, and completing the certification workflow.",
    whyItMatters: [
      "Builds institutional credibility with enterprise buyers, vendors, and tender authorities",
      "Standardizes internal workflows to reduce operational errors and rework",
      "Facilitates market expansion where ISO compliance is a procurement prerequisite",
      "Supports risk management across quality, data security, environment, and workplace safety",
    ],
    eligibilityOrScope: [
      "ISO 9001:2015 — Quality Management System (QMS)",
      "ISO 14001 — Environmental Management System (EMS)",
      "ISO 27001 — Information Security Management System (ISMS)",
      "ISO 45001 — Occupational Health & Safety and ISO 22000 — Food Safety (FSMS)",
    ],
    documentsRequired: [
      "Business registration proof (Certificate of Incorporation, GST, or Udyam)",
      "Company letterhead, PAN card, and scope of business activities",
      "Sample operational invoices or process descriptions",
      "Existing quality/safety manuals or policies (assisted if unavailable)",
    ],
    processSteps: [
      {
        title: "Standard Selection",
        detail: "Identify the ISO standard (9001, 14001, 27001, 22000, or 45001) aligned with your industry.",
      },
      {
        title: "Gap & Process Review",
        detail: "Assess existing workflows against the chosen ISO framework requirements.",
      },
      {
        title: "Documentation & Audit",
        detail: "Compile compliance records, declarations, and audit-ready management documentation.",
      },
      {
        title: "Certification Issuance",
        detail: "Coordinate with the accredited body for final review and certificate delivery.",
      },
    ],
    pricingTiers: [
      {
        name: "ISO Non-IAF",
        price: "₹2,500/-",
        note: "Including standard processing",
        features: [
          "Standard selection consultation",
          "Application filing & documentation guidance",
          "Non-IAF ISO certification coordination",
          "Digital certificate delivery",
        ],
      },
      {
        name: "ISO IAF",
        price: "₹5,000/-",
        note: "IAF-accredited pathway",
        highlighted: true,
        features: [
          "IAF-recognized certification coordination",
          "Gap analysis & compliance documentation",
          "Dedicated ISO advisor support",
          "Suitable for tenders & institutional bids",
        ],
      },
    ],
    seoTitle: "ISO Certification Services in India (ISO 9001, 14001, 27001)",
    seoDescription:
      "Obtain ISO 9001, 14001, 27001, 22000, or 45001 certification with WebNest Legal Solutions. Transparent Non-IAF & IAF consultancy packages across India.",
  },
  {
    slug: "section-8-company",
    name: "Section 8 Company",
    shortTitle: "Section 8 Company (NGO)",
    categoryKey: "start-business",
    categoryLabel: "Start Business",
    startingPrice: "₹13,999*",
    priceFootnote: "Consultancy fee excluding Government fees & DSC",
    heroSubtitle:
      "Establish a recognized non-profit Section 8 Company under the Companies Act, 2013 for charitable, educational, social, or environmental missions.",
    overview:
      "A Section 8 Company under the Companies Act, 2013 is a non-profit corporate entity formed to promote commerce, art, science, sports, education, research, social welfare, charity, or environmental protection. All surpluses are reinvested strictly into advancing the organization's stated objectives rather than distributed as dividends, earning high credibility among donors and CSR partners.",
    whyItMatters: [
      "Highest institutional governance trust among CSR donors and grant-making bodies",
      "Limited liability protection for directors and founding members",
      "Eligible to apply for 12A and 80G tax exemptions under the Income Tax Act",
      "Perpetual legal succession independent of changes in membership",
    ],
    eligibilityOrScope: [
      "Minimum 2 directors and 2 promoters for a private Section 8 structure",
      "Clear non-profit objective clause in MOA without dividend distribution",
      "Regional Director (RD) license under Section 8 via MCA",
    ],
    documentsRequired: [
      "PAN Card, Aadhaar, and address proofs of all proposed directors",
      "Passport-size photographs and contact details of directors",
      "3-year projected income & expenditure estimate and objective statement",
      "Registered office proof (electricity bill, rent agreement, and owner NOC)",
    ],
    processSteps: [
      {
        title: "Name Approval & DSC",
        detail: "Obtain Digital Signatures and reserve a non-profit name complying with MCA rules.",
      },
      {
        title: "Section 8 License & MOA/AOA",
        detail: "Draft charitable MOA/AOA, projected financials, and file for the Section 8 RD license.",
      },
      {
        title: "Incorporation Filing",
        detail: "Submit SPICe+ incorporation dossier along with INC-14/INC-15 declarations.",
      },
      {
        title: "CoI, 12A & 80G Support",
        detail: "Receive Section 8 Certificate of Incorporation, PAN, TAN, and optional 12A/80G filing.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹13,999/-",
        note: "Excludes Government Fees",
        features: [
          "Section 8 Company registration with MCA",
          "Drafting & filing by CA/CS + expert advice",
          "MCA processing, CIN & Section 8 RD license",
          "Company PAN & TAN, MOA & AOA",
          "Allotment of 2 DINs",
        ],
      },
      {
        name: "Standard",
        price: "₹16,999/-",
        note: "Excludes Government Fees",
        highlighted: true,
        features: [
          "Everything in Basic package",
          "80G registration filing assistance",
          "12A registration filing assistance",
          "Director KYC compliance support",
          "Dedicated NGO compliance advisor",
        ],
      },
    ],
    seoTitle: "Section 8 Company (NGO) Registration in India",
    seoDescription:
      "Register a Section 8 non-profit company in India with WebNest Legal Solutions. MCA license, MOA/AOA drafting, and 12A / 80G registration support.",
  },

  // ==================== 2. FILING & DRAFTING ====================
  {
    slug: "fssai-registration",
    name: "FSSAI Registration",
    shortTitle: "FSSAI Registration",
    categoryKey: "filing-drafting",
    categoryLabel: "Filing & Drafting",
    startingPrice: "₹999*",
    priceFootnote: "Basic 1-year registration including Govt. fee (turnover below ₹12 lakhs)",
    heroSubtitle:
      "Get compliant with the Food Safety and Standards Authority of India for Basic, State, or Central food business operations.",
    overview:
      "Any Food Business Operator (FBO) involved in manufacturing, processing, storing, distributing, retailing, or selling food products in India is required to hold a valid FSSAI registration or license. WebNest Legal Solutions helps food startups, cloud kitchens, restaurants, manufacturers, and e-commerce food sellers secure the right tier smoothly on the FoSCoS portal.",
    whyItMatters: [
      "Mandatory legal compliance for operating any food business in India",
      "Required by food delivery aggregators and e-commerce marketplaces",
      "Enhances consumer trust by displaying an official 14-digit FSSAI number",
      "Avoids statutory penalties for operating an unlicensed food establishment",
    ],
    eligibilityOrScope: [
      "Basic FSSAI Registration: Annual turnover up to ₹12 lakhs (petty retailers, home kitchens, small vendors)",
      "State FSSAI License: Annual turnover between ₹12 lakhs and ₹20 crores",
      "Central FSSAI License: Annual turnover above ₹20 crores, importers, exporters, or multi-state head offices",
    ],
    documentsRequired: [
      "Passport-size photograph of the applicant / authorized signatory",
      "Government photo ID (Aadhaar, PAN, or Voter ID)",
      "Proof of business premises address (rent agreement, electricity bill, or ownership proof)",
      "For State/Central License: Product list, unit layout plan, equipment list, and FSMS plan",
    ],
    processSteps: [
      {
        title: "Determine License Category",
        detail: "Assess annual turnover, food activity type, and multi-state scope (Basic, State, or Central).",
      },
      {
        title: "Document Verification",
        detail: "Compile ID, premises, and category-specific declarations required by FoSCoS.",
      },
      {
        title: "FoSCoS Application Filing",
        detail: "Submit Form A or Form B accurately with applicable statutory fees.",
      },
      {
        title: "Certificate Issuance",
        detail: "Track application queries and deliver your official 14-digit FSSAI registration/license.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic (1 Year)",
        price: "₹999/-",
        note: "Includes Govt. Fee (Turnover < ₹12 Lakhs)",
        highlighted: true,
        features: [
          "FoSCoS Form A filing for petty FBOs",
          "Includes 1-year statutory Govt. fee",
          "Document verification & category guidance",
          "Dedicated FSSAI advisor support",
        ],
      },
      {
        name: "State / Central License",
        price: "Custom Quote",
        note: "For turnover > ₹12 Lakhs or Importers/Exporters",
        features: [
          "Eligibility & Form B preparation",
          "Product category & premises documentation review",
          "FSMS plan & municipality NOC checklist",
          "End-to-end follow-up until license issuance",
        ],
      },
    ],
    seoTitle: "FSSAI Registration & Food License Assistance",
    seoDescription:
      "Apply for Basic, State, or Central FSSAI registration online with WebNest Legal Solutions. Complete FoSCoS filing support starting at ₹999 for 1 year.",
  },
  {
    slug: "fssai-renewal",
    name: "FSSAI Renewal",
    shortTitle: "FSSAI Renewal",
    categoryKey: "filing-drafting",
    categoryLabel: "Filing & Drafting",
    startingPrice: "₹999*",
    priceFootnote: "Basic 1-year renewal including Govt. fee (excluding GST)",
    heroSubtitle:
      "Renew your Basic, State, or Central FSSAI registration on time to avoid ₹100/day late penalties and uninterrupted operations.",
    overview:
      "An FSSAI registration or license is valid for 1 to 5 years depending on the tenure chosen at issuance. To prevent disruption of your food business, renewal should be initiated 120 to 30 days prior to expiration—waiting into the final 30 days triggers statutory late fees of ₹100 per day, and allowing expiry requires applying afresh.",
    whyItMatters: [
      "Prevents ₹100/day late filing penalties within the final 30-day window",
      "Retains your existing 14-digit FSSAI license number across packaging and marketplaces",
      "Avoids business suspension caused by operating on an expired food license",
      "Demonstrates ongoing commitment to food safety and hygiene standards",
    ],
    eligibilityOrScope: [
      "Basic Registration Renewal (Form A) for turnover up to ₹12 lakhs",
      "State License Renewal (Form B) for turnover between ₹12 lakhs and ₹20 crores",
      "Central License Renewal (Form B) for turnover above ₹20 crores or import/export",
    ],
    documentsRequired: [
      "Existing FSSAI Registration/License Number and FoSCoS login credentials",
      "Updated ID & address proof of proprietor/directors",
      "FSMS certificate, municipal trade license, and declaration forms (for State/Central)",
      "List of any changes in food categories or premises details",
    ],
    processSteps: [
      {
        title: "Validity & Category Audit",
        detail: "Verify expiration window, turnover slab, and any updates required on your existing license.",
      },
      {
        title: "Document & FSMS Review",
        detail: "Prepare updated premises records, declarations, and supporting documents.",
      },
      {
        title: "FoSCoS Renewal Filing",
        detail: "Submit the renewal application for your preferred 1-to-5-year validity period.",
      },
      {
        title: "Renewed Certificate Delivery",
        detail: "Receive your 17-character renewal reference and updated FSSAI certificate.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic — 1 Year",
        price: "₹999/-",
        note: "Turnover < ₹12 Lakhs (Includes Govt. Fee)",
        features: [
          "1-year Basic FSSAI renewal filing",
          "Includes statutory Govt. fee",
          "FoSCoS portal submission & verification",
          "Call, email & chat support",
        ],
      },
      {
        name: "Basic — 5 Years",
        price: "₹1,999/-",
        note: "Turnover < ₹12 Lakhs (Includes Govt. Fee)",
        highlighted: true,
        features: [
          "5-year Basic FSSAI renewal filing",
          "Includes 5-year statutory Govt. fee",
          "Eliminates annual renewal hassle",
          "Dedicated FSSAI expert assistance",
        ],
      },
    ],
    seoTitle: "FSSAI License Renewal Online | FoSCoS Renewal Assistance",
    seoDescription:
      "Renew your FSSAI registration or license before expiry with WebNest Legal Solutions. Avoid ₹100/day penalties with 1-year and 5-year renewal support.",
  },
  {
    slug: "fssai-annual-return-filing",
    name: "FSSAI Annual Return Filing",
    shortTitle: "FSSAI Annual Return Filing",
    categoryKey: "filing-drafting",
    categoryLabel: "Filing & Drafting",
    startingPrice: "₹1,999*",
    priceFootnote: "Consultancy fee for Form D1 / Half-yearly Form D2 filing",
    heroSubtitle:
      "Stay compliant with mandatory FSSAI Form D1 annual and Form D2 half-yearly return obligations for manufacturers, importers, and distributors.",
    overview:
      "The Food Safety and Standards Authority of India requires eligible Food Business Operators—including food manufacturers, processors, importers, exporters, repackers, and wholesale distributors—to file periodic returns detailing food products manufactured, imported, or distributed. Timely filing prevents heavy per-day statutory penalties.",
    whyItMatters: [
      "Ensures compliance with FSSAI food safety reporting laws",
      "Prevents statutory late penalties imposed on non-compliant FBOs",
      "Maintains clear audit trails of manufactured, imported, and distributed food quantities",
      "Keeps your State or Central FSSAI license in good standing for renewals",
    ],
    eligibilityOrScope: [
      "Food Manufacturers & Processors",
      "Food Importers & Exporters",
      "Wholesale Distributors, Repackers & Relabellers",
      "Note: Restaurants, caterers, and small grocery shops are generally exempt under FSSAI rules",
    ],
    documentsRequired: [
      "Valid FSSAI State/Central License Number and FoSCoS credentials",
      "Product-wise quantities manufactured, imported, or sold during the reporting period",
      "Invoice summaries, batch/unit measures, and selling price details",
      "Previous year's FSSAI return copy (if applicable)",
    ],
    processSteps: [
      {
        title: "Applicability Check",
        detail: "Confirm whether Form D1 (annual) or Form D2 (half-yearly milk/dairy) applies to your license.",
      },
      {
        title: "Production & Trade Data Compilation",
        detail: "Organize product quantities, HS/food codes, and sale values into the FoSCoS format.",
      },
      {
        title: "Portal Preparation & Filing",
        detail: "Submit the verified return electronically on the FoSCoS portal ahead of deadline.",
      },
      {
        title: "Acknowledgment Record",
        detail: "Deliver the filed return receipt and compliance confirmation for your records.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹1,999/-",
        note: "1-time Form-D2 Half-Yearly Return",
        features: [
          "Half-yearly FSSAI Return Form-D2",
          "Dedicated FSSAI Expert",
          "Return filing & compliance guidance",
          "Call, email & chat support",
        ],
      },
      {
        name: "Standard",
        price: "₹3,599/-",
        note: "1-time Annual Return Filing",
        highlighted: true,
        features: [
          "Annual FSSAI Return filing & verification",
          "Dedicated FSSAI Expert",
          "Data formatting & FoSCoS submission",
          "Call, email & chat support",
        ],
      },
    ],
    seoTitle: "FSSAI Annual Return Filing (Form D1 & D2)",
    seoDescription:
      "File your FSSAI Annual Return (Form D1 / D2) accurately with WebNest Legal Solutions. Dedicated compliance support for food manufacturers, importers, and distributors.",
  },
  {
    slug: "trade-license",
    name: "Trade License",
    shortTitle: "Trade License",
    categoryKey: "filing-drafting",
    categoryLabel: "Filing & Drafting",
    startingPrice: "₹1,999*",
    priceFootnote: "Consultancy fee for municipal trade license filing",
    heroSubtitle:
      "Obtain the mandatory municipal Trade License to operate your shop, office, or commercial establishment legally in your jurisdiction.",
    overview:
      "A Trade License is an official municipal permit authorizing a business to conduct commercial activities at a designated premises in compliance with local health, safety, and zoning regulations. Whether you run a retail storefront, office, workshop, or warehouse in Kolkata or across India, a valid Trade License is essential for banking, inspections, and statutory compliance.",
    whyItMatters: [
      "Ensures compliance with municipal corporation and local body bylaws",
      "Prevents inspection fines, notices, or forced commercial closure",
      "Often required by banks when opening current accounts or applying for business credit",
      "Reinforces business legitimacy with customers, landlords, and partners",
    ],
    eligibilityOrScope: [
      "Shops, offices, commercial establishments, cafes, and warehouses",
      "Proprietorships, Partnerships, LLPs, and Private Limited Companies",
      "Applicable across Municipal Corporations (e.g., KMC) and local bodies",
    ],
    documentsRequired: [
      "Applicant / Director Aadhaar & PAN Card and passport-size photograph",
      "Business registration proof (CoI / Partnership Deed / MOA & AOA + Board Resolution if company)",
      "Office / shop address proof (Rent Agreement, Electricity Bill, or Property Tax receipt)",
      "NOC from property owner (if rented) and site layout plan if required by municipality",
    ],
    processSteps: [
      {
        title: "Jurisdiction & Category Check",
        detail: "Identify the applicable municipal authority and trade classification for your business.",
      },
      {
        title: "Document Compilation",
        detail: "Verify identity, premises ownership/tenancy, and corporate authorization proofs.",
      },
      {
        title: "Application Submission",
        detail: "File the Trade License application on the municipal portal with fee computation.",
      },
      {
        title: "Follow-Up & Certificate",
        detail: "Coordinate departmental queries and deliver your approved municipal Trade License.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹1,999/-",
        note: "Application Preparation & Filing",
        features: [
          "Eligibility & trade category assessment",
          "Complete document verification",
          "Municipal application filing",
          "Digital certificate retrieval support",
        ],
      },
      {
        name: "Standard",
        price: "₹2,999/-",
        note: "Includes Departmental Follow-ups",
        highlighted: true,
        features: [
          "Everything in Basic package",
          "Dedicated departmental follow-ups",
          "Query & clarification resolution",
          "Priority advisor support",
        ],
      },
    ],
    seoTitle: "Trade License Registration Online | Municipal Permit Support",
    seoDescription:
      "Apply for your municipal Trade License in Kolkata and across India with WebNest Legal Solutions. Smooth documentation, filing, and follow-up support.",
  },
  {
    slug: "startup-india-registration",
    name: "Startup India Registration",
    shortTitle: "Startup India Registration",
    categoryKey: "filing-drafting",
    categoryLabel: "Filing & Drafting",
    startingPrice: "₹5,000*",
    priceFootnote: "Consultancy fee for DPIIT Startup India recognition filing",
    heroSubtitle:
      "Secure DPIIT Startup India recognition to unlock tax exemptions, self-certification compliance, and intellectual property rebates.",
    overview:
      "Startup India is a flagship Government of India initiative designed to foster innovation and entrepreneurship. Obtaining official DPIIT recognition helps eligible startups access income tax exemptions (under Section 80-IAC, subject to approval), simplified labour and environmental self-certification, fast-tracked patent examination with fee rebates, and easier participation in government tenders.",
    whyItMatters: [
      "Eligibility to apply for 3-year income tax holiday under Section 80-IAC",
      "Up to 80% rebate on patent filing fees and 50% rebate on trademark fees (as per scheme norms)",
      "Self-certification compliance across select labour and environmental laws",
      "Relaxed norms on prior turnover/experience in public procurement tenders",
    ],
    eligibilityOrScope: [
      "Incorporated as a Private Limited Company, LLP, or Registered Partnership Firm",
      "Up to 10 years from the date of incorporation with annual turnover not exceeding ₹100 crore",
      "Working toward innovation, development, or scalable improvement of products/services",
    ],
    documentsRequired: [
      "Certificate of Incorporation / Partnership Registration Certificate",
      "Business PAN Card and directors'/partners' Aadhaar & details",
      "Brief write-up / pitch deck explaining innovation, scalability, and employment potential",
      "Website link, product deck, or proof of concept (where applicable)",
    ],
    processSteps: [
      {
        title: "Eligibility & Innovation Review",
        detail: "Assess entity structure, incorporation age, and innovation narrative for DPIIT norms.",
      },
      {
        title: "Write-Up & Profile Drafting",
        detail: "Craft a crisp, compliant innovation and scalability brief aligned with DPIIT criteria.",
      },
      {
        title: "Startup India Portal Filing",
        detail: "Register on the Startup India / NSWS portal and submit the DPIIT recognition form.",
      },
      {
        title: "DPIIT Certificate Delivery",
        detail: "Monitor application status, respond to any clarifications, and obtain your recognition certificate.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹5,000/-",
        note: "For Incorporated Startups",
        features: [
          "DPIIT eligibility & document verification",
          "Innovation brief drafting assistance",
          "Startup India / NSWS portal submission",
          "Advisor support until certificate issuance",
        ],
      },
      {
        name: "Standard",
        price: "₹7,000/-",
        note: "Includes Company DSC & Priority Support",
        highlighted: true,
        features: [
          "Everything in Basic package",
          "Company Digital Signature (DSC) assistance",
          "Comprehensive pitch/innovation framing",
          "Guidance on IP rebate & 80-IAC pathways",
        ],
      },
    ],
    seoTitle: "Startup India Registration | DPIIT Recognition Assistance",
    seoDescription:
      "Get DPIIT Startup India recognition with WebNest Legal Solutions. Expert documentation, innovation write-up drafting, and portal filing starting at ₹5,000.",
  },
  {
    slug: "msme-udyam-registration",
    name: "MSME Udyam Registration",
    shortTitle: "MSME Udyam Registration",
    categoryKey: "filing-drafting",
    categoryLabel: "Filing & Drafting",
    startingPrice: "₹699*",
    priceFootnote: "Consultancy fee for complete Udyam filing & NIC code selection",
    heroSubtitle:
      "Register your Micro, Small, or Medium Enterprise under the Udyam portal to access priority lending, subsidies, and payment protection.",
    overview:
      "MSME Udyam Registration provides official enterprise classification under the Ministry of Micro, Small and Medium Enterprises. Recognized MSMEs can benefit from collateral-free credit schemes, priority consideration in government tenders, protection against delayed buyer payments under the MSME Act, and subsidies on ISO certification and patent registration.",
    whyItMatters: [
      "Access to collateral-free business credit schemes and lower interest subsidies",
      "Legal protection against delayed payments from buyers under the MSME Samadhaan framework",
      "Preference in government procurement and public-sector tenders",
      "Rebates and subsidies on patent/trademark fees and industrial certifications",
    ],
    eligibilityOrScope: [
      "Micro Enterprise: Investment up to ₹1 Crore & Turnover up to ₹5 Crore",
      "Small Enterprise: Investment up to ₹10 Crore & Turnover up to ₹50 Crore",
      "Medium Enterprise: Investment up to ₹50 Crore & Turnover up to ₹250 Crore",
    ],
    documentsRequired: [
      "Aadhaar Card of the proprietor / managing partner / authorized director",
      "PAN Card of the individual or business entity",
      "Business name, commencement date, and office address details",
      "Bank account details (front page of passbook or cancelled cheque) & nature of business",
    ],
    processSteps: [
      {
        title: "Details & NIC Code Mapping",
        detail: "Identify the exact 5-digit NIC business activity codes matching your operations.",
      },
      {
        title: "Aadhaar & PAN Validation",
        detail: "Verify proprietor/entity PAN and Aadhaar linkage for seamless portal authentication.",
      },
      {
        title: "Udyam Portal Submission",
        detail: "File the registration details accurately including investment, turnover, and bank info.",
      },
      {
        title: "Udyam Certificate Issued",
        detail: "Receive your permanent Udyam Registration Number and downloadable PDF certificate.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹699/-",
        note: "Complete Udyam Registration Assistance",
        highlighted: true,
        features: [
          "Accurate NIC activity code selection",
          "Aadhaar, PAN & bank detail verification",
          "Online Udyam portal submission",
          "Udyam Certificate PDF delivery",
        ],
      },
    ],
    seoTitle: "MSME Udyam Registration Online | Udyam Certificate Support",
    seoDescription:
      "Register your business under MSME Udyam with WebNest Legal Solutions for ₹699. Accurate NIC code mapping, filing, and instant certificate support.",
  },

  // ==================== 3. TAX & COMPLIANCE ====================
  {
    slug: "gst-registration",
    name: "GST Registration",
    shortTitle: "GST Registration",
    categoryKey: "tax-compliance",
    categoryLabel: "Tax & Compliance",
    startingPrice: "₹1,500*",
    priceFootnote: "Consultancy fee for GSTIN filing & ARN/TRN generation",
    heroSubtitle:
      "Obtain your 15-digit Goods and Services Tax Identification Number (GSTIN) smoothly with expert verification and ARN tracking.",
    overview:
      "Goods and Services Tax (GST) registration is mandatory for businesses exceeding statutory turnover thresholds, interstate suppliers, and e-commerce sellers in India. Beyond statutory compliance, GST registration establishes legal credibility with corporate buyers and allows your business to claim Input Tax Credit (ITC) on eligible purchases.",
    whyItMatters: [
      "Enables legal interstate sale of goods and e-commerce marketplace onboarding",
      "Allows businesses to collect GST and claim Input Tax Credit on business purchases",
      "Boosts B2B credibility when issuing tax-compliant GST invoices",
      "Avoids statutory penalties for operating without mandatory GST registration",
    ],
    eligibilityOrScope: [
      "Businesses with aggregate annual turnover exceeding statutory thresholds (₹20L/₹40L or ₹10L special category states)",
      "Mandatory for interstate suppliers of goods and e-commerce marketplace sellers",
      "Voluntary registration available for startups seeking ITC and B2B contracts",
    ],
    documentsRequired: [
      "PAN Card of the business or sole proprietor",
      "Aadhaar card, PAN, and passport-size photo of promoters/partners/directors",
      "Business incorporation certificate or partnership deed (for entities)",
      "Business premises proof (electricity bill + rent agreement / consent letter) and cancelled cheque",
    ],
    processSteps: [
      {
        title: "Document & Premises Check",
        detail: "Review address proofs, rent NOC, and promoter KYC to avoid GST officer clarifications.",
      },
      {
        title: "TRN & REG-01 Preparation",
        detail: "Generate Temporary Reference Number (TRN) and complete Form GST REG-01 with HSN/SAC codes.",
      },
      {
        title: "Aadhaar Authentication & ARN",
        detail: "Complete OTP/Aadhaar verification and generate the official Application Reference Number (ARN).",
      },
      {
        title: "GSTIN Allotment",
        detail: "Address any departmental notice if raised and deliver your GST Registration Certificate (REG-06).",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹1,500/-",
        note: "GSTIN Application & Support",
        features: [
          "Application filing for GSTIN",
          "Generate TRN & ARN tracking number",
          "Personally assigned GST expert",
          "Call, chat & email support",
        ],
      },
      {
        name: "Standard",
        price: "₹2,399/-",
        note: "Includes 3 Months GST Return Filing",
        highlighted: true,
        features: [
          "Complete GST registration filing",
          "GST Return filing for 3 months included",
          "Personally assigned GST expert",
          "Call, chat & email support",
        ],
      },
    ],
    seoTitle: "GST Registration Online in Kolkata & India",
    seoDescription:
      "Get your GSTIN registered with WebNest Legal Solutions starting at ₹1,500. Complete document review, REG-01 filing, ARN tracking, and optional 3-month return filing.",
  },
  {
    slug: "gst-return-filing",
    name: "GST Return Filing",
    shortTitle: "GST Return Filing",
    categoryKey: "tax-compliance",
    categoryLabel: "Tax & Compliance",
    startingPrice: "₹1,399*",
    priceFootnote: "Consultancy fee for dedicated accountant & GSTR filings",
    heroSubtitle:
      "Timely monthly, quarterly, and annual GSTR-1, GSTR-3B, GSTR-4, and GSTR-9 filings with accurate ITC reconciliation.",
    overview:
      "Every GST-registered business in India must report outward sales, inward purchases, Input Tax Credit (ITC), and tax liabilities through periodic GST returns—even during months with nil transactions. Timely, reconciled filing prevents daily late fees, interest charges, and GSTIN suspension.",
    whyItMatters: [
      "Prevents statutory late fees, interest penalties, and GSTIN cancellation",
      "Ensures accurate ITC matching between GSTR-2B and GSTR-3B",
      "Maintains uninterrupted e-way bill generation for goods movement",
      "Keeps your compliance score healthy with corporate clients and banks",
    ],
    eligibilityOrScope: [
      "GSTR-1: Outward supplies (sales) filed monthly or quarterly (QRMP)",
      "GSTR-3B: Summary return of sales, ITC claims, and net tax payment",
      "GSTR-4: Quarterly/annual compliance for Composition Scheme taxpayers",
      "GSTR-9: Annual consolidated GST return",
    ],
    documentsRequired: [
      "GST Portal login credentials (GSTIN username & password)",
      "Monthly sales invoices (B2B and B2C) and credit/debit notes",
      "Purchase invoices for Input Tax Credit reconciliation",
      "Bank statement / cash ledger details for challan payment if tax is payable",
    ],
    processSteps: [
      {
        title: "Invoice Collection & Verification",
        detail: "Share monthly sales and purchase invoices with your assigned GST accountant.",
      },
      {
        title: "ITC Reconciliation",
        detail: "Match purchase records against GSTR-2B to determine accurate eligible Input Tax Credit.",
      },
      {
        title: "Return Preparation & Challan",
        detail: "Prepare GSTR-1 and GSTR-3B summaries and share tax challan approval with you.",
      },
      {
        title: "Portal Filing & Acknowledgment",
        detail: "Submit returns before due dates and share filed ARN acknowledgments.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic (2 Months)",
        price: "₹1,399/-",
        note: "2 Months GST Return Support",
        features: [
          "GSTR-3B & GSTR-1 filing support",
          "Basic bookkeeping & invoice review",
          "1 Dedicated Accountant",
          "2 months ongoing filing service",
        ],
      },
      {
        name: "Standard (6 Months)",
        price: "₹4,599/-",
        note: "6 Months GST Return Support",
        highlighted: true,
        features: [
          "GSTR-3B & GSTR-1 filing support",
          "Ongoing bookkeeping & ITC reconciliation",
          "1 Dedicated Accountant",
          "6 months priority compliance service",
        ],
      },
    ],
    seoTitle: "GST Return Filing Services (GSTR-1, GSTR-3B, GSTR-9)",
    seoDescription:
      "File GSTR-1, GSTR-3B, and annual GST returns on time with a dedicated accountant from WebNest Legal Solutions. Prevent penalties and optimize ITC compliance.",
  },
  {
    slug: "drafting-and-filing",
    name: "Drafting and Filing",
    shortTitle: "Drafting and Filing",
    categoryKey: "tax-compliance",
    categoryLabel: "Tax & Compliance",
    startingPrice: "₹3,499*",
    priceFootnote: "Drafting and filing reviewed by qualified senior legal professionals",
    heroSubtitle:
      "Legally sound contracts, MoUs, shareholder agreements, affidavits, notices, and regulatory filings drafted with precision.",
    overview:
      "Clear, enforceable legal drafting protects businesses and individuals against disputes, ambiguities, and compliance risks. WebNest Legal Solutions provides structured drafting and statutory filing assistance covering commercial contracts, Memorandums of Understanding (MoUs), shareholder agreements, affidavits, legal notices, and regulatory submissions.",
    whyItMatters: [
      "Minimizes contract ambiguity and future commercial litigation risk",
      "Ensures agreements reflect Indian statutory requirements accurately",
      "Provides enforceable written evidence of rights, obligations, and payment terms",
      "Supports smooth official filing with regulatory or corporate authorities",
    ],
    eligibilityOrScope: [
      "Legal Drafting: Contracts, service agreements, NDAs, affidavits, wills, power of attorney",
      "Business Drafting: MoUs, partnership/founder agreements, shareholder clauses, website policies",
      "Regulatory Submissions: Formal responses, applications, and statutory filings",
    ],
    documentsRequired: [
      "Clear summary of transaction, parties involved, and key commercial terms",
      "Identity and address details of executing parties or corporate entities",
      "Prior agreements, notices, or correspondence (for replies or amendments)",
      "Applicable supporting proofs required by the receiving authority",
    ],
    processSteps: [
      {
        title: "Requirement Consultation",
        detail: "Discuss your legal purpose, party obligations, and protective clauses with our team.",
      },
      {
        title: "Senior Legal Drafting",
        detail: "Prepare a tailored, unambiguous legal draft reviewed by experienced advocates.",
      },
      {
        title: "Client Review & Revisions",
        detail: "Walk through key clauses together and refine terms to match your commercial intent.",
      },
      {
        title: "Execution & Filing Support",
        detail: "Assist with stamping, notarization guidance, or official submission where applicable.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹3,499/-",
        note: "Standard Agreement / Notice Drafting",
        features: [
          "Legal drafting & filing support",
          "Draft review by senior advocate",
          "Consultation on protective clauses",
          "Formatted editable & execution-ready copy",
        ],
      },
      {
        name: "Standard",
        price: "₹4,000/-",
        note: "Comprehensive Commercial Drafting",
        highlighted: true,
        features: [
          "Complex agreement or multi-party drafting",
          "Senior advocate drafting & revision round",
          "Filing & regulatory submission guidance",
          "Dedicated advisor support",
        ],
      },
    ],
    seoTitle: "Legal Drafting & Filing Services in Kolkata & India",
    seoDescription:
      "Professional legal drafting and filing services from WebNest Legal Solutions. Contracts, MoUs, shareholder agreements, affidavits, and legal notices starting at ₹3,499.",
  },
  {
    slug: "income-tax-return-filing-online",
    name: "Income Tax Return Filing",
    shortTitle: "Income Tax Return Filing",
    categoryKey: "tax-compliance",
    categoryLabel: "Tax & Compliance",
    startingPrice: "₹2,999*",
    priceFootnote: "Consultancy fee tiered by annual income slab",
    heroSubtitle:
      "Accurate online Income Tax Return (ITR) preparation, deduction optimization, and e-verification for individuals, professionals, and businesses.",
    overview:
      "Filing an Income Tax Return (ITR) reports your annual income, deductions, and taxes paid to the Income Tax Department. Timely ITR filing is essential for legal compliance, claiming excess TDS refunds, carrying forward eligible capital/business losses, and establishing verified income proof for loans and visas.",
    whyItMatters: [
      "Ensures full compliance with Income Tax Act deadlines and avoids Section 234F late fees",
      "Enables timely claim of excess TDS and advance tax refunds",
      "Serves as official income documentation for bank loans, credit cards, and visa applications",
      "Reduces filing errors through professional review of AIS, TIS, and Form 26AS",
    ],
    eligibilityOrScope: [
      "Salaried individuals, freelancers, and independent professionals (ITR-1, ITR-2, ITR-3, ITR-4)",
      "Sole proprietors, partnerships, LLPs, and corporate taxpayers",
      "Taxpayers with capital gains, multiple income sources, or TDS refund claims",
    ],
    documentsRequired: [
      "PAN Card, Aadhaar Card, and Income Tax e-filing portal password",
      "Form 16 / Salary slips (for salaried individuals) and bank statements",
      "AIS / TIS and Form 26AS summaries (accessible via portal)",
      "Investment proofs (80C, 80D, home loan interest) and business P&L / balance sheet if applicable",
    ],
    processSteps: [
      {
        title: "Income & AIS Assessment",
        detail: "Review salary, business income, capital gains, Form 26AS, and AIS/TIS statements.",
      },
      {
        title: "Computation & Tax Optimization",
        detail: "Compare Old vs. New tax regimes and compute eligible deductions accurately.",
      },
      {
        title: "Draft Approval",
        detail: "Share tax computation summary and draft ITR for your confirmation before submission.",
      },
      {
        title: "E-Filing & ITR-V Verification",
        detail: "Submit the return electronically, complete e-verification, and deliver ITR-V acknowledgment.",
      },
    ],
    pricingTiers: [
      {
        name: "Standard (Up to ₹10L)",
        price: "₹2,999/-",
        note: "Annual income up to ₹10 Lakhs",
        features: [
          "Income computation & regime comparison",
          "AIS & Form 26AS reconciliation",
          "Complete online ITR preparation & filing",
          "ITR-V e-verification guidance",
        ],
      },
      {
        name: "Advance (₹10L – ₹30L)",
        price: "₹3,999/-",
        note: "Annual income ₹10 Lakhs to ₹30 Lakhs",
        highlighted: true,
        features: [
          "Everything in Standard package",
          "Multiple income source & capital gains support",
          "Deduction & tax-saving review",
          "Priority CA/tax expert assistance",
        ],
      },
      {
        name: "Premium (₹30L – ₹50L)",
        price: "₹4,999/-",
        note: "Annual income ₹30 Lakhs to ₹50 Lakhs",
        features: [
          "Comprehensive high-income ITR structuring",
          "Business / professional schedules & balance sheet",
          "Advance tax & TDS reconciliation",
          "Dedicated senior tax advisor support",
        ],
      },
    ],
    seoTitle: "Income Tax Return (ITR) Filing Online",
    seoDescription:
      "File your Income Tax Return (ITR) online accurately with WebNest Legal Solutions. Expert AIS/26AS verification, tax computation, and e-filing assistance.",
  },

  // ==================== 4. TRADEMARK & IP ====================
  {
    slug: "trademark-registration",
    name: "Trademark Registration",
    shortTitle: "Trademark Registration",
    categoryKey: "trademark-ip",
    categoryLabel: "Trademark & IP",
    startingPrice: "₹1,000*",
    priceFootnote: "Professional filing fee excluding Govt. fee; no hidden charges",
    heroSubtitle:
      "Protect your brand name, logo, or slogan across India with comprehensive TM class search, application drafting, and ™ filing.",
    overview:
      "A trademark is a distinctive word, logo, symbol, or tagline that identifies your products or services and separates your brand from competitors. Registering your trademark under the Trade Marks Act grants exclusive statutory rights across India and empowers you to prevent unauthorized brand imitation.",
    whyItMatters: [
      "Grants exclusive legal rights to use the mark for covered goods and services",
      "Allows you to use the ™ symbol immediately upon application filing",
      "Builds a valuable intellectual property asset that can be licensed or franchised",
      "Protects brand reputation on e-commerce marketplaces such as Amazon Brand Registry",
    ],
    eligibilityOrScope: [
      "Individuals, Startups, MSMEs (eligible for reduced statutory Govt. fee with Udyam)",
      "Proprietorships, Partnerships, LLPs, Private Limited Companies, and Trusts",
      "Covers all 45 Nice Trademark Classes (Goods Classes 1–34 & Service Classes 35–45)",
    ],
    documentsRequired: [
      "Applicant / Entity identity & address proof (PAN, Aadhaar, or Certificate of Incorporation)",
      "MSME Udyam / Startup India certificate (to avail reduced government fee, if applicable)",
      "Exact brand name, tagline, and high-resolution logo image (if logo mark)",
      "Signed Form TM-48 authorization and User Affidavit (if claiming prior usage)",
    ],
    processSteps: [
      {
        title: "TM Public Search & Class Mapping",
        detail: "Conduct a thorough IP India database search across relevant classes to check conflicts.",
      },
      {
        title: "Form TM-48 & Application Drafting",
        detail: "Prepare authorization and draft precise goods/services descriptions for Form TM-A.",
      },
      {
        title: "TM-A Filing & ™ Usage",
        detail: "File the trademark application online and share your filing receipt to use ™ immediately.",
      },
      {
        title: "Examination & Registration Tracking",
        detail: "Monitor status updates through examination, journal publication, and final ® certificate.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹1,000/-",
        note: "Excludes Govt. Fee • No Hidden Charges",
        features: [
          "Trademark application filing (Form TM-A)",
          "Free class search & TM consultation",
          "Drafting & filing by TM expert",
          "Use ™ symbol next to your brand",
          "Call, chat & email support",
        ],
      },
      {
        name: "Standard",
        price: "₹1,999/-",
        note: "Excludes Govt. Fee • Includes Logo Design",
        highlighted: true,
        features: [
          "Everything in Basic package",
          "Expert TM search report",
          "Dedicated logo design assistance",
          "Ongoing consultation until TM registration",
        ],
      },
      {
        name: "Premium",
        price: "₹10,999/-",
        note: "Excludes Govt. Fee • End-to-End Protection",
        features: [
          "Everything in Standard search & filing",
          "Trademark Objection Reply included",
          "Trademark Hearing representation included",
          "End-to-end brand protection coverage",
        ],
      },
    ],
    seoTitle: "Trademark Registration Online in India",
    seoDescription:
      "Register your brand name or logo with WebNest Legal Solutions starting at ₹1,000 professional fee. Free class search, expert TM-A filing, and ™ symbol usage.",
  },
  {
    slug: "trademark-objection",
    name: "Trademark Objection",
    shortTitle: "Trademark Objection",
    categoryKey: "trademark-ip",
    categoryLabel: "Trademark & IP",
    startingPrice: "₹1,499*",
    priceFootnote: "Consultancy fee for Examination Report reply drafting & filing",
    heroSubtitle:
      "Respond strategically to Section 9 or Section 11 Trademark Examination Reports within the mandatory 30-day deadline.",
    overview:
      "During trademark examination, the Registrar of Trademarks may issue an Examination Report raising objections under Section 9 (lack of distinctiveness) or Section 11 (similarity with existing marks). Filing a well-reasoned, legally supported reply within 30 days is crucial to prevent your trademark application from being marked abandoned.",
    whyItMatters: [
      "Prevents abandonment of your trademark application due to missed 30-day reply timelines",
      "Counters Section 9 and Section 11 objections with legal precedents and usage proof",
      "Preserves your original priority filing date on the Trademark Register",
      "Increases the likelihood of acceptance for Trademark Journal publication",
    ],
    eligibilityOrScope: [
      "Applications facing Section 9 objections (descriptive or non-distinctive marks)",
      "Applications facing Section 11 objections (conflicting cited marks)",
      "Covers Examination Reports for applications filed directly or through third parties",
    ],
    documentsRequired: [
      "Copy of Trademark Application Number and Examination Report",
      "Prior usage evidence (invoices, domain records, social pages, packaging, ads) if available",
      "Signed Power of Attorney (Form TM-48) if filed via new attorney",
      "Brief background of brand adoption and distinctiveness",
    ],
    processSteps: [
      {
        title: "Examination Report Analysis",
        detail: "Review every cited mark and statutory ground raised by the Trademark Examiner.",
      },
      {
        title: "Evidence & Case Law Compilation",
        detail: "Gather usage proofs and relevant judicial precedents distinguishing your brand.",
      },
      {
        title: "Drafting Examination Reply",
        detail: "Prepare a structured legal reply addressing all Section 9 / Section 11 objections.",
      },
      {
        title: "Online Filing & Status Tracking",
        detail: "Submit the reply on the IP India portal within the stipulated window and track updates.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹1,499/-",
        note: "Examination Report Reply Filing",
        highlighted: true,
        features: [
          "Free consultation with TM expert",
          "Drafting & filing of Trademark Objection reply",
          "Supports applications filed by third parties",
          "Fresh Form-48 support + chat, call & email assistance",
        ],
      },
      {
        name: "Standard",
        price: "₹9,999/-",
        note: "Reply + Hearing Coverage",
        features: [
          "Everything in Basic package",
          "Includes Trademark Hearing representation if scheduled",
          "Comprehensive evidence & precedent dossier",
          "Dedicated TM advisor support",
        ],
      },
    ],
    seoTitle: "Trademark Objection Reply Filing in India",
    seoDescription:
      "Received a Trademark Examination Report? WebNest Legal Solutions drafts and files Section 9/11 Trademark Objection replies starting at ₹1,499.",
  },
  {
    slug: "trademark-opposition",
    name: "Trademark Opposition",
    shortTitle: "Trademark Opposition",
    categoryKey: "trademark-ip",
    categoryLabel: "Trademark & IP",
    startingPrice: "₹1,499*",
    priceFootnote: "Consultancy fee for opposition notice or counter-statement drafting & filing",
    heroSubtitle:
      "Defend your advertised trademark or oppose conflicting marks published in the Trademark Journal with Form TM-O and counter-statements.",
    overview:
      "Once a trademark is accepted and published in the Trademark Journal, any third party has a four-month window to file a Notice of Opposition (Form TM-O). Conversely, if an applicant receives an opposition notice, a Counter-Statement must be filed within two months to avoid automatic abandonment. WebNest Legal Solutions handles both opposition filings and counter-statement defenses.",
    whyItMatters: [
      "Protects your brand against conflicting trademarks published in the Trademark Journal",
      "Defends your own published mark within the strict 2-month Counter-Statement deadline",
      "Ensures structured Rule 45 / Rule 46 / Rule 47 evidence submissions",
      "Prevents loss of brand exclusivity or costly application abandonment",
    ],
    eligibilityOrScope: [
      "Filing Notice of Opposition (Form TM-O) within 4 months of Journal publication",
      "Filing Counter-Statement within 2 months of receiving an Opposition Notice",
      "Evidence affidavits and procedural time extensions",
    ],
    documentsRequired: [
      "Trademark Application / Journal publication details or Opposition Notice copy",
      "Chronological brand adoption and commercial usage evidence",
      "Details of prior registered or pending marks (if opposing a third party)",
      "Signed Form TM-48 authorization",
    ],
    processSteps: [
      {
        title: "Notice & Deadline Review",
        detail: "Assess the opposition grounds or journal entry and lock statutory 2-month/4-month deadlines.",
      },
      {
        title: "Pleadings & Evidence Strategy",
        detail: "Draft detailed Counter-Statement or Notice of Opposition backed by commercial facts.",
      },
      {
        title: "Portal Filing (Form TM-O)",
        detail: "Submit the signed pleading electronically on the Trademark Registry portal.",
      },
      {
        title: "Follow-Up & Evidence Stages",
        detail: "Track opponent/applicant evidence windows and coordinate subsequent filings.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹1,499/-",
        note: "Counter-Statement / Opposition Reply",
        features: [
          "Drafting Opposition Notice reply & filing",
          "For applicants receiving third-party opposition",
          "Free initial TM consultation",
          "On-call & email support",
        ],
      },
      {
        name: "Standard",
        price: "₹3,799/-",
        note: "Comprehensive Opposition Support",
        highlighted: true,
        features: [
          "Drafting TM Opposition Notice, Reply & Filing",
          "Power of Attorney (TM-48) update",
          "Extension of time form assistance if required",
          "On-call & email priority support",
        ],
      },
    ],
    seoTitle: "Trademark Opposition & Counter-Statement Filing",
    seoDescription:
      "File a Trademark Opposition or Counter-Statement within statutory deadlines with WebNest Legal Solutions starting at ₹1,499.",
  },
  {
    slug: "trademark-hearing",
    name: "Trademark Hearing",
    shortTitle: "Trademark Hearing",
    categoryKey: "trademark-ip",
    categoryLabel: "Trademark & IP",
    startingPrice: "₹2,999*",
    priceFootnote: "Consultancy fee for Video Conferencing (VC) or Physical Hearing",
    heroSubtitle:
      "Professional Trademark Attorney representation for Show-Cause and Opposition hearings via video conferencing or in-person.",
    overview:
      "When a written reply to a Trademark Examination Report does not fully resolve the Registrar's concerns—or when an opposition reaches the hearing stage—the Trademark Registry schedules a formal hearing. Missing a scheduled hearing can result in immediate refusal or abandonment. Our trademark attorneys represent your application with structured arguments and supporting evidence.",
    whyItMatters: [
      "Prevents summary dismissal or abandonment for non-appearance at a Registry hearing",
      "Presents tailored oral submissions distinguishing your mark under Sections 9 & 11",
      "Includes filing of user affidavits, invoices, and authorization documents",
      "Available for both Video Conferencing (VC) and physical Registry appearances",
    ],
    eligibilityOrScope: [
      "Show-Cause Hearings scheduled after Examination Report reply",
      "Contested Trademark Opposition Hearings",
      "Video conferencing hearings across all Indian Registry branches & physical hearings",
    ],
    documentsRequired: [
      "Trademark Application Number & Official Hearing Notice copy",
      "Previously filed TM-A application and Examination Reply copy",
      "User affidavit & commercial usage proof (invoices, website, branding material)",
      "Signed Power of Attorney (Form TM-48) authorizing appearance",
    ],
    processSteps: [
      {
        title: "Case File & Hearing Notice Review",
        detail: "Inspect the Examination Report, prior reply, and exact hearing date/time.",
      },
      {
        title: "Authorization & Evidence Filing",
        detail: "Submit Form TM-48 authorization and supplemental usage evidence before the hearing.",
      },
      {
        title: "Attorney Representation",
        detail: "Qualified Trademark Attorney appears via Video Conferencing or physical mode to argue your case.",
      },
      {
        title: "Order & Status Update",
        detail: "Monitor the Registry order ('Accepted & Advertised' or further directions) and advise next steps.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic (Video Conferencing)",
        price: "₹2,999/-",
        note: "Applicable for Video Conferencing Hearing",
        highlighted: true,
        features: [
          "Trademark Hearing representation by Trademark Attorney",
          "Applicable for Video Conferencing (VC) mode",
          "Hearing application & authorization submission",
          "Supporting evidence review + call & chat support",
        ],
      },
      {
        name: "Standard (Physical Mode)",
        price: "₹17,999/-",
        note: "Exclusively for Physical Registry Hearing",
        features: [
          "In-person Trademark Attorney appearance",
          "Drafting & filing by Trademark specialist",
          "Authorization & full evidentiary dossier submitted",
          "Dedicated call & chat support",
        ],
      },
    ],
    seoTitle: "Trademark Hearing Representation | VC & Physical Hearings",
    seoDescription:
      "Represent your brand at a Trademark Registry hearing with WebNest Legal Solutions. Video Conferencing hearings from ₹2,999 and physical representation available.",
  },
  {
    slug: "copyright",
    name: "Copyright",
    shortTitle: "Copyright Registration",
    categoryKey: "trademark-ip",
    categoryLabel: "Trademark & IP",
    startingPrice: "₹2,999*",
    priceFootnote: "Includes Government Fee for literary, artistic, logo & software works",
    heroSubtitle:
      "Establish official public ownership for your original logos, books, artwork, music, films, and software source code under the Copyright Act.",
    overview:
      "Copyright legally protects original works of authorship—including logos, artistic graphics, literary content, music, cinematographic films, and computer software. While basic copyright arises upon creation, official Copyright Office registration creates a prima facie public record of ownership that simplifies enforcement, licensing, and infringement claims.",
    whyItMatters: [
      "Establishes official government record and prima facie proof of authorship",
      "Strengthens legal enforcement against unauthorized copying or piracy",
      "Supports commercial licensing, royalty agreements, and IP valuation",
      "Complements Trademark protection for distinctive logos and brand artwork",
    ],
    eligibilityOrScope: [
      "Artistic Works: Logos, packaging artwork, illustrations, photographs, paintings",
      "Literary Works: Books, articles, training manuals, scripts, website copy",
      "Software Programs: Source code, object code, and mobile applications",
      "Musical & Cinematographic Works: Compositions, sound recordings, and videos",
    ],
    documentsRequired: [
      "Applicant / Author identity proof (PAN, Aadhaar) and address details",
      "2 copies / digital file of the work to be copyrighted (PDF / artwork / code extract)",
      "No Objection Certificate (NOC) from author/designer if applicant is a company",
      "TM-C (Search Certificate) from Trademark Registry if registering an artistic logo used in trade",
    ],
    processSteps: [
      {
        title: "Work Classification & Check",
        detail: "Identify the exact Copyright category (Artistic, Literary, Software, or Musical).",
      },
      {
        title: "NOC & TM-C Coordination",
        detail: "Prepare author NOCs and TM-C clearance (for logo artwork) as required by the Copyright Office.",
      },
      {
        title: "Diary Number Generation",
        detail: "File Form XIV online with statutory fees and obtain your official Diary Number.",
      },
      {
        title: "Scrutiny & Certificate",
        detail: "Monitor the mandatory 30-day objection window and scrutiny until ROC registration certificate.",
      },
    ],
    pricingTiers: [
      {
        name: "Basic",
        price: "₹2,999/-",
        note: "Including Government Fee",
        highlighted: true,
        features: [
          "Free consultation with a copyright expert",
          "For logos, artwork, books, lyrics & literary works",
          "Dedicated Copyright Expert",
          "Copyright filing including Govt. fee",
        ],
      },
      {
        name: "Standard (with TM-C)",
        price: "₹9,999/-",
        note: "Including Government Fee",
        features: [
          "Free consultation with a copyright expert",
          "Copyright authorization drafted",
          "TM-C (Trademark Copyright) filing included",
          "Dedicated Copyright Expert + Govt. fee included",
        ],
      },
    ],
    seoTitle: "Copyright Registration Online in India",
    seoDescription:
      "Register copyright for your logo, software, book, or artwork with WebNest Legal Solutions starting at ₹2,999 including Government fees.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
