export type Technology = {
  _id: string;
  title: string;
};

export type Project = {
  _id: string;
  title: string;
  slug: {
    current: string;
  } | null;
  tagline?: string | null;
  category?: string | null;
  technologies?: (Technology | null)[] | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured: boolean;
  order?: number;
};
