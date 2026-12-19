export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface TechStackItem {
  name: string;
  category: "primary" | "secondary";
  iconName: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
