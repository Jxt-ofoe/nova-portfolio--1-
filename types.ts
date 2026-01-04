
export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  liveUrl: string;
}

export interface Skill {
  name: string;
  category: string;
  iconName: string;
}

export interface SocialLink {
  name: string;
  url: string;
  iconName: string;
}
