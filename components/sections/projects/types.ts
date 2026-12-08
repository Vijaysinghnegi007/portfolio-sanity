export type Technology = {
  _id: string;
  title: string | null;
};

export type Project = {
  _id: string;
  title: string | null;
  slug: {
    current?: string;
  } | null;
  tagline?: string | null;
  category?: string | null;
  technologies?: (Technology | null)[] | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  coverImage?: {
    url: string | null;
    alt: string | null;
  } | null;
};
