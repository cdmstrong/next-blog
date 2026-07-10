export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  author: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  size: string;
  r2Key: string;
  fileName: string;
  date: string;
  tags: string[];
}
