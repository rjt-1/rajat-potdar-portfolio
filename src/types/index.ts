export interface ProfileData {
  id: string;
  fullName: string;
  tagline: string;
  bio: string;
  college: string;
  location: string;
  email: string;
  phone: string | null;
  availableFor: string;
  resumeUrl: string | null;
  avatarUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  leetcodeUrl: string | null;
  yearsOfExp: string;
  projectsDone: number;
  dsaSolved: number;
}

export interface SkillData {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  iconName: string | null;
  featured: boolean;
  orderIndex: number;
}

export interface ExperienceData {
  id: string;
  type: string;
  title: string;
  organization: string;
  location: string | null;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  technologies: string | null;
  orderIndex: number;
}

export interface ServiceData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  features: string;
  orderIndex: number;
  active: boolean;
}

export interface ProjectData {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  architecture: string | null;
  category: string;
  imageUrl: string;
  galleryUrls: string | null;
  techStack: string;
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  orderIndex: number;
  published: boolean;
  metrics: string | null;
  createdAt: Date | string;
}

export interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage: string | null;
  category: string;
  tags: string;
  readTime: string;
  published: boolean;
  views: number;
  createdAt: Date | string;
}

export interface CertificationData {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string | null;
  imageUrl: string | null;
  category: string;
  orderIndex: number;
}

export interface TestimonialData {
  id: string;
  name: string;
  role: string;
  organization: string;
  content: string;
  avatarUrl: string | null;
  rating: number;
  orderIndex: number;
  approved: boolean;
}

export interface ContactMessageData {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  archived: boolean;
  createdAt: Date | string;
}

export interface SiteSettingData {
  id: string;
  siteTitle: string;
  siteDescription: string;
  keywords: string;
  primaryAccent: string;
  allowContactForm: boolean;
}
