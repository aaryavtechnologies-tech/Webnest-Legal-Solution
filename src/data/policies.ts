export interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyDocument {
  title: string;
  subtitle: string;
  effectiveNote: string;
  sections: PolicySection[];
}

export const PRIVACY_POLICY: PolicyDocument = {
  title: "Privacy Policy",
  subtitle:
    "How WebNest Legal Solutions collects, uses, stores, and protects your personal and business information.",
  effectiveNote: "Operated from Kolkata, West Bengal, India",
  sections: [
    {
      heading: "1. General",
      paragraphs: [
        "WebNest Legal Solutions ('Company', 'We', 'Us', 'Our') is committed to protecting the privacy and security of our users ('You', 'User') while ensuring compliance with applicable data protection laws. This Privacy Policy outlines how we collect, use, share, and protect your personal information when you access our website www.webnestlegalsolutions.com ('Website').",
        "This document is an electronic record under the Information Technology Act, 2000, and applicable rules. No physical or digital signatures are required. It is published in compliance with Rule 3(1) of the Information Technology (Intermediary Guidelines) Rules, 2011.",
        "By using our Website, you agree to the terms of this Privacy Policy. We reserve the right to update or modify this Privacy Policy without prior notice; users are advised to review this page periodically.",
      ],
    },
    {
      heading: "2. Information We Collect",
      paragraphs: [
        "We collect and store different types of information solely to evaluate your consultancy requirements and deliver requested services:",
      ],
      bullets: [
        "Personal & Business Information: Name, Email ID, Phone Number, Address, PAN Card, Aadhaar, and Business Registration details required for GST, incorporation, licensing, or trademark filings.",
        "Non-Personal Information: IP Address, Device Information, Browser Type, and Website Usage Patterns.",
        "Financial Information: We do not store credit or debit card details on our servers. Any online payments are processed through compliant third-party payment gateways.",
      ],
    },
    {
      heading: "3. How We Use Your Information",
      paragraphs: ["Your information is used strictly for the following purposes:"],
      bullets: [
        "To provide legal compliance, business registration, tax, and documentation consultancy services.",
        "To process your enquiries, applications, and service requests efficiently.",
        "To verify identity and prevent unauthorized or fraudulent activities.",
        "To send service-related notifications, filing updates, and requested consultation responses.",
        "To comply with applicable statutory and regulatory obligations.",
      ],
    },
    {
      heading: "4. Cookies & Tracking Technologies",
      paragraphs: [
        "We may use essential cookies and analytics tools to maintain website functionality, understand aggregated traffic patterns, and improve user experience. You may disable cookies in your browser settings, though certain site features may behave differently.",
      ],
    },
    {
      heading: "5. Sharing & Disclosure of Information",
      paragraphs: [
        "We do NOT sell or rent your personal data to third parties. Information may only be disclosed where strictly necessary:",
      ],
      bullets: [
        "Legal Compliance: If required by applicable law, court order, government authority, or law enforcement agency.",
        "Authorized Service Execution: With our assigned legal/tax professionals or statutory filing portals strictly for completing the service you requested.",
      ],
    },
    {
      heading: "6. Contact for Privacy Queries",
      paragraphs: [
        "For any questions or requests regarding your personal information or this Privacy Policy, please contact us at info@webnestlegalsolutions.com or visit our office at Tobacco House, 3rd Floor, Room No. 308 (South 1), Old Court House, Lal Bazar Street, Radha Bazar Corner, Kolkata, West Bengal 700001, India.",
      ],
    },
  ],
};

export const TERMS_CONDITIONS: PolicyDocument = {
  title: "Terms & Conditions",
  subtitle:
    "User Agreement governing access to WebNest Legal Solutions and its consultancy services.",
  effectiveNote: "Governed by the laws of India, Jurisdiction: Kolkata, West Bengal",
  sections: [
    {
      heading: "1. Acceptance of Terms",
      paragraphs: [
        "WebNest Legal Solutions, operated from Kolkata, West Bengal, offers business, tax, IP, and legal consultancy services through this Website. By visiting and using our platform, you agree to comply with the terms and conditions outlined in this User Agreement as well as our Privacy Policy.",
        "We reserve the right to modify this User Agreement without prior notice. Continued use of the Website constitutes acceptance of any updated terms.",
      ],
    },
    {
      heading: "2. Responsible Use and Conduct",
      paragraphs: [
        "To avail our consultancy services, you agree to provide accurate, complete, and up-to-date information during enquiry or onboarding. Unauthorized duplication, resale, or misuse of our resources, templates, or website content is strictly prohibited.",
      ],
    },
    {
      heading: "3. Private Consultancy Status",
      paragraphs: [
        "WebNest Legal Solutions is an independent private consultancy firm and is not affiliated with or operated by any government department or regulatory authority. Forms on this Website collect client requirements for professional consultation and are not official government registration forms. Consultancy fees cover professional advisory, drafting, and filing assistance unless explicitly stated otherwise.",
      ],
    },
    {
      heading: "4. Limitation of Warranties & Liability",
      paragraphs: [
        "All informational resources provided on our Website are offered on an 'as is' and 'as available' basis. While our team works diligently for accuracy and timely execution, approval timelines of government authorities and statutory bodies remain subject to official processing.",
        "To the maximum extent permitted by law, WebNest Legal Solutions shall not be liable for indirect or consequential losses, and any direct liability shall be limited to the consultancy fee paid, if any, for the specific service.",
      ],
    },
    {
      heading: "5. Intellectual Property",
      paragraphs: [
        "All original content on this Website, including text, graphics, layout, and WebNest branding, is the intellectual property of WebNest Legal Solutions and is protected under applicable copyright and trademark laws.",
      ],
    },
    {
      heading: "6. Cancellation, Refund & Governing Law",
      paragraphs: [
        "Service cancellations and refunds are governed strictly by our Refund & Cancellation Policy. By using our Website, you agree that the laws of India govern these terms and any disputes shall be subject to the exclusive jurisdiction of the courts in Kolkata, West Bengal.",
      ],
    },
  ],
};

