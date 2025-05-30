export type EventActivity = 
  | 'biker games' 
  | 'motorcycle rides' 
  | 'medieval entertainment' 
  | 'vehicle exhibition' 
  | 'live music' 
  | 'food stalls'
  | 'concert'
  | 'swap meet';

export interface Event {
  id: string;
  name: string;
  date: string; // Consider using Date object or ISO string
  displayDate: string; // User-friendly date string
  time: string;
  location: string; 
  address?: string; // Detailed address for maps
  description: string;
  longDescription?: string;
  activities: EventActivity[];
  status: 'upcoming' | 'past';
  images?: { url: string; alt: string; dataAiHint?: string }[];
  videos?: { url: string; title: string }[];
  contactInfo?: { phone?: string; email?: string };
  participationDetails?: string;
  slug: string; // For URL generation
  organizerNotes?: string; // For admin/social media post generation
}
