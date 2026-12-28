import { getCollection } from 'astro:content';
import profile from './data/profile.json';

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.hidden)).sort((a, b) => a.data.order - b.data.order);

export const getPublications = async () =>
  (await getCollection('publications')).sort((a, b) => +b.data.date - +a.data.date);

/** Papers that are not out yet. They get their own list. */
export const isPending = (status: string) => status === 'Conditionally accepted' || status === 'Under review';

export const getNews = async () => (await getCollection('news')).sort((a, b) => +b.data.date - +a.data.date);

export const monthYear = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Profile links that are filled in, academic ones first. */
export const profileLinks = ([
  ['Google Scholar', profile.scholar], ['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['ORCID', profile.orcid],
  ['YouTube', profile.youtube], ['Facebook', profile.facebook], ['Instagram', profile.instagram],
] as [string, string][]).filter(([, url]) => url);
