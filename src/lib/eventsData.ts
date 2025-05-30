import type { Event } from './types';

export const eventsData: Event[] = [
  {
    id: '1',
    name: 'Annual Summer Bike Fest 2024',
    date: '2024-07-20T00:00:00.000Z',
    displayDate: 'July 20, 2024',
    time: '10:00 AM - 6:00 PM',
    location: 'Hippodrome de la Carrière, Les Rairies, Durtal',
    address: 'Hippodrome de la Carrière, 49430 Les Rairies, Durtal',
    description: 'Join us for our biggest event of the year! Motorcycles, cars, trucks, games, and fun for the whole family.',
    longDescription: 'The Annual Summer Bike Fest is back and better than ever! Experience a thrilling day filled with stunning vehicles, exciting biker games, captivating medieval entertainment, live music, and delicious food. A perfect outing for enthusiasts and families alike. Don\'t miss out on the highlight of Durtal\'s summer!',
    activities: ['motorcycle rides', 'biker games', 'vehicle exhibition', 'live music', 'food stalls'],
    status: 'upcoming',
    slug: 'summer-bike-fest-2024',
    images: [
      { url: 'https://placehold.co/800x600.png', alt: 'Motorcycles lined up at event', dataAiHint: 'motorcycle rally' },
      { url: 'https://placehold.co/800x600.png', alt: 'Crowd enjoying the event', dataAiHint: 'community festival' },
    ],
    organizerNotes: 'Highlight community aspect and variety of vehicles. Mention family-friendly activities.'
  },
  {
    id: '2',
    name: 'Vintage Car & Bike Show 2023',
    date: '2023-09-15T00:00:00.000Z',
    displayDate: 'September 15, 2023',
    time: '11:00 AM - 5:00 PM',
    location: 'Downtown Durtal Plaza',
    description: 'A showcase of classic cars and motorcycles, with awards and community gathering.',
    longDescription: 'Step back in time at our Vintage Car & Bike Show. Admire beautifully preserved classic vehicles, meet fellow enthusiasts, and enjoy a day of nostalgia and community spirit in the heart of Durtal.',
    activities: ['vehicle exhibition', 'food stalls'],
    status: 'past',
    slug: 'vintage-car-bike-show-2023',
    images: [
      { url: 'https://placehold.co/600x400.png', alt: 'Vintage car display', dataAiHint: 'classic car' },
      { url: 'https://placehold.co/600x400.png', alt: 'Close up of a vintage motorcycle', dataAiHint: 'vintage motorcycle' },
      { url: 'https://placehold.co/600x400.png', alt: 'People admiring classic vehicles', dataAiHint: 'car show' },
    ],
  },
  {
    id: '3',
    name: 'The 8th Gathering - 2017',
    date: '2017-06-10T00:00:00.000Z',
    displayDate: 'June 10, 2017',
    time: 'All Day',
    location: 'Hippodrome de la Carrière, Les Rairies, Durtal',
    description: 'Our memorable 8th gathering featuring biker games and medieval entertainment.',
    longDescription: 'Relive the excitement of our 8th Gathering! This hallmark event brought together enthusiasts for a day of thrilling biker games, spectacular medieval performances, and the strong community spirit The Bike Brothers are known for.',
    activities: ['biker games', 'medieval entertainment', 'vehicle exhibition'],
    status: 'past',
    slug: '8th-gathering-2017',
    images: [
      { url: 'https://placehold.co/600x400.png', alt: 'Medieval knights performing', dataAiHint: 'medieval reenactment' },
      { url: 'https://placehold.co/600x400.png', alt: 'Biker games in action', dataAiHint: 'motorcycle games' },
      { url: 'https://placehold.co/600x400.png', alt: 'Overview of the 2017 event', dataAiHint: 'outdoor festival' },
    ],
  },
  {
    id: '4',
    name: 'Spring Ride Out 2024',
    date: '2024-04-25T00:00:00.000Z',
    displayDate: 'April 25, 2024',
    time: '9:00 AM - 3:00 PM',
    location: 'Starting from Durtal Community Hall',
    description: 'Scenic motorcycle ride through the countryside, followed by a BBQ.',
    longDescription: 'Kick off the riding season with our Spring Ride Out! Enjoy a scenic group motorcycle tour through beautiful landscapes, culminating in a friendly BBQ and get-together. All riders welcome!',
    activities: ['motorcycle rides', 'food stalls'],
    status: 'past',
    slug: 'spring-ride-out-2024',
     images: [
      { url: 'https://placehold.co/600x400.png', alt: 'Motorcycles on a scenic route', dataAiHint: 'motorcycle tour' },
      { url: 'https://placehold.co/600x400.png', alt: 'Group of bikers', dataAiHint: 'bikers group' },
    ],
  },
   {
    id: '5',
    name: 'Medieval Fair & Wheels 2024',
    date: '2024-08-24T00:00:00.000Z',
    displayDate: 'August 24, 2024',
    time: '12:00 PM - 10:00 PM',
    location: 'Château de Durtal Grounds',
    description: 'A unique blend of medieval festival and vehicle show, with jousting, crafts, and custom bikes.',
    longDescription: 'Experience a one-of-a-kind event where the medieval era meets modern horsepower! Our Medieval Fair & Wheels event features thrilling jousting tournaments, artisan craft stalls, medieval music, alongside an impressive display of custom motorcycles and cars. Fun for all ages!',
    activities: ['medieval entertainment', 'vehicle exhibition', 'live music', 'food stalls'],
    status: 'upcoming',
    slug: 'medieval-fair-wheels-2024',
    images: [
      { url: 'https://placehold.co/800x600.png', alt: 'Jousting at medieval fair', dataAiHint: 'jousting medieval' },
      { url: 'https://placehold.co/800x600.png', alt: 'Custom motorcycle display', dataAiHint: 'custom motorcycle' },
    ],
    organizerNotes: 'Emphasize unique blend of medieval and motor themes. Family appeal.'
  },
];

export const getEventBySlug = (slug: string): Event | undefined => {
  return eventsData.find(event => event.slug === slug);
};

export const getUpcomingEvents = (): Event[] => {
  return eventsData.filter(event => event.status === 'upcoming').sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const getPastEvents = (): Event[] => {
  return eventsData.filter(event => event.status === 'past').sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
