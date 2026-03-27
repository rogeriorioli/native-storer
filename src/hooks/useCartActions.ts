import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { translations } from '../constants/translations';
import type { Product } from '../types';

/**
 * Hook that wraps cart actions with side-effects (toast feedback).
 * Use this instead of calling addItem directly from the store.
 */
export function useCartActions() {
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useToastStore((state) => state.show);

  const addToCart = (product: Product) => {
    addItem(product); 
    const name = product.title.length > 40
      ? product.title.slice(0, 40) + '…'
      : product.title;
    showToast(`${name} ${translations.toast.added}`);
  };

  return { addToCart };
}
