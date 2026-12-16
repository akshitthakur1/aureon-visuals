export const STUDIO_CONTACT = {
  brand: 'Aureon Visuals',
  tagline: 'Where Precision Meets Prestige.',
  email: 'aureonvisuals26@gmail.com',
  instagramUrl: 'https://instagram.com/aureonvisuals26',
  instagramHandle: '@aureonvisuals26',
  team: 'Akshit & Ankit',
  availability: 'Available Worldwide',
} as const;

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
