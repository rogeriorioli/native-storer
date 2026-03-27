import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../services/api';
import type { Product } from '../types';

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 min cache
  });
}
