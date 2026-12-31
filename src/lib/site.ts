import { getCollection } from 'astro:content';

export const SITE = {
  title: 'Vaibhav Singh',
  description:
    'Vaibhav Singh is a software engineer in New Delhi. Writing, projects and small experiments.',
  github: 'https://github.com/mistervaibhav',
};

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

// Drafts are visible while running `npm run dev` and left out of builds.
export const getPosts = async () =>
  (await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft)).sort(newestFirst);

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    newestFirst,
  );

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
