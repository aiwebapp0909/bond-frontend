// Fun places to visit for Bond users

export interface Place {
  id: string;
  name: string;
  type: 'cafe' | 'restaurant' | 'park' | 'museum' | 'bar' | 'activity' | 'landmark';
  address: string;
  image: string;
  rating: number;
  priceLevel: 1 | 2 | 3;
  tags: string[];
  perfectFor: string[];
  position: { top: string; left: string };
}

export const funPlaces: Place[] = [
  {
    id: 'p1',
    name: 'Blue Bottle Coffee',
    type: 'cafe',
    address: '66 Mint St, San Francisco',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&h=200&fit=crop',
    rating: 4.7,
    priceLevel: 2,
    tags: ['Coffee', 'Cozy', 'Conversation'],
    perfectFor: ['First dates', 'Morning meetups'],
    position: { top: '25%', left: '40%' },
  },
  {
    id: 'p2',
    name: 'Dolores Park',
    type: 'park',
    address: 'Dolores St, San Francisco',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=300&h=200&fit=crop',
    rating: 4.8,
    priceLevel: 1,
    tags: ['Outdoors', 'Scenic', 'Relaxed'],
    perfectFor: ['Picnic dates', 'Sunset walks'],
    position: { top: '60%', left: '20%' },
  },
  {
    id: 'p3',
    name: 'SFMOMA',
    type: 'museum',
    address: '151 3rd St, San Francisco',
    image: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=300&h=200&fit=crop',
    rating: 4.6,
    priceLevel: 2,
    tags: ['Art', 'Culture', 'Inspiring'],
    perfectFor: ['Creative dates', 'Deep conversations'],
    position: { top: '35%', left: '70%' },
  },
  {
    id: 'p4',
    name: 'Ferry Building',
    type: 'landmark',
    address: 'The Embarcadero, San Francisco',
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=300&h=200&fit=crop',
    rating: 4.7,
    priceLevel: 2,
    tags: ['Food', 'Market', 'Waterfront'],
    perfectFor: ['Foodie dates', 'Saturday mornings'],
    position: { top: '20%', left: '85%' },
  },
  {
    id: 'p5',
    name: 'Escape Room SF',
    type: 'activity',
    address: '770 S Van Ness Ave',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=200&fit=crop',
    rating: 4.5,
    priceLevel: 2,
    tags: ['Fun', 'Adventure', 'Teamwork'],
    perfectFor: ['Active dates', 'Breaking the ice'],
    position: { top: '70%', left: '55%' },
  },
];

export const getPlaceEmoji = (type: Place['type']): string => {
  switch (type) {
    case 'cafe': return '☕';
    case 'restaurant': return '🍽️';
    case 'park': return '🌳';
    case 'museum': return '🎨';
    case 'bar': return '🍸';
    case 'activity': return '🎯';
    case 'landmark': return '📍';
    default: return '📍';
  }
};
