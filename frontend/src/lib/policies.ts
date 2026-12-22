export const policyLinks = [
  { slug: "terms-and-conditions", label: "Terms & Conditions" },
  { slug: "privacy-policy", label: "Privacy Policy" },
  { slug: "refund-policy", label: "Refund Policy" },
  { slug: "integrated-policy", label: "Integrated Policy" },
  { slug: "faqs", label: "Frequently Asked Questions" },
] as const;

type PolicySection = { title: string; paragraphs: string[] };
type Policy = { title: string; intro: string; sections: PolicySection[] };

export const policies: Record<string, Policy> = {
  "terms-and-conditions": {
    title: "Terms & Conditions",
    intro: "These terms describe the general conditions for using the Shreepad Infotech website and discussing our services.",
    sections: [
      { title: "Website use", paragraphs: [
        "The website provides general information about Shreepad Infotech and its services. Use it lawfully and avoid activity that disrupts the website or infringes the rights of others.",
        "Website content is provided for general information. Service descriptions do not constitute a binding offer or a guarantee of a particular outcome."
      ] },
      { title: "Services and agreements", paragraphs: [
        "The scope, fees, timelines and responsibilities for an engagement are set out in the applicable written proposal or agreement. If an agreement differs from these website terms, the agreement governs that engagement."
      ] },
      { title: "Content and third parties", paragraphs: [
        "Website materials belong to Shreepad Infotech or their respective owners. Obtain permission before reproducing protected materials beyond uses permitted by law.",
        "Links to third-party services are provided for convenience. Their own terms apply when you use them."
      ] },
      { title: "Questions and changes", paragraphs: [
        "We may update these terms as the website or services change. Contact us if you have questions about these terms or an engagement. Nothing here limits rights that cannot be excluded under applicable law."
      ] }
    ]
  },
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "This policy explains how information shared through the Shreepad Infotech website may be handled.",
    sections: [
      { title: "Information you share", paragraphs: [
        "When you contact us or apply for a role, you may provide your name, contact details, message, résumé and other information relevant to your request. Please share only what is needed for your purpose."
      ] },
      { title: "How information is used", paragraphs: [
        "Information may be used to respond to inquiries, assess applications, discuss services and manage related communications. We may also use technical information needed to operate the website."
      ] },
      { title: "Sharing and retention", paragraphs: [
        "Information may be shared with service providers who support website or business operations, or where disclosure is required by law. Information should be retained only as needed for its purpose and applicable legal obligations."
      ] },
      { title: "Your requests", paragraphs: [
        "To ask about information you have shared or request access, correction or deletion where applicable, email info@shreepadinfotech.com. We may need to verify your identity before responding."
      ] }
    ]
  },
  "refund-policy": {
    title: "Refund Policy",
    intro: "Refund and cancellation requests are reviewed in line with the terms of the relevant engagement and applicable law.",
    sections: [
      { title: "Project and service fees", paragraphs: [
        "Payment milestones, cancellation terms and any refundable amounts depend on the written agreement for the service. Review those terms before approving work or making a payment."
      ] },
      { title: "Requesting a refund", paragraphs: [
        "Email info@shreepadinfotech.com with your name, the engagement or invoice reference, payment details and the reason for your request. Avoid sending full payment card information."
      ] },
      { title: "Review and resolution", paragraphs: [
        "We will review the request against the agreement, work completed and applicable law. If a refund is approved, the amount and expected processing time will be communicated to you. Bank or payment provider processing times may vary.",
        "This policy does not affect any refund rights available under applicable law."
      ] }
    ]
  },
  "integrated-policy": {
    title: "Integrated Policy",
    intro: "Our integrated policy brings together the principles that guide quality, responsible delivery, environmental awareness and workplace well-being.",
    sections: [
      { title: "Quality and delivery", paragraphs: [
        "We aim to understand client requirements, clarify responsibilities and improve delivery through feedback and review."
      ] },
      { title: "People and workplace", paragraphs: [
        "We aim to support a respectful workplace and encourage people to raise health, safety and well-being concerns through appropriate channels."
      ] },
      { title: "Environment and resources", paragraphs: [
        "We encourage responsible use of resources and consider opportunities to reduce waste in our day-to-day operations."
      ] },
      { title: "Responsibility and improvement", paragraphs: [
        "We aim to handle information responsibly, consider applicable obligations and review our practices as our work evolves. Contact us with questions about this policy."
      ] }
    ]
  }
};

export const faqs = [
  { question: "What services does Shreepad Infotech offer?", answer: "Our practices cover enterprise consulting, digital engineering, AI and data, cloud infrastructure, cybersecurity and managed operations. Visit Services for details." },
  { question: "How do I discuss a project?", answer: "Use the Contact page or email info@shreepadinfotech.com with a short description of your goals and requirements." },
  { question: "Can you work with our existing technology?", answer: "Our team can discuss your current systems, priorities and constraints during discovery to help define a suitable approach." },
  { question: "Where is Shreepad Infotech based?", answer: "Our headquarters is in Gomti Nagar, Lucknow, Uttar Pradesh, India. Visit the Contact page for the address and contact options." },
  { question: "How can I apply for a career opportunity?", answer: "Visit the Careers page to explore opportunities and submit your application." },
  { question: "How are service fees and refunds handled?", answer: "Fees, milestones and cancellation terms are set out in the applicable agreement. See the Refund Policy or contact us about a specific payment." },
  { question: "How can I ask about my personal information?", answer: "Email info@shreepadinfotech.com with your request. Our Privacy Policy provides more information." }
];
