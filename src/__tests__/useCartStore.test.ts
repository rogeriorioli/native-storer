import { useCartStore } from '../store/useCartStore';

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 10,
  description: 'Test Description',
  category: 'Test Category',
  image: 'https://via.placeholder.com/150',
  rating: { rate: 4.5, count: 10 },
};

describe('useCartStore', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('should start with an empty cart', () => {
    const { items } = useCartStore.getState();
    expect(items).toEqual([]);
  });

  it('should add an item to the cart', () => {
    useCartStore.getState().addItem(mockProduct);
    const { items } = useCartStore.getState();
    
    expect(items).toHaveLength(1);
    expect(items[0]).toEqual({ ...mockProduct, quantity: 1 });
  });

  it('should increment quantity when adding the same item', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().addItem(mockProduct);
    const { items } = useCartStore.getState();
    
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it('should remove an item fully when quantity is 1', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().removeItem(mockProduct.id);
    const { items } = useCartStore.getState();
    
    expect(items).toHaveLength(0);
  });

  it('should decrement quantity when removing an item with quantity > 1', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().removeItem(mockProduct.id);
    const { items } = useCartStore.getState();
    
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(1);
  });

  it('should calculate the total price correctly', () => {
    useCartStore.getState().addItem(mockProduct); // 10
    useCartStore.getState().addItem({ ...mockProduct, id: 2, price: 20 }); // 20
    
    const total = useCartStore.getState().getTotal();
    expect(total).toBe(30);
  });

  it('should clear the cart', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().clearCart();
    const { items } = useCartStore.getState();
    
    expect(items).toHaveLength(0);
  });
});
