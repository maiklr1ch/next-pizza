import { create } from "zustand";
import { Api } from "@@/services/api-client";
import { getCartDetails } from "@/lib";
import type { CartStateItem } from "@/lib/get-cart-details";
import type { CreateCartItemValues } from "@@/services/dto/cart.dto";

export interface CartState {
  loading: boolean;
  error: boolean
  totalAmount: number;
  items: CartStateItem[];

  // Получение товаров из корзины
  fetchCartItems: () => Promise<void>;

  // Запрос на обновление количества товаров
  updateItemQuantity: (itemId: number, quantity: number) => Promise<void>;

  // Запрос на добавление товара в корзину
  addCartItem: (values: CreateCartItemValues) => Promise<void>;

  // Запрос на удаление товара из корзины
  removeCartItem: (itemId: number) => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  loading: true,
  error: false,
  totalAmount: 0,
  items: [],

  addCartItem: async (values: CreateCartItemValues) => {
    try {
      set({ loading: true, error: false })
      const data = await Api.cart.addToCart(values)
      set(getCartDetails(data))
    } catch (error) {
      console.error(error)
      set({ error: true })
    } finally {
      set({ loading: false })
    }
  },

  fetchCartItems: async () => {
    try {
      set({ loading: true, error: false })
      const data = await Api.cart.getCart()
      set(getCartDetails(data))
    } catch (error) {
      console.error(error)
      set({ error: true })
    } finally {
      set({ loading: false })
    }
  },

  updateItemQuantity: async (itemId: number, quantity: number) => {
    try {
      set({ loading: true, error: false })
      const data = await Api.cart.updateItemQuantity(itemId, quantity)
      set(getCartDetails(data))
    } catch (error) {
      console.error(error)
      set({ error: true })
    } finally {
      set({ loading: false })
    }
  },

  removeCartItem: async (itemId: number) => {
    try {
      set(state => ({
        loading: true,
        error: false,
        items: state.items.map(item => (item.id === itemId ? { ...item, disabled: true } : item))
      }))
      const data = await Api.cart.removeItem(itemId)
      set(getCartDetails(data))
    } catch (error) {
      console.error(error)
      set({ error: true })
    } finally {
      set(state => ({
        loading: false,
        items: state.items.map(item => ({ ...item, disabled: false }))
      }))
    }
  },
}))