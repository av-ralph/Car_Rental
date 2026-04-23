export interface User {
  id: number;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

export interface Car {
  id: number;
  name: string;
  brand: string;
  pricePerDay: number;
  image: string;
  available: boolean;
  createdAt: string;
}

export interface Booking {
  id: number;
  userId: number;
  carId: number;
  car?: Car;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface BookingData {
  carId: number;
  startDate: string;
  endDate: string;
}

export interface CarFormData {
  name: string;
  brand: string;
  pricePerDay: number;
  image: string;
  available?: boolean;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}