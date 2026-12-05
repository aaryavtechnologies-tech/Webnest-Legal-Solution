export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href?: string;
  hasDropdown: boolean;
  items?: NavSubItem[];
}

export const SITE_INFO = {
  brandName: "WebNest Legal Solutions",
  shortName: "WebNest",
  domain: "https://webnestlegalsolutions.com",
  tagline: "Building Businesses. Protecting Brands. Simplifying Compliance.",
  address:
    "Tobacco House, 3rd Floor, Room No. 308 (South 1), Old Court House, Lal Bazar Street, Radha Bazar Corner, Kolkata, West Bengal 700001, India.",
  shortAddress:
    "Tobacco House, 1 Old Court House Corner, 3rd Floor, Room No. 308 (South 1), Lal Bazar Street, Kolkata 700001",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Tobacco+House+Old+Court+House+Corner+Lal+Bazar+Street+Kolkata+700001&output=embed",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Tobacco+House+Old+Court+House+Corner+Lal+Bazar+Street+Kolkata+700001",
  phoneDisplay: "062916 87255",
  phoneFormatted: "+91 62916 87255",
  phoneHref: "tel:+916291687255",
  secondaryPhoneDisplay: "+91 98311 41160",
  secondaryPhoneHref: "tel:+919831141160",
  whatsappNumber: "916291687255",
  whatsappHref:
    "https://wa.me/916291687255?text=Hello%20WebNest%20Legal%20Solutions%2C%20I%20would%20like%20assistance%20with%20a%20legal%20or%20business%20compliance%20service.",
  email: "info@webnestlegalsolutions.com",
  emailHref: "mailto:info@webnestlegalsolutions.com",
  businessHours: "Monday – Saturday, 10:00 AM – 7:00 PM IST",
  social: {
    facebook: "https://www.facebook.com/people/WebNest-Legal-Solutions/61571381953025/",
    instagram: "https://www.instagram.com/webnestlegalsolutions/",
    youtube: "https://www.youtube.com/@webnestsolutions01",
    linkedin: "https://www.linkedin.com/in/webnest-legal-solutions-b3166b31a",
  },
  disclaimer:
    "This is not a Government run Website and the form is not the actual registration form, it is just to collect information from our clients so that our expert can easily understand their business or needs. By proceeding forward with this website you are aware that we are a private company managing this website and providing assistance based on the request from our customers and the fee collected in this website is a consultancy fee.",
};

/**
 * Exact header navigation sequence & labels matching the original website header.
 * Left to right:
 * 1. Start Business (dropdown)
 * 2. Filing & Drafting (dropdown)
 * 3. Tax & Compliance (dropdown)
 * 4. Trademark & IP (dropdown)
 * 5. Create Your Website
 * 6. Contact
 */
export const HEADER_NAV: NavItem[] = [
  {
    label: "Start Business",
    hasDropdown: true,
    items: [
      { label: "Private Limited Company Registration", href: "/private-limited-company/" },
      { label: "LLP Registration", href: "/llp-registration/" },
      { label: "One Person Company", href: "/one-person-company/" },
      { label: "Import Export Code", href: "/import-export-code/" },
      { label: "ISO Certification", href: "/iso-certifications/" },
      { label: "Section 8 Company", href: "/section-8-company/" },
    ],
  },
  {
    label: "Filing & Drafting",
    hasDropdown: true,
    items: [
      { label: "FSSAI Registration", href: "/fssai-registration/" },
      { label: "FSSAI Renewal", href: "/fssai-renewal/" },
      { label: "FSSAI Annual Return Filing", href: "/fssai-annual-return-filing/" },
      { label: "Trade License", href: "/trade-license/" },
      { label: "Startup India Registration", href: "/startup-india-registration/" },
      { label: "MSME Udyam Registration", href: "/msme-udyam-registration/" },
    ],
  },
  {
    label: "Tax & Compliance",
    hasDropdown: true,
    items: [
      { label: "GST Registration", href: "/gst-registration/" },
      { label: "GST Return Filing", href: "/gst-return-filing/" },
      { label: "Drafting and Filing", href: "/drafting-and-filing/" },
      { label: "Income Tax Return Filing", href: "/income-tax-return-filing-online/" },
    ],
  },
  {
    label: "Trademark & IP",
    hasDropdown: true,
    items: [
      { label: "Trademark Objection", href: "/trademark-objection/" },
      { label: "Trademark Opposition", href: "/trademark-opposition/" },
      { label: "Trademark Hearing", href: "/trademark-hearing/" },
      { label: "Copyright", href: "/copyright/" },
      { label: "Trademark Registration", href: "/trademark-registration/" },
    ],
  },
  {
    label: "Create Your Website",
    href: "/create-your-website/",
    hasDropdown: false,
  },
  {
    label: "Contact",
    href: "/contact/",
    hasDropdown: false,
  },
];

export const ALL_SERVICE_NAMES: string[] = HEADER_NAV.flatMap((nav) =>
  nav.items ? nav.items.map((item) => item.label) : []
).concat(["Create Your Website", "Other Legal / Compliance Enquiry"]);
