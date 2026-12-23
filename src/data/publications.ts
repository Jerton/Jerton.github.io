export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  arxiv?: string;
  doi?: string;
  pdf?: string;
  selected?: boolean;
}

// Add entries here and flip `SITE.features.showPublications = true` in src/config/site.ts when ready.
export const PUBLICATIONS: Publication[] = [];
