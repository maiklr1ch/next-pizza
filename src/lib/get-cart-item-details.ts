import { mapPizzaType, PizzaSize, PizzaType } from "@@/constants/pizza";
import { CartStateItem } from "./get-cart-details";

/**
 * Формирование описания товара в корзине
 * 
 * @example getCartItemDetails(2, 30, [{ name: 'Сир' }, { name: 'Гриби' }])
 * 
 * @param type тип теста
 * @param size размер пиццы
 * @param ingredients список ингридиентов
 * @returns описание товара
 */
export const getCartItemDetails = (type: PizzaType, size: PizzaSize, ingredients?: CartStateItem["ingredients"]): string => {
  const details = []

  if(type && size) {
    const typeName = mapPizzaType[type]
    details.push(`${size} см, ${typeName} тісто`)
  }

  if(ingredients?.length) 
    details.push(ingredients.map(ingredient => ingredient.name).join(', '))

  return details.join(' + ')
}
