import skillsData from '../data/skills.json';

export type Skill = {
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  years?: number;
  /** Shown in bold on the home page. */
  highlight?: boolean;
};
export type SkillCategory = { category: string; skills: Skill[] };

export const skillCategories = skillsData as SkillCategory[];
