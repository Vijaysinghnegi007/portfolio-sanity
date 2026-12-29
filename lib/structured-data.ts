import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_FULL_NAME,
  SITE_HERO_IDENTITY,
  SITE_HOME_URL,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_ROLE,
  SITE_SAME_AS,
  SITE_TITLE,
  SITE_URL,
} from "./site";

/**
 * Verified facts only. Employer status, start dates, awards, ratings/reviews,
 * and project source markup remain out of schema until confirmed by the owner.
 */
export function getStructuredData() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;
  const profileImageUrl =
    "https://cdn.sanity.io/images/hg630ota/development/a62a82a2850454904231186c98cc9cff051b6b39-960x1280.jpg?rect=0,34,960,960&w=600&h=600";

  const services = [
    "Web Design",
    "Frontend Development",
    "Full-stack Development",
    "UI/UX Design",
    "Website Redesign",
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_HOME_URL,
        name: `${SITE_NAME} Portfolio`,
        alternateName: SITE_NAME,
        description: `Portfolio of ${SITE_NAME}, ${SITE_ROLE}.`,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
        author: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": webpageId,
        url: SITE_HOME_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": websiteId },
        inLanguage: "en-IN",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: SITE_OG_IMAGE,
          width: 1200,
          height: 630,
          caption: `${SITE_NAME} - ${SITE_ROLE}`,
        },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_FULL_NAME,
        alternateName: "Vijay Negi",
        jobTitle: SITE_ROLE,
        description: SITE_HERO_IDENTITY,
        url: SITE_HOME_URL,
        image: {
          "@type": "ImageObject",
          url: profileImageUrl,
          width: 600,
          height: 600,
          caption: SITE_FULL_NAME,
        },
        email: SITE_EMAIL,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dehradun",
          addressRegion: "Uttarakhand",
          addressCountry: "IN",
        },
        sameAs: [...SITE_SAME_AS],
        knowsAbout: [
          "Frontend development",
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Sanity CMS",
          "Framer Motion",
          "GSAP",
          "Responsive web design",
          "UI design",
          "Git",
          "GitHub",
        ],
        hasOccupation: {
          "@type": "Occupation",
          name: "Frontend Developer",
        },
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Claude AI Fluency",
            credentialCategory: "Certificate",
            recognizedBy: { "@type": "Organization", name: "Anthropic" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Claude 101",
            credentialCategory: "Certificate",
            recognizedBy: { "@type": "Organization", name: "Anthropic" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "OpenAI Learning Badge",
            credentialCategory: "Badge",
            recognizedBy: { "@type": "Organization", name: "OpenAI" },
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Freelance services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service,
              serviceType: service,
              provider: { "@id": personId },
              areaServed: "Worldwide",
            },
          })),
        },
      },
    ],
  };
}
