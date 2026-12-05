export interface ServiceMediaInfo {
  image: string;
  alt: string;
  caption: string;
  categoryLabel: string;
}

const MEDIA_BY_SLUG: Record<string, ServiceMediaInfo> = {
  "private-limited-company": {
    image: "/images/about-consultancy.jpg",
    alt: "Corporate legal advisors reviewing Private Limited Company incorporation documents",
    caption: "MCA Incorporation • MOA, AOA, CIN, PAN & TAN Structuring",
    categoryLabel: "Start Business",
  },
  "llp-registration": {
    image: "/images/hero-signing-docs.jpg",
    alt: "Signing Limited Liability Partnership incorporation and agreement documents",
    caption: "LLP Incorporation • FiLLiP Filing, DPIN & LLP Agreement",
    categoryLabel: "Start Business",
  },
  "one-person-company": {
    image: "/images/about-consultancy.jpg",
    alt: "Solo promoter business incorporation consultation for One Person Company",
    caption: "OPC Setup • Single-Founder Corporate Entity & Nominee Filing",
    categoryLabel: "Start Business",
  },
  "import-export-code": {
    image: "/images/hero-legal-desk.jpg",
    alt: "International trade and DGFT Import Export Code compliance documentation",
    caption: "Global Trade Compliance • 10-Digit DGFT IEC Assistance",
    categoryLabel: "Start Business",
  },
  "iso-certifications": {
    image: "/images/service-filing-drafting.jpg",
    alt: "Quality management audit binder and compliance verification desk for ISO certification",
    caption: "Quality Standards • ISO 9001, 14001, 27001, 22000 & 45001",
    categoryLabel: "Start Business",
  },
  "section-8-company": {
    image: "/images/hero-law-scales.jpg",
    alt: "Non-profit Section 8 Company legal governance and compliance library",
    caption: "Non-Profit Governance • Section 8 License, 12A & 80G Support",
    categoryLabel: "Start Business",
  },
  "fssai-registration": {
    image: "/images/service-filing-drafting.jpg",
    alt: "Food safety inspection desk with compliance checklist and certification binder",
    caption: "Food Safety Compliance • Basic, State & Central FoSCoS Licensing",
    categoryLabel: "Filing & Drafting",
  },
  "fssai-renewal": {
    image: "/images/service-filing-drafting.jpg",
    alt: "Food business FSSAI license renewal documentation and compliance review",
    caption: "Timely Renewal • Uninterrupted 1 to 5 Year FoSCoS Validity",
    categoryLabel: "Filing & Drafting",
  },
  "fssai-annual-return-filing": {
    image: "/images/service-tax-compliance.jpg",
    alt: "Compliance reporting desk for FSSAI Form D1 and D2 annual return preparation",
    caption: "Periodic Food Reporting • Accurate Form D1 & D2 Filing",
    categoryLabel: "Filing & Drafting",
  },
  "trade-license": {
    image: "/images/service-filing-drafting.jpg",
    alt: "Municipal commercial trade license documentation and premises verification",
    caption: "Municipal Permit • Commercial Shop & Office Trade Licensing",
    categoryLabel: "Filing & Drafting",
  },
  "startup-india-registration": {
    image: "/images/about-consultancy.jpg",
    alt: "Founders reviewing Startup India DPIIT recognition documents with legal advisors",
    caption: "DPIIT Recognition • Innovation Brief & Startup India Filing",
    categoryLabel: "Filing & Drafting",
  },
  "msme-udyam-registration": {
    image: "/images/service-filing-drafting.jpg",
    alt: "Enterprise classification and MSME Udyam registration compliance desk",
    caption: "MSME Recognition • Udyam Certificate & NIC Code Mapping",
    categoryLabel: "Filing & Drafting",
  },
  "gst-registration": {
    image: "/images/service-tax-compliance.jpg",
    alt: "Tax compliance desk with laptop, financial folders, and GST registration worksheets",
    caption: "Indirect Tax Setup • GSTIN Application, TRN & ARN Tracking",
    categoryLabel: "Tax & Compliance",
  },
  "gst-return-filing": {
    image: "/images/service-tax-compliance.jpg",
    alt: "Dedicated GST accountant desk for GSTR-1, GSTR-3B, and ITC reconciliation",
    caption: "Periodic Tax Filing • GSTR-1, GSTR-3B & ITC Reconciliation",
    categoryLabel: "Tax & Compliance",
  },
  "drafting-and-filing": {
    image: "/images/hero-law-scales.jpg",
    alt: "Legal drafting desk with brass scales of justice and statutory volumes",
    caption: "Senior Legal Drafting • Agreements, MoUs, Notices & Filings",
    categoryLabel: "Tax & Compliance",
  },
  "income-tax-return-filing-online": {
    image: "/images/service-tax-compliance.jpg",
    alt: "Income tax computation and online ITR preparation workspace",
    caption: "Direct Tax Compliance • AIS/26AS Review & E-Filing Support",
    categoryLabel: "Tax & Compliance",
  },
  "trademark-registration": {
    image: "/images/service-trademark-ip.jpg",
    alt: "Intellectual property desk with brass seal stamp, brand blueprints, and law volumes",
    caption: "Brand Protection • TM Class Search & Form TM-A Filing",
    categoryLabel: "Trademark & IP",
  },
  "trademark-objection": {
    image: "/images/service-trademark-ip.jpg",
    alt: "Trademark examination report review and legal objection response drafting",
    caption: "Section 9 & 11 Defense • Examination Report Reply Drafting",
    categoryLabel: "Trademark & IP",
  },
  "trademark-opposition": {
    image: "/images/service-trademark-ip.jpg",
    alt: "Intellectual property dispute and trademark opposition documentation",
    caption: "Journal Protection • Form TM-O & Counter-Statement Filing",
    categoryLabel: "Trademark & IP",
  },
  "trademark-hearing": {
    image: "/images/hero-law-scales.jpg",
    alt: "Trademark Registry hearing preparation with scales of justice and case volumes",
    caption: "Registry Representation • VC & Physical Trademark Hearings",
    categoryLabel: "Trademark & IP",
  },
  copyright: {
    image: "/images/service-trademark-ip.jpg",
    alt: "Creative work copyright protection with brass seal and artistic blueprints",
    caption: "Creative IP Protection • Logos, Literary, Art & Software Works",
    categoryLabel: "Trademark & IP",
  },
  "create-your-website": {
    image: "/images/service-website-design.jpg",
    alt: "Modern executive studio laptop showing responsive corporate website wireframe",
    caption: "Brand Digital Identity • Responsive Business Website Creation",
    categoryLabel: "Create Your Website",
  },
};