export const REFUND_POLICY: PolicyDocument = {
  title: "Refund & Cancellation Policy",
  subtitle:
    "Clear guidelines on service cancellations, non-refundable statutory charges, and refund eligibility.",
  effectiveNote: "Transparent Consultancy Fee Policy",
  sections: [
    {
      heading: "1. Customer Satisfaction Commitment",
      paragraphs: [
        "At WebNest Legal Solutions, client satisfaction is a core priority. We are committed to delivering structured, high-quality consultancy services efficiently. Before availing any service, we strongly recommend reviewing our Terms & Conditions and scope of work to ensure clarity on processes and associated government vs. consultancy costs.",
      ],
    },
    {
      heading: "2. Cancellation Policy",
      paragraphs: [
        "Cancellation by Customer: Once a service request is placed and payment is made, cancellation is generally not possible as our team initiates document verification and compliance processing promptly. However, if a cancellation request is made within 24 hours of payment and no work has been initiated, a partial refund may be considered after deducting administrative and processing charges.",
        "Cancellation by WebNest Legal Solutions: If we are unable to deliver a service due to unforeseen reasons on our end, a full refund of the consultancy fee will be processed. In cases where government portal downtime, statutory delays, or third-party constraints occur, we will keep you informed and work toward resolution.",
      ],
    },
    {
      heading: "3. Refund Policy",
      paragraphs: ["Refund eligibility and processing follow these transparent terms:"],
      bullets: [
        "Eligibility: Refunds are granted only if WebNest Legal Solutions fails to initiate or complete the agreed service due to reasons within our control. If a client chooses to discontinue a service after work has commenced, no refund is applicable.",
        "Non-Refundable Charges: Fees already remitted to government authorities, statutory portals, stamp vendors, or third-party agencies cannot be refunded. Administrative, consultation, or processing charges incurred will be deducted prior to any approved refund.",
        "Refund Processing Time: Approved refunds are processed within 7–10 business days via the original payment method.",
      ],
    },
    {
      heading: "4. Force Majeure",
      paragraphs: [
        "WebNest Legal Solutions shall not be held liable for delays or non-fulfillment caused by events beyond reasonable control, including natural disasters, regulatory changes, technical portal outages, or force majeure events.",
      ],
    },
    {
      heading: "5. Contact for Refund & Cancellation Queries",
      paragraphs: [
        "For any queries regarding cancellations or refunds, please email info@webnestlegalsolutions.com with your reference details, and our team will assist you promptly.",
      ],
    },
  ],
};

export const DISCLAIMER_POLICY: PolicyDocument = {
  title: "Disclaimer",
  subtitle:
    "Important notice regarding our private consultancy status and the nature of enquiry forms on this website.",
  effectiveNote: "Private Legal & Business Compliance Consultancy",
  sections: [
    {
      heading: "1. Private Consultancy — Not a Government Website",
      paragraphs: [
        "This is not a Government run Website and the form is not the actual registration form, it is just to collect information from our clients so that our expert can easily understand their business or needs. By proceeding forward with this website you are aware that we are a private company managing this website and providing assistance based on the request from our customers and the fee collected in this website is a consultancy fee.",
      ],
    },
    {
      heading: "2. Informational Content & Professional Consultation",
      paragraphs: [
        "The service descriptions, compliance checklists, and regulatory overviews published on this website are intended for general informational guidance and to help prospective clients understand registration and filing requirements in India. Statutory rules, government portal fees, and filing timelines are subject to change by respective authorities such as MCA, GSTN, FSSAI, DGFT, Income Tax Department, and IP India.",
      ],
    },
    {
      heading: "3. Transparency on Fees",
      paragraphs: [
        "Unless explicitly marked as 'Including Govt. Fee', listed starting fees represent WebNest Legal Solutions' professional consultancy charges and exclude applicable government fees, stamp duty, Digital Signature Certificate (DSC) charges, and taxes. Exact total estimates are always confirmed transparently before initiating any filing.",
      ],
    },
  ],
};
