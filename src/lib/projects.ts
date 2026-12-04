import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects, newest first. */
export async function getSortedProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Projects marked `featured: true`, newest first. */
export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  const projects = await getSortedProjects();
  return projects.filter((p) => p.data.featured).slice(0, limit);
}
