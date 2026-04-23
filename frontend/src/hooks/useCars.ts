import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import carService from '../services/carService';
import { CarFormData } from '../types';

export const useCars = () => {
  return useQuery({
    queryKey: ['cars'],
    queryFn: () => carService.getAllCars(),
  });
};

export const useCar = (id: string) => {
  return useQuery({
    queryKey: ['car', id],
    queryFn: () => carService.getCarById(id),
    enabled: !!id,
  });
};

export const useFeaturedCars = () => {
  return useQuery({
    queryKey: ['featuredCars'],
    queryFn: () => carService.getFeaturedCars(),
  });
};

export const useCreateCar = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CarFormData) => carService.createCar(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
    },
  });
};

export const useUpdateCar = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CarFormData> }) =>
      carService.updateCar(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      queryClient.invalidateQueries({ queryKey: ['car', variables.id] });
    },
  });
};

export const useDeleteCar = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => carService.deleteCar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
    },
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => carService.getCategories(),
  });
};