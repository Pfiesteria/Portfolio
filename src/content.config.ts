import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import skillsData from './data/skills.json';

// Every skill a project lists must exist in src/data/skills.json.
// A typo (e.g. "Pyhton") fails the build instead of silently breaking the Skills page.
const skillNames = skillsData.flatMap((c) => c.skills.map((s) => s.name));
const skillName = z.enum(skillNames as [string, ...string[]]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      /** Short label shown above the title, e.g. "Machine learning". */
      category: z.string().optional(),
      date: z.coerce.date(),
      role: z.string().optional(),
      skills: z.array(skillName).min(1),
      repoUrl: z.url().optional(),
      demoUrl: z.url().optional(),
      image: image().optional(),
      screenshots: z
        .array(
          z.object({
            src: z.string(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .default([]),
      featured: z.boolean().default(false),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    type: z.enum(['job', 'internship', 'education']),
    org: z.string(),
    title: z.string(),
    location: z.string().optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    highlights: z.array(z.string()).default([]),
    /** Higher numbers sort lower on the About page; ties go newest first. */
    order: z.number().default(0),
    /** Education only: shown as tags. */
    courses: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, experience };
