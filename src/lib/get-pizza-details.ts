import { mapPizzaType, mapPizzaWeight, PizzaSize, PizzaType } from "@@/constants/pizza";
import { calcTotalPizzaPrice } from "./calc-total-pizza-price";
import { Ingredient, ProductItem } from "@prisma/client";

type PizzaDetails = {
  totalPrice: number;
  textDetails: string;
}

export const getPizzaDetails = (
  type: PizzaType,
  size: PizzaSize,
  items: ProductItem[],
  ingredients: Ingredient[],
  activeIngredients: Set<number>
): PizzaDetails => {
  const totalPrice = calcTotalPizzaPrice(
    type,
    size,
    items,
    ingredients,
    activeIngredients
  )
  const textDetails = `${size} см, ${mapPizzaType[type]} тісто, ${mapPizzaWeight[size]} г`;
  return { totalPrice, textDetails };
}