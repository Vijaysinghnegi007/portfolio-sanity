export type CredentialCategory = "achievement" | "certification" | "badge";

export type CredentialVariant = "featured" | "standard" | "compact";

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  description: string;
  image: string;
  date?: string;
  credentialUrl?: string;
  variant?: CredentialVariant;
}
