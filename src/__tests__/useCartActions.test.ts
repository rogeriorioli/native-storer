import { renderHook, act } from '@testing-library/react-native';
import { useCartActions } from '../hooks/useCartActions';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { translations } from '../constants/translations';

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 10,
  description: 'Test Description',
  category: 'Test Category',
  image: 'https://via.placeholder.com/150',
  rating: { rate: 4.5, count: 10 },
};

// Mock dependencies
jest.mock('../store/useCartStore', () => ({
  useCartStore: jest.fn(),
}));

jest.mock('../store/useToastStore', () => ({
  useToastStore: jest.fn(),
}));

describe('useCartActions', () => {
  let mockAddItem: jest.Mock;
  let mockShowToast: jest.Mock;

  beforeEach(() => {
    mockAddItem = jest.fn();
    mockShowToast = jest.fn();

    // Setup mocks
    (useCartStore as unknown as jest.Mock).mockReturnValue(mockAddItem);
    (useToastStore as unknown as jest.Mock).mockReturnValue(mockShowToast);
  });

  it('should call addItem and showToast when addToCart is called', () => {
    const { result } = renderHook(() => useCartActions());

    act(() => {
      result.current.addToCart(mockProduct);
    });

    expect(mockAddItem).toHaveBeenCalledWith(mockProduct);
    expect(mockShowToast).toHaveBeenCalledWith(
      expect.stringContaining(`Test Product ${translations.toast.added}`)
    );
  });

  it('should truncate product title in toast if too long', () => {
    const longTitle = 'This is a very very long product title that should be truncated eventually';
    const productWithLongTitle = { ...mockProduct, title: longTitle };
    
    const { result } = renderHook(() => useCartActions());

    act(() => {
      result.current.addToCart(productWithLongTitle);
    });

    expect(mockShowToast).toHaveBeenCalledWith(
      expect.stringMatching(new RegExp(`… ${translations.toast.added}$`))
    );
  });
});
