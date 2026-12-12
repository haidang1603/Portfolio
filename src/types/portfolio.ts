export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export type MockupVariant = 'spatial-analytics' | 'media-uploader';

export interface CaseStudyImpactItem {
  value: string;
  label: LocalizedText;
}

export interface ProjectCaseStudy {
  problem: LocalizedText;
  solution: LocalizedText;
  solutionPoints: {
    vi: string[];
    en: string[];
  };
  architecture: string[];
  impact: CaseStudyImpactItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  role: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  accentColor: string;
  secondaryColor: string;
  mockupVariant: MockupVariant;
  previewImage?: string;
  liveUrl: string;
  sourceUrl: string;
  highlightMetric: {
    value: string;
    label: LocalizedText;
  };
  caseStudy: ProjectCaseStudy;
}

export interface EducationMilestone {
  id: string;
  title: LocalizedText;
  institution: string;
  period: LocalizedText;
  badge: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface CircuitSkillItem {
  id: string;
  name: string;
  subtitle: LocalizedText;
  side: 'left' | 'right';
  iconText: string;
  accentColor: string;
}

export interface ContactChannelItem {
  id: 'github' | 'email' | 'facebook' | 'tiktok' | 'zalo';
  label: LocalizedText;
  value: string;
  subtitle: LocalizedText;
  href: string;
  copyable?: boolean;
}

export interface GuestbookComment {
  id: string;
  name: string;
  message: string;
  avatarType: 'initial' | 'image';
  avatarValue: string;
  createdAt: string;
  likes: number;
}

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
}
