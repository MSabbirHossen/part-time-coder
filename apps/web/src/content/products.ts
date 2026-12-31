export interface Product {
  id: string;
  name: string;
  summary: string;
  points: string[];
  /** Must be true today: a product that is still being built says so. */
  status: 'live' | 'development';
  url: string;
  image: { light: string; dark: string };
}

const image = (id: string) => ({ light: `/products/${id}-light.webp`, dark: `/products/${id}-dark.webp` });

/** Owned products only. Client work needs approval before it can appear (PTC-CMS-006). */
export const products: Product[] = [
  {
    id: 'eta',
    name: 'Exploratory Training Academy',
    summary: 'The website and management system of a training academy, from admission to certificate.',
    points: ['Separate pages for students, guardians, teachers and office staff', 'Classes, quizzes, attendance, grades and fees', 'English, Bangla and Arabic'],
    status: 'live',
    url: 'https://eta-web-omega.vercel.app',
    image: image('eta'),
  },
  {
    id: 'bps-report',
    name: 'BPS Report',
    summary: 'A daily and monthly report book for students, reviewed by their supervisors.',
    points: ['Monthly totals worked out from the daily reports', 'Supervisors approve, return and advise', 'Bangla first, with English and Arabic'],
    status: 'development',
    url: 'https://personalreport-iota.vercel.app',
    image: image('bps-report'),
  },
  {
    id: 'life-os',
    name: 'Life OS',
    summary: 'One place to plan the day and keep track of prayer, habits, money and study.',
    points: ['Daily plan and prayer times', 'Habits, journal, spending and reports', 'Web app, with an Android test app'],
    status: 'live',
    url: 'https://life-os-lime-pi.vercel.app',
    image: image('life-os'),
  },
];
