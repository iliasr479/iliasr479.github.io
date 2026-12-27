import { getCollection } from 'astro:content';

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.hidden)).sort((a, b) => a.data.order - b.data.order);

export const getPublications = async () =>
  (await getCollection('publications')).sort((a, b) => +b.data.date - +a.data.date);

export const getNews = async () => (await getCollection('news')).sort((a, b) => +b.data.date - +a.data.date);

export const monthYear = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
