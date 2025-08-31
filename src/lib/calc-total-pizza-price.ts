import type { PizzaSize, PizzaType } from "@@/constants/pizza";
import type { Ingredient, ProductItem } from "@prisma/client";

/**
 * Функция для подсчета общей стоимости пиццы
 * 
 * @example calcTotalPizzaPrice(1, 25, items, ingredients, activeIngredients)
 * 
 * @param type - тип теста выбранной пиццы
 * @param size - размер выбранной пиццы
 * @param items - список вариаций
 * @param ingredients - список ингридиентов
 * @param activeIngredients - выбранные ингридиенты
 * @returns number общая стоимость
 */
export const calcTotalPizzaPrice = (
  type: PizzaType,
  size: PizzaSize,
  items: ProductItem[],
  ingredients: Ingredient[],
  activeIngredients: Set<number>
) => {
  const pizzaPrice = items.find((item) => item.pizzaType === type && item.size === size)?.price ?? 0;
  const ingredientsPrice = ingredients
    .filter((ingredient) => activeIngredients.has(ingredient.id))
    .reduce((sum, ingredient) => sum + ingredient.price, 0);

  return pizzaPrice + ingredientsPrice
}