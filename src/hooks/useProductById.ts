import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '../services/api';
import type { Product } from '../types';

export function useProductById(id: number) {
  return useQuery<Product>({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });
}
