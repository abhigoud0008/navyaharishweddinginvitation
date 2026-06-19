export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  attire: string; // Dress code
  mapQuery: string; // query for maps
  icon: string; // Lucide icon identifier
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  description: string;
  photo: string;
  side: 'bride' | 'groom';
}

export interface Wish {
  id: string;
  name: string;
  message: string;
  category: string;
  timestamp: string;
}

export interface RSVP {
  name: string;
  email: string;
  attending: 'yes' | 'no';
  guests: number;
  diet: string;
  events: string[];
  message?: string;
}
