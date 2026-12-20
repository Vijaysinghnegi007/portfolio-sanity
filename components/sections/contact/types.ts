export interface SocialLink {
  _key?: string;
  label: string;
  url: string;
}

export interface ContactSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  email: string;
  phone?: string;
  formHeading: string;
  serviceOptions: string[];
  submitLabel: string;
  socialLinks: SocialLink[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
}
