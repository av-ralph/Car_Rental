export const API_BASE_URL = 'http://localhost:3000/api';

export const CAR_CATEGORIES = [
  'Economy',
  'Compact',
  'Midsize',
  'Luxury',
  'SUV',
  'Sports',
  'Van',
];

export const TRANSMISSION_TYPES = ['automatic', 'manual'] as const;

export const FUEL_TYPES = ['petrol', 'diesel', 'electric', 'hybrid'] as const;

export const BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'] as const;

export const FEATURES_LIST = [
  'Air Conditioning',
  'Bluetooth',
  'GPS Navigation',
  'USB Port',
  'Backup Camera',
  'Parking Sensors',
  'Leather Seats',
  'Sunroof',
  'Heated Seats',
  'Wireless Charging',
  'Premium Audio',
  'Lane Assist',
  'Adaptive Cruise Control',
  'Blind Spot Monitoring',
  'Collision Warning',
];

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  CARS: '/cars',
  CAR_DETAILS: '/cars/:id',
  BOOKING: '/booking/:carId',
  DASHBOARD: '/dashboard',
  ADMIN_DASHBOARD: '/admin',
} as const;

export const STORAGE_KEYS = {
  TOKEN: 'carRentalToken',
  USER: 'carRentalUser',
} as const;