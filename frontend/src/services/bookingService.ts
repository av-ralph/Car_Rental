import api from './api';
import { Booking, BookingData } from '../types';

export interface BookingFilters {
  status?: string;
  userId?: string;
}

export const bookingService = {
  getAllBookings: async (filters?: BookingFilters): Promise<Booking[]> => {
    const response = await api.get<Booking[]>('/bookings', { params: filters });
    return response.data;
  },

  getUserBookings: async (): Promise<Booking[]> => {
    const response = await api.get<Booking[]>('/bookings/my');
    return response.data;
  },

  getBookingById: async (id: string): Promise<Booking> => {
    const response = await api.get<Booking>(`/bookings/${id}`);
    return response.data;
  },

  createBooking: async (data: BookingData): Promise<Booking> => {
    const response = await api.post<Booking>('/bookings', data);
    return response.data;
  },

  updateBookingStatus: async (id: string, status: string): Promise<Booking> => {
    const response = await api.patch<Booking>(`/bookings/${id}/status`, { status });
    return response.data;
  },

  cancelBooking: async (id: string): Promise<Booking> => {
    const response = await api.patch<Booking>(`/bookings/${id}/cancel`);
    return response.data;
  },

  deleteBooking: async (id: string): Promise<void> => {
    await api.delete(`/bookings/${id}`);
  },

  calculatePrice: async (carId: string, startDate: string, endDate: string): Promise<{ totalPrice: number; days: number }> => {
    const response = await api.get<{ totalPrice: number; days: number }>(`/bookings/calculate-price`, {
      params: { carId, startDate, endDate },
    });
    return response.data;
  },
};

export default bookingService;