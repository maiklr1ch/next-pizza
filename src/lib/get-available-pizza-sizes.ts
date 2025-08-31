import { Variant } from "@/components/shared/group-variants";
import { pizzaSizes, type PizzaType } from "@@/constants/pizza";
import { type ProductItem } from "@prisma/client";

/**
 * Функция для подсчета доступных размеров пицц
 * 
 * @example getAvailablePizzaSizes(items, 1)
 * 
 * @param items - список вариаций пиццы
 * @param type - выбранный тип теста
 */
export const getAvailablePizzaSizes = (items: ProductItem[], type: PizzaType): Variant[] => {
  const filteredPizzasByType = items.filter((item) => item.pizzaType === type);
  return pizzaSizes.map((item) => ({
    name: item.name,
    value: item.value,
    disabled: !filteredPizzasByType.some((pizza) => pizza.size === +item.value),
  }));
}