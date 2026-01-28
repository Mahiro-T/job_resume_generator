export interface SkillItem {
  name: string;
  years: number;
  level: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface Experience {
  company: string;
  period: string;
  role: string;
  description: string;
}

export interface BasicInfo {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  summary?: string;
  experience?: string;
}

export interface Profile {
  basic: BasicInfo;
  skills: SkillCategory[];
  experiences: Experience[];
}
