import content from './content.json';

export type Photo = { src: string; alt: string; video?: string; duration?: number };
type Entry = { tag: string; text?: string; src?: string; alt?: string; video?: string; duration?: number };
type Section = Entry[];

export const { home, about, services, contact, footer, logo } = content;
export const portfolio = content['our-portfolio'];
export const bookings = content['book-online'][0];
export const halloween = content['halloween-mini-sessions'][0];
export const fieldSets = { home: content['home-fields'], contact: content['contact-fields'] };

export function copy(section: Section, tag: string) {
  return section.filter(entry => entry.tag === tag).map(entry => entry.text ?? '');
}

export function photos(section: Section): Photo[] {
  return section.flatMap(entry => entry.tag === 'img' && entry.src
    ? [{ src: entry.src, alt: entry.alt ?? '', video: entry.video, duration: entry.duration }] : []);
}

export const serviceNames = ['Social Media Advertising', 'Logo Design', 'Business Card Design', 'Flyer Design', 'Videography', 'Web Design'];
export const serviceSlugs = ['social-media-advertising', 'logo-design', 'business-card-design', 'flyer-design', 'videography', 'web-design'];
export const original = (import.meta.env.VITE_LEGACY_SITE_URL || 'https://www.famdigitalmarketing.com').replace(/\/$/, '');
export const calendar = original + '/booking-calendar/initial-consultation';
export const phone = '+1 (620) 655-5966';
export const email = 'Alex@famdigitalmarketing.com';
export const facebook = 'https://www.facebook.com/FAMDIGITALMARKETING';
export const navigation = [
  ['HOME', '/'], ['ABOUT', '/about'], ['SERVICES', '/services'], ['OUR PORTFOLIO', '/our-portfolio'], ['CONTACT', '/contact'],
];
