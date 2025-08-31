
import { axiosInstance } from "./instance";
import { ApiRoutes } from "./constants";
import type { CartDTO, CreateCartItemValues } from "./dto/cart.dto";

export const addToCart = async (values: CreateCartItemValues): Promise<CartDTO> => {
  return (await axiosInstance.post<CartDTO>(ApiRoutes.ADD_TO_CART, values)).data;
}

export const getCart = async (): Promise<CartDTO> => {
  return (await axiosInstance.get<CartDTO>(ApiRoutes.GET_CART)).data;
}

export const updateItemQuantity = async (itemId: number, quantity: number): Promise<CartDTO> => {
  return (await axiosInstance.patch<CartDTO>(`${ApiRoutes.UPDATE_CART_ITEM}${itemId}`, { quantity })).data;
}

export const removeItem = async (itemId: number): Promise<CartDTO> => {
  return (await axiosInstance.delete<CartDTO>(`${ApiRoutes.REMOVE_CART_ITEM}${itemId}`)).data;
}
