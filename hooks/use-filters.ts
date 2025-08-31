import { useState } from "react";
import { useSet } from "react-use";
import { useSearchParams } from "next/navigation";
import { DEFAULT_MAX_PRICE, DEFAULT_MIN_PRICE } from "@@/constants/pizza";

interface IPrice {
  priceFrom?: number;
  priceTo?: number;
}

interface IQueryFilters extends IPrice {
  ingredients: string;
  sizes: string;
  types: string;
}

export interface Filters extends IPrice {
  pizzaSizes: Set<string>
  pizzaTypes: Set<string>
  selectedIngredients: Set<string>
}

interface ReturnProps extends Filters {
  setPrices: (name: keyof IPrice, value: number) => void
  setPizzaSizes: (key: string) => void
  setPizzaTypes: (key: string) => void
  setIngredients: (key: string) => void
}

export const useFilters = (minPrice: number = DEFAULT_MIN_PRICE, maxPrice: number = DEFAULT_MAX_PRICE): ReturnProps => {
  const searchParams = useSearchParams() as unknown as Map<keyof IQueryFilters, string>;

  // Фильтр ингредиентов
  const [selectedIngredients, { toggle: toggleIngredients }] = useSet<string>(new Set(searchParams.get("ingredients")?.split(",")));

  // Фильтр по размеру
  const [pizzaSizes, { toggle: togglePizzaSizes }] = useSet(
    new Set<string>(searchParams.has("sizes") ? searchParams.get("sizes")?.split(",") : [])
  );

  // Фильтр по типу теста
  const [pizzaTypes, { toggle: togglePizzaTypes }] = useSet(
    new Set<string>(searchParams.has("types") ? searchParams.get("types")?.split(",") : [])
  );

  // Фильтр по цене
  const [{ priceFrom, priceTo }, setPrices] = useState<IPrice>({
    priceFrom: Number(searchParams.get("priceFrom")) || undefined,
    priceTo: Number(searchParams.get("priceTo")) || undefined,
  });

  const updatePrice = (name: keyof IPrice, value: number) => {
    setPrices((prevState) => ({
      priceFrom: prevState.priceFrom ?? minPrice,
      priceTo: prevState.priceTo ?? maxPrice,
      [name]: value,
    }));
  };

  return {
    pizzaSizes,
    pizzaTypes,
    selectedIngredients,
    priceFrom,
    priceTo,
    setPrices: updatePrice,
    setPizzaSizes: togglePizzaSizes,
    setPizzaTypes: togglePizzaTypes,
    setIngredients: toggleIngredients
  }
}