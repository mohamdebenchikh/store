import type { CartItem } from './product';

export interface Cart {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
}
