// Bond Mock Data - Users, Posts, Locations, Interests

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  interests: string[];
  isOnline: boolean;
  isVerified: boolean;
  distance?: string;
  availability?: string[];
  sharedInterests?: string[];
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  images: string[];
  location: string;
  caption: string;
  comments: number;
  likes: number;
  timestamp: string;
}

export interface Story {
  id: string;
  user: User;
  hasUnread: boolean;
}

export interface Moment {
  id: string;
  venue: string;
  address: string;
  time: string;
  date: string;
  participants: User[];
  type: 'coffee' | 'dinner' | 'activity' | 'walk';
}

export interface WingmanNudge {
  id: string;
  type: 'shared-interest' | 'ice-breaker' | 'encouragement' | 'nearby';
  message: string;
  targetUser?: User;
  action?: string;
  metadata?: any;
}

// Available interests for profile setup
export const INTERESTS = [
  'Photography', 'Yoga', 'Traveling', 'Music', 'Hiking', 'Cooking',
  'Reading', 'Art', 'Dancing', 'Fitness', 'Movies', 'Gaming',
  'Coffee', 'Wine', 'Foodie', 'Nature', 'Beach', 'Mountains',
  'Cycling', 'Running', 'Meditation', 'Writing', 'Podcasts', 'Tech',
  'Fashion', 'Gardening', 'Volunteering', 'Languages', 'Pets', 'Music Festivals'
];

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    username: 'sarahc',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    bio: 'Adventure seeker & coffee enthusiast ☕',
    location: 'San Francisco, CA',
    interests: ['Photography', 'Hiking', 'Coffee', 'Traveling'],
    isOnline: true,
    isVerified: true,
    distance: '0.3 mi',
    availability: ['Saturday', 'Sunday'],
  },
  {
    id: '2',
    name: 'Alex Rivera',
    username: 'alexr',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Music lover & weekend hiker 🎵',
    location: 'Oakland, CA',
    interests: ['Music', 'Hiking', 'Cooking', 'Movies'],
    isOnline: true,
    isVerified: true,
    distance: '0.5 mi',
    availability: ['Friday', 'Saturday'],
  },
  {
    id: '3',
    name: 'Emma Wilson',
    username: 'emmaw',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Yoga instructor & plant mom 🌱',
    location: 'Berkeley, CA',
    interests: ['Yoga', 'Meditation', 'Nature', 'Cooking'],
    isOnline: false,
    isVerified: true,
    distance: '1.2 mi',
    availability: ['Saturday', 'Sunday'],
  },
  {
    id: '4',
    name: 'Marcus Johnson',
    username: 'marcusj',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    bio: 'Foodie exploring the city 🍜',
    location: 'San Francisco, CA',
    interests: ['Foodie', 'Photography', 'Art', 'Coffee'],
    isOnline: true,
    isVerified: false,
    distance: '0.8 mi',
    availability: ['Friday', 'Sunday'],
  },
  {
    id: '5',
    name: 'Yuki Tanaka',
    username: 'yukit',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    bio: 'Artist & tea ceremony practitioner 🎨',
    location: 'Japantown, SF',
    interests: ['Art', 'Photography', 'Meditation', 'Tea'],
    isOnline: true,
    isVerified: true,
    distance: '0.4 mi',
    availability: ['Saturday'],
  },
  {
    id: '6',
    name: 'Jordan Smith',
    username: 'jordans',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Runner & podcast junkie 🏃',
    location: 'Mission District, SF',
    interests: ['Running', 'Podcasts', 'Coffee', 'Tech'],
    isOnline: false,
    isVerified: true,
    distance: '1.5 mi',
    availability: ['Saturday', 'Sunday'],
  },
];

// Mock Posts
export const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    user: mockUsers[0],
    images: [
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=600&h=600&fit=crop',
    ],
    location: 'Tokyo, Japan',
    caption: 'Lost in the beautiful streets of Shibuya ✨',
    comments: 24,
    likes: 156,
    timestamp: '2h ago',
  },
  {
    id: '2',
    userId: '2',
    user: mockUsers[1],
    images: [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=600&fit=crop',
    ],
    location: 'Mt. Tamalpais, CA',
    caption: 'Sunday hike vibes 🏔️ Anyone else love this trail?',
    comments: 18,
    likes: 89,
    timestamp: '4h ago',
  },
  {
    id: '3',
    userId: '5',
    user: mockUsers[4],
    images: [
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=600&fit=crop',
    ],
    location: 'SFMOMA',
    caption: 'Art speaks where words are unable to explain 🎨',
    comments: 32,
    likes: 201,
    timestamp: '6h ago',
  },
];

// Mock Stories
export const mockStories: Story[] = mockUsers.slice(0, 5).map((user) => ({
  id: user.id,
  user,
  hasUnread: Math.random() > 0.5,
}));

// Mock Moments (Reserved meetups)
export const mockMoments: Moment[] = [
  {
    id: '1',
    venue: 'Blue Bottle Coffee',
    address: '66 Mint St, San Francisco',
    time: '10:00 AM',
    date: 'Tomorrow',
    participants: [mockUsers[0], mockUsers[1]],
    type: 'coffee',
  },
  {
    id: '2',
    venue: 'Dolores Park',
    address: 'Dolores St, San Francisco',
    time: '3:00 PM',
    date: 'Saturday',
    participants: [mockUsers[2]],
    type: 'walk',
  },
];

// AI Wingman Nudges
export const mockWingmanNudges: WingmanNudge[] = [
  {
    id: '1',
    type: 'shared-interest',
    message: 'You and Sarah both love hiking and photography! Maybe start with your favorite trail? 📸',
    targetUser: mockUsers[0],
    action: 'Say hi to Sarah PLUS Your Northstar',
  },
  {
    id: '2',
    type: 'ice-breaker',
    message: 'Need an ice breaker for Sarah? She loves coffee and photography.',
    targetUser: mockUsers[0],
    action: 'Use this opener',
    metadata: {
      iceBreaker: "I noticed you're into photography — what's your favorite subject to shoot? I'm trying to get better at golden hour shots."
    }
  },
  {
    id: '3',
    type: 'encouragement',
    message: 'Alex is just 0.5 miles away and shares 3 interests with you. Feeling brave? 💪',
    targetUser: mockUsers[1],
    action: 'View Alex\'s profile',
  },
  {
    id: '4',
    type: 'nearby',
    message: 'Yuki just arrived at the coffee shop you\'re at! You both love art.',
    targetUser: mockUsers[4],
    action: 'Send a wave',
  },
];

// Current user (logged in user for demo)
export const currentUser: User = {
  id: 'current',
  name: 'You',
  username: 'currentuser',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
  bio: 'Looking to make genuine connections',
  location: 'San Francisco, CA',
  interests: ['Photography', 'Hiking', 'Coffee', 'Music', 'Art'],
  isOnline: true,
  isVerified: true,
  availability: ['Friday', 'Saturday', 'Sunday'],
};

// Helper function to find shared interests
export function getSharedInterests(user1: User, user2: User): string[] {
  return user1.interests.filter((interest) => user2.interests.includes(interest));
}
