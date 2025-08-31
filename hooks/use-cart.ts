import { useEffect } from "react";
import { useCartStore } from "@@/store";
import { CartStateItem } from "@/lib/get-cart-details";
import { CreateCartItemValues } from "@@/services/dto/cart.dto";

interface ReturnProps {
  items: CartStateItem[];
  totalAmount: number;
  loading: boolean
  updateItemQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeCartItem: (itemId: number) => Promise<void>;
  addCartItem: (values: CreateCartItemValues) => Promise<void>;
}

export const useCart = (): ReturnProps => {
  const cartState = useCartStore();

  useEffect(() => {
    cartState.fetchCartItems();
  }, []);

  return cartState
}