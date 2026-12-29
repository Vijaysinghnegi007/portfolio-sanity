import { defineQuery } from "next-sanity";

// Singleton profile query
export const HERO_QUERY = defineQuery(
  `*[_id == "singleton-profile" && _type == "profile"][0]{
  firstName,
  lastName,
  headline,
  headlineStaticText,
  headlineAnimatedWords,
  headlineAnimationDuration,
  shortBio,
  email,
  phone,
  location,
  availability,
  socialLinks,
  yearsOfExperience,
  profileImage
}`,
);

export const ABOUT_QUERY = defineQuery(
  `*[_id == "singleton-profile" && _type == "profile"][0]{
  firstName,
  lastName,
  fullBio,
  yearsOfExperience,
  stats,
  email,
  phone,
  location
}`,
);

export const TESTIMONIALS_QUERY = defineQuery(
  `
  *[_type == "testimonial" && !(company match "Demo*")]
  | order(order asc, date desc) {
    _id,
    name,
    position,
    company,
    testimonial,
    rating,
    date,
    linkedinUrl,
    featured,
    order,

    "avatar": {
      "url": avatar.asset->url,
      "alt": coalesce(avatar.alt, name)
    },

    "companyLogo": {
      "url": companyLogo.asset->url,
      "alt": coalesce(companyLogo.alt, company)
    }
  }
`,
);

export const SKILLS_QUERY = defineQuery(
  `*[_type == "skills"] | order(category asc, name asc){
  _id,
  name,
  category,
  proficiency,
  percentage,
  color
}`,
);

export const PROJECTS_QUERY = defineQuery(
  `*[_type == "projects"] | order(order asc) {
    _id,
    title,
    slug,
    tagline,
    category,

    "coverImage": {
      "url": coverImage.asset->url,
      "alt": coalesce(coverImage.alt, title)
    },

    technologies[]->{
      _id,
      title
    },

    liveUrl,
    githubUrl
  }`,
);

export const CONTACT_QUERY = defineQuery(
  `*[_type == "contactSection"][0] {
    eyebrow,
    heading,
    description,
    email,
    phone,
    formHeading,
    formLabels {
      name,
      email,
      phone,
      company,
      service,
      message
    },
    placeholders {
      name,
      email,
      phone,
      company,
      message
    },
    serviceOptions,
    submitLabel,
    socialLinks[] {
      _key,
      label,
      url
    }
  }`,
);

export const EXPERIENCE_QUERY = defineQuery(
  `*[_type == "experience"] | order(startDate desc){
  company,
  position,
  employmentType,
  location,
  startDate,
  endDate,
  current,
  description,
  responsibilities,
  achievements,
  technologies[]->{name, category},
  companyLogo,
  companyWebsite
}`,
);
