export interface Experience {
  role: string;
  company: string;
  location: string | null;
  start: string;
  end: string;
  bullets: string[];
  emphasis?: "early" | "now";
}

export interface CivicRole {
  role: string;
  organization: string;
  note: string;
  start: string;
  end: string;
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string | null;
  field: string | null;
  start: string | null;
  end: string | null;
}

export interface SkillCategory {
  label: string;
  skills: string[];
}

export interface StoryParagraph {
  text: string;
  bold?: boolean;
}

export interface ResumeData {
  name: string;
  headline: string;
  summary: string;
  storyParagraphs?: StoryParagraph[];
  skillCategories?: SkillCategory[];
  experience: Experience[];
  civic?: CivicRole[];
  skills: string[];
  education: Education[];
  links: {
    linkedin: string | null;
    github: string | null;
    portfolio: string | null;
    email: string | null;
  };
}
