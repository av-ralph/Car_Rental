import api from './api';
import { Car, CarFormData } from '../types';

export const carService = {
  getAllCars: async (): Promise<Car[]> => {
    const response = await api.get<Car[]>('/cars');
    return response.data;
  },

  getCarById: async (id: string): Promise<Car> => {
    const response = await api.get<Car>(`/cars/${id}`);
    return response.data;
  },

  getFeaturedCars: async (): Promise<Car[]> => {
    const response = await api.get<Car[]>('/cars/featured');
    return response.data;
  },

  createCar: async (data: CarFormData): Promise<Car> => {
    const response = await api.post<Car>('/cars', data);
    return response.data;
  },

  updateCar: async (id: string, data: Partial<CarFormData>): Promise<Car> => {
    const response = await api.patch<Car>(`/cars/${id}`, data);
    return response.data;
  },

  deleteCar: async (id: string): Promise<void> => {
    await api.delete(`/cars/${id}`);
  },

  getCategories: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/cars/categories');
    return response.data;
  },
};

export default carService;