const MEDIA_BY_SERVICE_NAME: Record<string, ServiceMediaInfo> = {
  "Private Limited Company Registration": MEDIA_BY_SLUG["private-limited-company"],
  "LLP Registration": MEDIA_BY_SLUG["llp-registration"],
  "One Person Company": MEDIA_BY_SLUG["one-person-company"],
  "Import Export Code": MEDIA_BY_SLUG["import-export-code"],
  "ISO Certification": MEDIA_BY_SLUG["iso-certifications"],
  "Section 8 Company": MEDIA_BY_SLUG["section-8-company"],
  "FSSAI Registration": MEDIA_BY_SLUG["fssai-registration"],
  "FSSAI Renewal": MEDIA_BY_SLUG["fssai-renewal"],
  "FSSAI Annual Return Filing": MEDIA_BY_SLUG["fssai-annual-return-filing"],
  "Trade License": MEDIA_BY_SLUG["trade-license"],
  "Startup India Registration": MEDIA_BY_SLUG["startup-india-registration"],
  "MSME Udyam Registration": MEDIA_BY_SLUG["msme-udyam-registration"],
  "GST Registration": MEDIA_BY_SLUG["gst-registration"],
  "GST Return Filing": MEDIA_BY_SLUG["gst-return-filing"],
  "Drafting and Filing": MEDIA_BY_SLUG["drafting-and-filing"],
  "Income Tax Return Filing": MEDIA_BY_SLUG["income-tax-return-filing-online"],
  "Trademark Objection": MEDIA_BY_SLUG["trademark-objection"],
  "Trademark Opposition": MEDIA_BY_SLUG["trademark-opposition"],
  "Trademark Hearing": MEDIA_BY_SLUG["trademark-hearing"],
  Copyright: MEDIA_BY_SLUG["copyright"],
  "Trademark Registration": MEDIA_BY_SLUG["trademark-registration"],
  "Create Your Website": MEDIA_BY_SLUG["create-your-website"],
};

const DEFAULT_MEDIA: ServiceMediaInfo = {
  image: "/images/hero-legal-desk.jpg",
  alt: "WebNest Legal Solutions executive consultancy desk with legal binders and scales of justice",
  caption: "Dedicated Legal, Registration & Compliance Advisory",
  categoryLabel: "Legal & Compliance Consultancy",
};

export function getMediaBySlug(slug: string): ServiceMediaInfo {
  return MEDIA_BY_SLUG[slug] || DEFAULT_MEDIA;
}

export function getMediaByServiceName(serviceName: string): ServiceMediaInfo {
  return MEDIA_BY_SERVICE_NAME[serviceName] || DEFAULT_MEDIA;
}
