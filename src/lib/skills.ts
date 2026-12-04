import skillsData from '../data/skills.json';
import type { Project } from './projects';

export type Skill = {
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  years?: number;
  /** Shown on the home page. */
  highlight?: boolean;
};
export type SkillCategory = { category: string; skills: Skill[] };

export const skillCategories = skillsData as SkillCategory[];

export const highlightedSkills: Skill[] = skillCategories
  .flatMap((c) => c.skills)
  .filter((s) => s.highlight);

/** Projects that list the given skill. */
export function projectsUsingSkill(skill: string, projects: Project[]): Project[] {
  return projects.filter((p) => p.data.skills.includes(skill));
}
