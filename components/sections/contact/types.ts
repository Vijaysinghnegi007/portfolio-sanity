export interface ContactFormLabels {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
}

export interface ContactPlaceholders {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
}

export interface ContactSocialLink {
  _key: string;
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
  formLabels?: ContactFormLabels;
  placeholders?: ContactPlaceholders;
  serviceOptions: string[];
  submitLabel: string;
  socialLinks?: ContactSocialLink[];
}

export interface ContactInfoProps {
  contact: ContactSectionData;
}

export interface ContactFormProps {
  contact: ContactSectionData;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}
